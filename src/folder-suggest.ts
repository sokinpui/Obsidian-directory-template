import { App, TFolder, AbstractInputSuggest, TextComponent } from 'obsidian';

export class FolderSuggest extends AbstractInputSuggest<string> {
	constructor(
		app: App,
		private textComponent: TextComponent,
		private onSelectCallback: (value: string) => void
	) {
		super(app, textComponent.inputEl);
	}

	getSuggestions(inputStr: string): string[] {
		const query = inputStr.toLowerCase();
		const files = this.app.vault.getAllLoadedFiles();

		return files
			.filter((file): file is TFolder => file instanceof TFolder)
			.filter(folder => folder.path.toLowerCase().includes(query))
			.map(folder => folder.path)
			.sort();
	}

	renderSuggestion(path: string, el: HTMLElement): void {
		el.setText(path);
	}

	selectSuggestion(path: string, evt: MouseEvent | KeyboardEvent): void {
		this.textComponent.setValue(path);
		this.onSelectCallback(path);
		this.close();
	}
}
