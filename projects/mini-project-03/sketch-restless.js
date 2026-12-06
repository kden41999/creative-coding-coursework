let x, y, xSpeed, ySpeed, gravity, gravityBase;
let diameter = 60;

function setup() {
  createCanvas(900, 900);
  resetMotion();
}

function draw() {
  background(244, 236, 220, 45);
  stroke(31, 44, 55, 18); strokeWeight(1);
  for (let i = 0; i <= 800; i += 90) {
    line(i, 0, i, 800); line(0, i, width, i);
  }

  if (keyIsPressed && (key == "r" || key == "R")) resetMotion();
  if (mouseIsPressed) {
    gravity = -gravityBase;
  } else {
    gravity = gravityBase;
  }

  ySpeed = ySpeed + gravity;
  x = x + xSpeed;
  y = y + ySpeed;
  let radius = diameter / 2;

  if (x < radius || x > width - radius) {
    xSpeed = xSpeed * -1;
    x = constrain(x, radius, width - radius);
  }
  if (y > height - 100 - radius) {
    y = height - 100 - radius;
    ySpeed = random(-11, -7);
  }
  if (y < radius) {
    y = radius;
    ySpeed = random(1, 3);
  }

  noStroke(); fill(220, 107, 89); circle(x, y, diameter);
  fill(255, 255, 255, 105); circle(x - 10, y - 10, 17);
  noFill(); stroke(31, 44, 55, 80); line(0, 800, width, 800);

  noStroke(); fill(31, 44, 55);
  textAlign(CENTER, CENTER); textFont("sans-serif"); textStyle(BOLD); textSize(17);
  text("01 / RESTLESS", width / 2, 42);
  textStyle(NORMAL); textFont("monospace"); textSize(11);
  text("LINEAR MOTION + ACCELERATION", width / 2, 68);
  rect(0, 820, width, 80); fill(244, 236, 220); textSize(12);
  text("HOLD MOUSE: REVERSE GRAVITY", 245, 862);
  text("R: NEW ARRANGEMENT", 700, 862);
}

function resetMotion() {
  background(244, 236, 220);
  x = random(80, 820);
  y = random(90, 330);
  xSpeed = random(-3, 3);
  ySpeed = random(-2, 2);
  gravityBase = random(0.16, 0.28);
}
