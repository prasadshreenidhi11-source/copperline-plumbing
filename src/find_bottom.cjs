const fs = require('fs');
const W = 1024, H = 572;
const raw = fs.readFileSync('C:/Users/Shreenidhi/Documents/GitHub/plumbing/public/raw_tub.bin');

function getPixel(x, y) {
  const idx = (y * W + x) * 4;
  return [raw[idx], raw[idx+1], raw[idx+2]];
}

// Let us find the bottom of the bathtub
for (let y = 500; y < 572; y += 5) {
  const [r, g, b] = getPixel(700, y);
  console.log(`y=${y}: rgb(${r},${g},${b})`);
}
