const fs = require('fs');
const path = require('path');

const folders = ['NIKE', 'ADIDAS', 'ASICS', 'PUMA', 'NEW BALANCE', 'laces', 'socks', 'cares', 'shoe customizer'];
const baseDir = 'c:/Users/monke/UIUXDES/public';

const mapping = {};

folders.forEach(folder => {
    const dir = path.join(baseDir, folder);
    if (!fs.existsSync(dir)) return;

    const files = fs.readdirSync(dir);
    files.forEach(file => {
        const ext = path.extname(file);
        const name = path.basename(file, ext);
        
        // Sanitize name: remove non-ascii, replace spaces with underscores, remove special chars
        let safeName = name
            .normalize('NFD').replace(/[\u0300-\u036f]/g, "") // remove accents
            .replace(/[^\x00-\x7F]/g, "") // remove non-ascii
            .replace(/[^a-z0-9]/gi, '_') // replace non-alphanumeric with _
            .replace(/_+/g, '_') // collapse underscores
            .trim()
            .toLowerCase();
            
        if (!safeName) safeName = 'file_' + Math.random().toString(36).substr(2, 5);
        
        const newFile = safeName + ext.toLowerCase();
        const oldPath = path.join(dir, file);
        const newPath = path.join(dir, newFile);

        if (oldPath !== newPath) {
            try {
                // Handle collisions
                let finalPath = newPath;
                let counter = 1;
                while (fs.existsSync(finalPath) && finalPath !== oldPath) {
                    finalPath = path.join(dir, safeName + '_' + counter + ext.toLowerCase());
                    counter++;
                }
                fs.renameSync(oldPath, finalPath);
                mapping[`/${folder}/${file}`] = `/${folder}/${path.basename(finalPath)}`;
            } catch (e) {
                console.error(`Failed to rename ${file}: ${e.message}`);
            }
        } else {
            mapping[`/${folder}/${file}`] = `/${folder}/${file}`;
        }
    });
});

console.log(JSON.stringify(mapping, null, 2));
