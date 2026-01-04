import { App, PluginSettingTab, Setting } from 'obsidian';
import DirectoryTemplatesPlugin from '../main';
import { FolderSuggest } from './folder-suggest';

export interface DirectoryTemplateSettings {
	templateRoot: string;
	targetRoot: string;
	showRibbonIcon: boolean;
}

export const DEFAULT_SETTINGS: DirectoryTemplateSettings = {
	templateRoot: 'Templates',
	targetRoot: 'Projects',
	showRibbonIcon: true
};

export class DirectoryTemplateSettingTab extends PluginSettingTab {
	plugin: DirectoryTemplatesPlugin;

	constructor(app: App, plugin: DirectoryTemplatesPlugin) {
		super(app, plugin);
		this.plugin = plugin;
	}

	display(): void {
		const { containerEl } = this;
		containerEl.empty();

		new Setting(containerEl)
			.setName('Template directory')
			.setDesc('Root directory containing your folder templates.')
			.addText(text => {
				text.setPlaceholder('Templates')
					.setValue(this.plugin.settings.templateRoot)
					.onChange(async (value) => {
						this.plugin.settings.templateRoot = value;
						await this.plugin.saveSettings();
					});
				new FolderSuggest(this.app, text, async (value) => {
					this.plugin.settings.templateRoot = value;
					await this.plugin.saveSettings();
				});
			});

		new Setting(containerEl)
			.setName('Target directory')
			.setDesc('Directory where new templates will be inserted.')
			.addText(text => {
				text.setPlaceholder('/')
					.setValue(this.plugin.settings.targetRoot)
					.onChange(async (value) => {
						this.plugin.settings.targetRoot = value;
						await this.plugin.saveSettings();
					});
				new FolderSuggest(this.app, text, async (value) => {
					this.plugin.settings.targetRoot = value;
					await this.plugin.saveSettings();
				});
			});

		new Setting(containerEl)
			.setName('Show ribbon icon')
			.setDesc('Add a button to the left sidebar.')
			.addToggle(toggle => toggle
				.setValue(this.plugin.settings.showRibbonIcon)
				.onChange(async (value) => {
					this.plugin.settings.showRibbonIcon = value;
					await this.plugin.saveSettings();
					this.plugin.refreshRibbonIcon();
				}));
	}
}
