import { App, FuzzySuggestModal, Modal, TextComponent, ButtonComponent, TFolder } from 'obsidian';

export class TemplateSuggestModal extends FuzzySuggestModal<TFolder> {
	constructor(
		app: App, 
		private templates: TFolder[], 
		private onSelect: (template: TFolder) => void
	) {
		super(app);
	}

	getItems(): TFolder[] {
		return this.templates;
	}

	getItemText(template: TFolder): string {
		return template.name;
	}

	onChooseItem(template: TFolder, evt: MouseEvent | KeyboardEvent): void {
		this.onSelect(template);
	}
}

export class FolderNameModal extends Modal {
	private name: string = '';

	constructor(app: App, private onSubmit: (name: string) => void) {
		super(app);
	}

	onOpen() {
		const { contentEl } = this;
		contentEl.createEl('h2', { text: 'New directory name' });

		const input = new TextComponent(contentEl)
			.setPlaceholder('Enter name...')
			.onChange(value => this.name = value);

		input.inputEl.style.width = '100%';
		input.inputEl.focus();

		const submitContainer = contentEl.createDiv();
		submitContainer.style.marginTop = '1rem';
		submitContainer.style.display = 'flex';
		submitContainer.style.justifyContent = 'flex-end';

		new ButtonComponent(submitContainer)
			.setButtonText('Create')
			.setCta()
			.onClick(() => {
				if (this.name.trim() === '') return;
				this.close();
				this.onSubmit(this.name.trim());
			});

		input.inputEl.addEventListener('keydown', (e) => {
			if (e.key === 'Enter' && this.name.trim() !== '') {
				this.close();
				this.onSubmit(this.name.trim());
			}
		});
	}

	onClose() {
		this.contentEl.empty();
	}
}
