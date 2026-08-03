const sharp = require('sharp');
const pngToIcoLib = require('png-to-ico');
const pngToIco = pngToIcoLib.default || pngToIcoLib;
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

    await Promise.all(
      sizes.map((s) =>
        sharp(inFile)
          .resize(s, s, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
          .png()
          .toFile(path.join(outDir, `favicon-${s}x${s}.png`))
      )
    );

    // Create multi-size ICO from 16/32/48
    const icoBuffer = await pngToIco([
      path.join(outDir, 'favicon-16x16.png'),
      path.join(outDir, 'favicon-32x32.png'),
      path.join(outDir, 'favicon-48x48.png'),
    ]);

    fs.writeFileSync(path.join(outDir, 'favicon.ico'), icoBuffer);

    console.log('Favicons generated successfully');
  } catch (err) {
    console.error('Error generating favicons:', err);
    process.exit(1);
  }
})();