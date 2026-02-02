const fs = require('fs');
const path = require('path');
const https = require('https');

const casesPath = path.join(__dirname, '../src/data/cases.json');
const imagesDir = path.join(__dirname, '../public/images');

if (!fs.existsSync(imagesDir)) {
  fs.mkdirSync(imagesDir, { recursive: true });
}

const cases = JSON.parse(fs.readFileSync(casesPath, 'utf8'));

async function downloadImage(url, dest) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    https.get(url, (response) => {
      if (response.statusCode !== 200) {
        reject(new Error(`Failed to download ${url}: ${response.statusCode}`));
        return;
      }
      response.pipe(file);
      file.on('finish', () => {
        file.close(resolve);
      });
    }).on('error', (err) => {
      fs.unlink(dest, () => reject(err));
    });
  });
}

async function main() {
  console.log('Starting image download...');
  for (const building of cases) {
    if (building.media && building.media[0] && building.media[0].url.startsWith('http')) {
      const url = building.media[0].url;
      const ext = path.extname(new URL(url).pathname) || '.jpg';
      const filename = `${building.id}${ext}`;
      const dest = path.join(imagesDir, filename);

      try {
        await downloadImage(url, dest);
        console.log(`Downloaded: ${filename}`);
        // Update URL to local path
        building.media[0].url = `/images/${filename}`;
      } catch (err) {
        console.error(`Error downloading ${url}:`, err.message);
      }
    }
  }

  fs.writeFileSync(casesPath, JSON.stringify(cases, null, 2), 'utf8');
  console.log('Finished downloading images and updating cases.json');
}

main().catch(console.error);
