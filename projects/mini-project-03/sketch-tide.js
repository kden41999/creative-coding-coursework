let amplitude, frequency, xSpeed, travel, phase;
let direction = 1;

function setup() {
  createCanvas(900, 900);
  resetMotion();
}

function draw() {
  background(244, 236, 220);
  stroke(31, 44, 55, 22); strokeWeight(1);
  for (let y = 180; y < 800; y += 100) line(55, y, width - 55, y);

  if (keyIsPressed && (key == "r" || key == "R")) resetMotion();
  if (mouseIsPressed) {
    direction = -1;
  } else {
    direction = 1;
  }
  if (mouseX > 0 && mouseX < width) amplitude = map(mouseX, 0, width, 25, 125);

  travel = travel + xSpeed * direction;
  if (travel > width + 150) travel = 0;
  if (travel < 0) travel = width + 150;

  for (let i = 0; i < 15; i++) {
    let x = (i * 75 + travel) % (width + 150) - 75;
    let wave = sin(frameCount * frequency + i * 0.55 + phase);
    let y1 = height * 0.43 + wave * amplitude;
    let y2 = height * 0.62 - wave * amplitude * 0.55;
    let size = map(wave, -1, 1, 16, 46);

    noStroke(); fill(55, 91, 168, 175); circle(x, y1, size);
    fill(220, 107, 89, 145); circle(x, y2, size * 0.65);
    stroke(99, 177, 157, 75); strokeWeight(2);
    line(x, y1 + size / 2, x, y2 - size * 0.325);
  }

  noStroke(); fill(31, 44, 55);
  textAlign(CENTER, CENTER); textFont("sans-serif"); textStyle(BOLD); textSize(17);
  text("02 / TIDE", width / 2, 42);
  textStyle(NORMAL); textFont("monospace"); textSize(11);
  text("LINEAR MOTION + OSCILLATION", width / 2, 68);
  rect(0, 820, width, 80); fill(244, 236, 220); textSize(12);
  text("MOUSE X: BREATH DEPTH", 180, 862);
  text("HOLD MOUSE: REVERSE", 480, 862);
  text("R: NEW RHYTHM", 745, 862);
}

function resetMotion() {
  amplitude = random(40, 90);
  frequency = random(0.015, 0.035);
  xSpeed = random(0.6, 1.3);
  phase = random(0, TWO_PI);
  travel = 0;
}
