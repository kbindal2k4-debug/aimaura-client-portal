import sharp from "sharp";
import path from "path";

const inputPath = path.resolve("public/images/logo-aimaura.jpg");
const outputPath = path.resolve("public/images/logo-aimaura.png");

async function processLogo() {
  const image = sharp(inputPath);
  const { width, height } = await image.metadata();

  // Get raw pixel data
  const rawBuffer = await image
    .ensureAlpha()
    .raw()
    .toBuffer();

  // Process pixels: make dark background transparent, keep white logo
  const pixels = new Uint8Array(rawBuffer);
  for (let i = 0; i < pixels.length; i += 4) {
    const r = pixels[i];
    const g = pixels[i + 1];
    const b = pixels[i + 2];

    // Calculate brightness
    const brightness = (r + g + b) / 3;

    if (brightness < 80) {
      // Dark pixels -> fully transparent
      pixels[i + 3] = 0;
    } else if (brightness < 140) {
      // Mid-tone pixels -> semi-transparent (smooth edge)
      const alpha = Math.round(((brightness - 80) / 60) * 255);
      pixels[i + 3] = alpha;
    } else {
      // Light/white pixels -> fully opaque
      pixels[i + 3] = 255;
    }
  }

  await sharp(Buffer.from(pixels), {
    raw: { width, height, channels: 4 },
  })
    .png()
    .toFile(outputPath);

  console.log(`Transparent logo saved to ${outputPath} (${width}x${height})`);
}

processLogo().catch(console.error);
