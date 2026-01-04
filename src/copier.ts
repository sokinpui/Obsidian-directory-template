import { Vault, TFolder, TFile, TAbstractFile, normalizePath } from 'obsidian';

export class TemplateCopier {
	constructor(private vault: Vault) {}

	async copy(source: TFolder, destinationPath: string): Promise<void> {
		const normalizedDest = normalizePath(destinationPath);
		
		if (this.vault.getAbstractFileByPath(normalizedDest)) {
			throw new Error('Destination already exists');
		}

		await this.vault.createFolder(normalizedDest);
		await this.copyRecursive(source, normalizedDest);
	}

	private async copyRecursive(source: TFolder, targetPath: string): Promise<void> {
		for (const child of source.children) {
			const childTargetPath = normalizePath(`${targetPath}/${child.name}`);
			await this.copyItem(child, childTargetPath);
		}
	}

	private async copyItem(item: TAbstractFile, targetPath: string): Promise<void> {
		if (item instanceof TFile) {
			await this.vault.copy(item, targetPath);
			return;
		}

		if (item instanceof TFolder) {
			await this.vault.createFolder(targetPath);
			await this.copyRecursive(item, targetPath);
		}
	}
}
