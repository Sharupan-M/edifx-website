// Keep source artwork; create lightweight delivery copies, including native video posters.
const sharp = require('sharp');
const fs = require('node:fs/promises');
const path = require('node:path');
const previews = {};
async function walk(dir) {
  let before = 0, after = 0, count = 0;
  for (const file of await fs.readdir(dir, { withFileTypes: true })) {
    const source = path.join(dir, file.name);
    if (file.isDirectory()) {
      const result = await walk(source);
      before += result.before; after += result.after; count += result.count;
    } else if (/\.(jpg|png)$/i.test(file.name)) {
      const target = source.replace(/\.(jpg|png)$/i, '.webp');
      await sharp(source).rotate().resize({ width: 1920, height: 1920, fit: 'inside', withoutEnlargement: true }).webp({ quality: 85, alphaQuality: 100 }).toFile(target);
      previews['/' + target.replace(/^public\//, '')] = 'data:image/webp;base64,' + (await sharp(target).resize(20, 20, { fit: 'inside' }).webp({ quality: 30 }).toBuffer()).toString('base64');
      before += (await fs.stat(source)).size;
      after += (await fs.stat(target)).size;
      count++;
    }
  }
  return { before, after, count };
}
walk('public/images').then(async result => { await fs.writeFile('lib/image-previews.json', JSON.stringify(previews)); console.log(JSON.stringify(result)); }).catch(error => { console.error(error); process.exitCode = 1; });
