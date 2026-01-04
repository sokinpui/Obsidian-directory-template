import { App, PluginSettingTab, Setting } from 'obsidian';
import DirectoryTemplatesPlugin from '../main';

export interface DirectoryTemplateSettings {
	templateRoot: string;
	targetRoot: string;
}

export const DEFAULT_SETTINGS: DirectoryTemplateSettings = {
	templateRoot: 'Templates',
	targetRoot: '/'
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
			.addText(text => text
				.setPlaceholder('Templates')
				.setValue(this.plugin.settings.templateRoot)
				.onChange(async (value) => {
					this.plugin.settings.templateRoot = value;
					await this.plugin.saveSettings();
				}));

		new Setting(containerEl)
			.setName('Target directory')
			.setDesc('Directory where new templates will be inserted.')
			.addText(text => text
				.setPlaceholder('/')
				.setValue(this.plugin.settings.targetRoot)
				.onChange(async (value) => {
					this.plugin.settings.targetRoot = value;
					await this.plugin.saveSettings();
				}));
	}
}
