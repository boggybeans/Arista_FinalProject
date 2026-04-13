function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(220);
}

let video;
let prevFrame;
let threshold = 30;

function setup() {
  createCanvas(640, 480);
  pixelDensity(1);

  video = createCapture(VIDEO);
  video.size(640, 480);
  video.hide();

  prevFrame = createImage(640, 480);
}

function draw() {
  image(video, 0, 0);

  video.loadPixels();
  prevFrame.loadPixels();

  let motion = 0;

  // Calculate motion
  for (let i = 0; i < video.pixels.length; i += 4) {
    let r1 = video.pixels[i];
    let g1 = video.pixels[i + 1];
    let b1 = video.pixels[i + 2];

    let r2 = prevFrame.pixels[i];
    let g2 = prevFrame.pixels[i + 1];
    let b2 = prevFrame.pixels[i + 2];

    let diff = dist(r1, g1, b1, r2, g2, b2);

    if (diff > threshold) {
      motion++;
    }
  }

  // Normalize motion
  let motionLevel = motion / (video.width * video.height);

  // Apply corruption effect based on motion
  glitchEffect(motionLevel);

  // Save current frame as previous
  prevFrame.copy(video, 0, 0, video.width, video.height, 0, 0, video.width, video.height);
}

function glitchEffect(level) {
  let intensity = level * 1000;

  // Horizontal slice glitch
  for (let i = 0; i < intensity; i++) {
    let y = random(height);
    let h = random(5, 20);
    let offset = random(-50, 50);

    copy(0, y, width, h, offset, y, width, h);
  }

  // RGB channel shift
  tint(0, 255, 0, 100);
  image(video, random(-intensity/10, intensity/10), 0);

  tint(0, 255, 255, 100);
  image(video, random(-intensity/10, intensity/10), 0);

  noTint();

  noStroke();

  // Define two colours
  let colorA = color(0, 245, 0, 120);   // red
  let colorB = color(170, 0, 255, 120); // cyan

  // Two-colour noise blocks
  
  for (let i = 0; i < intensity / 5; i++) {
    if (random() < 0.5) {
      fill(colorA);
    } else {
      fill(colorB);
    }

    rect(random(width), random(height), random(10, 40), random(10, 40));
  }
}