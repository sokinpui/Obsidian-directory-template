import { Plugin, TFolder, Notice } from 'obsidian';
import { DirectoryTemplateSettings, DEFAULT_SETTINGS, DirectoryTemplateSettingTab } from './src/settings';
import { TemplateSuggestModal, FolderNameModal } from './src/modals';
import { TemplateCopier } from './src/copier';

export default class DirectoryTemplatesPlugin extends Plugin {
	settings: DirectoryTemplateSettings;
	private ribbonIconEl: HTMLElement | null = null;

	async onload() {
		await this.loadSettings();

		this.addSettingTab(new DirectoryTemplateSettingTab(this.app, this));

		this.addCommand({
			id: 'create-directory-template',
			name: 'Create directory templates',
			callback: () => this.initiateTemplateCreation(),
		});

		this.refreshRibbonIcon();
	}

	async loadSettings() {
		this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
	}

	async saveSettings() {
		await this.saveData(this.settings);
	}

	refreshRibbonIcon() {
		this.ribbonIconEl?.remove();
		this.ribbonIconEl = null;

		if (!this.settings.showRibbonIcon) return;

		this.ribbonIconEl = this.addRibbonIcon(
			'folder-plus',
			'Create directory template',
			() => this.initiateTemplateCreation()
		);
	}

	private async initiateTemplateCreation() {
		const { templateRoot } = this.settings;
		const rootFolder = this.app.vault.getAbstractFileByPath(templateRoot);

		if (!(rootFolder instanceof TFolder)) {
			new Notice(`Template directory "${templateRoot}" not found.`);
			return;
		}

		const templates = rootFolder.children.filter((child): child is TFolder => child instanceof TFolder);

		if (templates.length === 0) {
			new Notice('No templates found in the template directory.');
			return;
		}

		new TemplateSuggestModal(this.app, templates, (selectedTemplate) => {
			new FolderNameModal(this.app, (newName) => {
				this.executeCopy(selectedTemplate, newName);
			}).open();
		}).open();
	}

	private async executeCopy(source: TFolder, newName: string) {
		const copier = new TemplateCopier(this.app.vault);
		const targetPath = this.settings.targetRoot === '/' ? newName : `${this.settings.targetRoot}/${newName}`;

		try {
			await copier.copy(source, targetPath);
			new Notice(`Created directory: ${newName}`);
		} catch (error) {
			new Notice(`Error creating directory: ${error.message}`);
		}
	}
}
