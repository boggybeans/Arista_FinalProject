let camera;
let prevImg;
let currImg;
let diffImg;
let spotImg;
let threshold = 0.1;
let grid;

//PNGs
let png1, png2, png3, png4, png5, png6, png7;

// positions and sizes
let png1X, png1Y, png1Width, png1Height;
let png2X, png2Y, png2Width, png2Height;
let png3X, png3Y, png3Width, png3Height;
let png5X, png5Y, png5Width, png5Height;
let png6X, png6Y, png6Width, png6Height;
let png7X, png7Y, png7Width, png7Height;

function preload() {
  png1 = loadImage("flourish1.png");  
  png2 = loadImage("nihao.png");    
  png3 = loadImage("flourish2.png")
  png5 = loadImage("frut.png")
  png6 = loadImage("frut2.png")
  png7 = loadImage("frut3.png")
  
}

function setup() {
  createCanvas(550, 400);
  pixelDensity(1);

camera = createVideo("sky.mov");
camera.size(550, 400);
camera.volume(0);     // mute
camera.loop();        // repeat forever
camera.hide();


  grid = new Grid(550, 400);

  // initial PNG positions and sizes
  png1Width = 250;
  png1Height = 420;
  png1X = -20;  // center horizontally
  png1Y = 95; // center vertically

  png2Width = 220;
  png2Height = 230;
  png2X = 330; 
  png2Y = 240;
  
  png3Width = 250;
  png3Height = 250;
  png3X = 380;
  png3Y = 60;
  
  png5Width = 250;
  png5Height = 220;
  png5X = 400;
  png5Y = -45;
  
  png6Width = 250;
  png6Height = 400;
  png6X = -80;
  png6Y = 0;
  
  png7Width = 230;
  png7Height = 200;
  png7X = -80;
  png7Y = 40;
}

function draw() {
  background(120);

  // draw camera feed first
  image(camera, 0, 0, 550, 400);
tint(175, 0, 255, 120); // overlay 
image(camera, 0, 0, 550, 400);
tint(255); // reset for PNGs/text

  camera.loadPixels();

  let smallW = camera.width / 8;
  let smallH = camera.height / 8;

  // motion detection
  currImg = createImage(smallW, smallH);
  currImg.copy(camera, 0, 0, camera.width, camera.height, 0, 0, smallW, smallH);
  currImg.filter("gray");
  currImg.filter("blur", 2);

  diffImg = createImage(smallW, smallH);

  spotImg = createImage(smallW / 2, smallH / 2);
  spotImg.copy(camera, 0, 0, camera.width, camera.height, 0, 0, smallW / 2, smallH / 2);
  spotImg.filter("gray");

  if (prevImg) {
    currImg.loadPixels();
    prevImg.loadPixels();
    diffImg.loadPixels();
    spotImg.loadPixels();

    for (let x = 0; x < currImg.width; x++) {
      for (let y = 0; y < currImg.height; y++) {
        let i = (x + y * currImg.width) * 4;
        let d = abs(currImg.pixels[i] - prevImg.pixels[i]);
        diffImg.pixels[i + 0] = d;
        diffImg.pixels[i + 1] = d;
        diffImg.pixels[i + 2] = d;
        diffImg.pixels[i + 3] = 255;
      }
    }

    diffImg.updatePixels();
  }

  //text 
  textSize(80); 
text("Salutations",60, 50); 
textFont("cursive"); 
fill(16, 255, 0); 
textStyle(BOLD);
  
  push();
translate(48, 250);   // move origin to where text should be
rotate(-HALF_PI);      // -90 degrees (use HALF_PI for +90)
textSize(52);
textFont("Helvetica")
fill(222,0,251);
text("hallo", 0, 0);
pop();

  push();
translate(358, 355);
scale(2,1);
rotate(PI);    
textSize(60);
textFont("cursive")
fill(117,0,176);
text("splendid", 0, 0);
pop();
  
  
  prevImg = createImage(smallW, smallH);
  prevImg.copy(currImg, 0, 0, currImg.width, currImg.height, 0, 0, smallW, smallH);

  diffImg.filter("threshold", threshold);

  image(currImg, 1280, 0);
  image(diffImg, 1280, currImg.height);

  grid.update(diffImg);


  push();
  translate(png1X + png1Width / 2, png1Y + png1Height / 2);
  rotate(radians(20)); // change angle here
  imageMode(CENTER);
  image(png1, 0, 0, png1Width, png3Height);
  pop();
  image(png2, png2X, png2Y, png2Width, png2Height);

  push();
  translate(png3X + png3Width / 2, png3Y + png3Height / 2);
  rotate(radians(-50)); // change angle here
  imageMode(CENTER);
  image(png3, 0, 0, png3Width, png3Height);
  pop();
  image(png5, png5X, png5Y, png5Width, png5Height);
   image(png6, png6X, png6Y, png6Width, png6Height)
  image(png7, png7X, png7Y, png7Width, png7Height);
}



// Grid class (unchanged) 
var Grid = function (_w, _h) {
  this.diffImg = 0;
  this.noteWidth = 10;
  this.worldWidth = _w;
  this.worldHeight = _h;
  this.numOfNotesX = int(this.worldWidth / this.noteWidth);
  this.numOfNotesY = int(this.worldHeight / this.noteWidth);
  this.arrayLength = this.numOfNotesX * this.numOfNotesY;
  this.noteStates = new Array(this.arrayLength).fill(0);
  this.colorArray = [];

  for (var i = 0; i < this.arrayLength; i++) {
    this.colorArray.push(
      lerpColor(color(36, 222, 0, 150), color(0, 95, 255, 150), 0.0009 * i)
    );
  }

  this.update = function (_img) {
    this.diffImg = _img;
    this.diffImg.loadPixels();

    for (var x = 0; x < this.diffImg.width; x++) {
      for (var y = 0; y < this.diffImg.height; y++) {
        var index = (x + y * this.diffImg.width) * 4;
        var state = diffImg.pixels[index + 0];

        if (state > 128) { // relaxed threshold
          var screenX = map(x, 0, this.diffImg.width, 0, this.worldWidth);
          var screenY = map(y, 0, this.diffImg.height, 0, this.worldHeight);
          var noteIndexX = int(screenX / this.noteWidth);
          var noteIndexY = int(screenY / this.noteWidth);
          var noteIndex = noteIndexX + noteIndexY * this.numOfNotesX;
          this.noteStates[noteIndex] = 1;
        }
      }
    }

    for (var i = 0; i < this.arrayLength; i++) {
      this.noteStates[i] -= 0.06;
      this.noteStates[i] = constrain(this.noteStates[i], 0, 1);
    }

    this.draw();
  };

  this.draw = function () {
    push();
    noStroke();
    for (var x = 0; x < this.numOfNotesX / 2; x++) {
      for (var y = 0; y < this.numOfNotesY / 2; y++) {
        var posX = this.noteWidth / 2 + 2 * x * this.noteWidth;
        var posY = this.noteWidth / 2 + 2 * y * this.noteWidth;
        var noteIndex = x + y * this.numOfNotesX;

        if (this.noteStates[noteIndex] > 0) {
          // draw PNG instead of rectangle
          if (png4) {
            image(
              png4,
              posX - camera.width / 40,
              posY - camera.height / 40,
              camera.width / 20,
              camera.height / 20
            );
          }
        }
      }
    }
    pop();
  };
};
