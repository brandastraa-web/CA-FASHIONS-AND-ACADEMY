const Jimplib = require('jimp');
const Jimp = Jimplib.default || Jimplib;
const pngToIco = require('png-to-ico');
const fs = require('fs');
const path = require('path');

(async () => {
  try {
    const projectRoot = path.join(__dirname, '..');
    const inFile = path.join(projectRoot, 'public', 'logo.png');
    const outDir = path.join(projectRoot, 'public');

    if (!fs.existsSync(inFile)) {
      throw new Error('Input logo not found at ' + inFile);
    }

    const sizes = [16, 32, 48, 180];

    await Promise.all(sizes.map(async (s) => {
      const image = await Jimp.read(inFile);
      // contain preserves aspect ratio and fits inside s x s with transparent background
      image.contain(s, s, Jimp.HORIZONTAL_ALIGN_CENTER | Jimp.VERTICAL_ALIGN_MIDDLE, 0x00000000);
      await image.writeAsync(path.join(outDir, `favicon-${s}x${s}.png`));
    }));

    const icoBuffer = await pngToIco([
      path.join(outDir, 'favicon-16x16.png'),
      path.join(outDir, 'favicon-32x32.png'),
      path.join(outDir, 'favicon-48x48.png'),
    ]);

    fs.writeFileSync(path.join(outDir, 'favicon.ico'), icoBuffer);

    console.log('Favicons generated successfully (Jimp)');
  } catch (err) {
    console.error('Error generating favicons (Jimp):', err);
    process.exit(1);
  }
})();