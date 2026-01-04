import { execSync } from 'node:child_process';
import { existsSync, readFileSync, rmSync, mkdirSync, copyFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Deploys the built plugin to a specified Obsidian vault.
 * Usage: npm run deploy -- <path_to_plugins_folder>
 */

const pluginsFolder = process.argv[2];

if (!pluginsFolder) {
    console.error('Error: Please provide the path to your Obsidian plugins folder.');
    console.log('Usage: npm run deploy -- <path_to_plugins_folder>');
    process.exit(1);
}

try {
    console.log('Building plugin...');
    execSync('npm run build', { stdio: 'inherit' });

    const manifest = JSON.parse(readFileSync('manifest.json', 'utf8'));
    const targetPath = join(pluginsFolder, manifest.id);

    console.log(`Preparing target directory: ${targetPath}`);

    if (existsSync(targetPath)) {
        rmSync(targetPath, { recursive: true, force: true });
    }

    mkdirSync(targetPath, { recursive: true });

    const assets = ['main.js', 'manifest.json', 'styles.css'];

    for (const asset of assets) {
        if (!existsSync(asset)) continue;
        
        copyFileSync(asset, join(targetPath, asset));
        console.log(`Copied: ${asset}`);
    }

    console.log('Deployment successful.');
} catch (error) {
    console.error('Deployment failed:', error.message);
    process.exit(1);
}
