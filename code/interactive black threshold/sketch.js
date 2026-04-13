let vid;

function setup() {
  createCanvas(640, 360);
  pixelDensity(1);

  vid = createVideo('ink2.mov'); 
  vid.size(width, height);
  vid.volume(0);
  vid.loop();
  vid.hide();
}

function draw() {
  image(vid, 0, 0, width, height);

  loadPixels();

  let thresholdValue = map(mouseX, 0, width, 0, 255);

  for (let i = 0; i < pixels.length; i += 4) {
    let r = pixels[i];
    let g = pixels[i + 1];
    let b = pixels[i + 2];

    let avg = (r + g + b) / 3;

    let val = avg > thresholdValue ? 255 : 0;

    pixels[i] = val;
    pixels[i + 1] = val;
    pixels[i + 2] = val;
  }

  updatePixels();

  //fill (255);
 // textSize(16);
  //text("Threshold: " + floor(thresholdValue), 10, 20);
}