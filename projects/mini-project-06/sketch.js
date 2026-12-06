let pipFrames = [];
let fireflyFrames = [];
let pipX = -100;
let flyX = 500;
let flyY = 210;

async function setup() {
  createCanvas(800, 500);
  imageMode(CENTER);
  let pipPromises = [];
  let flyPromises = [];

  for (let i = 0; i < 4; i++) {
    pipPromises.push(loadImage("assets/pip-" + i + ".png"));
    flyPromises.push(loadImage("assets/firefly-" + i + ".png"));
  }
  pipFrames = await Promise.all(pipPromises);
  fireflyFrames = await Promise.all(flyPromises);
}

function draw() {
  background(8, 20, 45);
  noStroke(); fill(249, 220, 120, 90);
  for (let i = 0; i < 12; i++) {
    circle(i * 73, 90 + (i % 3) * 45, 3 + (i % 2) * 2);
  }
  fill(6, 35, 38); rect(0, 400, width, 100);
  stroke(117, 255, 214, 70); strokeWeight(2); line(0, 400, width, 400);

  if (mouseX > 0 && mouseX < width && mouseY > 0 && mouseY < height) {
    flyX = mouseX;
    flyY = mouseY;
  } else {
    flyX = 500 + sin(frameCount * 0.025) * 180;
    flyY = 210 + cos(frameCount * 0.035) * 60;
  }

  pipX = pipX + 1.3;
  if (pipX > 850) pipX = -100;
  let pipY = 330 + sin(frameCount * 0.12) * 5;
  let distance = dist(pipX, 330, flyX, flyY);
  if (distance < 170) pipY = 300 + sin(frameCount * 0.18) * 12;

  let pipFrame = floor(frameCount / 7) % pipFrames.length;
  let flyFrame = floor(frameCount / 3) % fireflyFrames.length;
  noStroke(); fill(249, 220, 120, 25); circle(flyX, flyY, 90);
  image(fireflyFrames[flyFrame], flyX, flyY, 130, 130);
  image(pipFrames[pipFrame], pipX, pipY, 160, 160);

  noStroke(); fill(249, 241, 222);
  textAlign(CENTER, CENTER); textFont("sans-serif"); textStyle(BOLD); textSize(16);
  text("PIP AND THE FIREFLY", width / 2, 38);
  textStyle(NORMAL); textFont("monospace"); textSize(10);
  text("MOVE YOUR CURSOR TO GUIDE THE FIREFLY", width / 2, 62);
  fill(117, 255, 214); textSize(11);
  text("A HAND-DRAWN NIGHT WALK", width / 2, 478);
}
