let vid;

function setup() {
  createCanvas(640, 360);
  pixelDensity(1);

  vid = createVideo('handwash.MOV'); 
  vid.size(width, height);
  vid.volume(0);
  vid.loop();
  vid.hide();
}

function draw() {
  image(vid, 0, 0, width, height);

  loadPixels();

  let thresholdValue = map(mouseX, 0, width, 0, 255);

  // change colour
  let colorR = 58;
  let colorG = 255;
  let colorB = 0; 

  for (let i = 0; i < pixels.length; i += 4) {
    let r = pixels[i];
    let g = pixels[i + 1];
    let b = pixels[i + 2];

    let avg = (r + g + b) / 3;

    if (avg > thresholdValue) {

      pixels[i] = colorR;
      pixels[i + 1] = colorG;
      pixels[i + 2] = colorB;
    } else {
     
      pixels[i] = 0;
      pixels[i + 1] = 0;
      pixels[i + 2] = 0;
    }
  }

  updatePixels();


}