let phase, pulseAmount, pulseRate, radiusOffset;

function setup() {
  createCanvas(900, 900);
  resetMotion();
}

function draw() {
  if (keyIsPressed && (key == "r" || key == "R")) resetMotion();
  background(6, 18, 38, 22);

  let centerX = width / 2;
  let centerY = height / 2;
  if (mouseIsPressed) {
    centerX = mouseX;
    centerY = mouseY;
  }

  for (let i = 0; i < 3; i++) {
    let angle = frameCount * (0.008 + i * 0.004) + phase * (i + 1);
    let baseRadius = 150 + i * 85 + radiusOffset;
    let radius = baseRadius + sin(frameCount * pulseRate + i) * pulseAmount;
    let x = centerX + cos(angle) * radius;
    let y = centerY + sin(angle) * radius;
    let orbR = 117, orbG = 255, orbB = 214;
    let size = 22;

    if (i == 1) {
      orbR = 238; orbG = 177; orbB = 73; size = 17;
    } else if (i == 2) {
      orbR = 239; orbG = 133; orbB = 116; size = 13;
    }

    noFill(); stroke(249, 241, 222, 22); strokeWeight(1);
    circle(centerX, centerY, baseRadius * 2);
    noStroke(); fill(orbR, orbG, orbB, 35); circle(x, y, size * 3.5);
    fill(orbR, orbG, orbB, 90); circle(x, y, size * 1.9);
    fill(orbR, orbG, orbB); circle(x, y, size);
    fill(249, 241, 222); circle(x - size * 0.18, y - size * 0.18, size * 0.25);
  }

  noStroke(); fill(249, 241, 222);
  textAlign(CENTER, CENTER); textFont("sans-serif"); textStyle(BOLD); textSize(17);
  text("03 / ORBIT", width / 2, 42);
  textStyle(NORMAL); textFont("monospace"); textSize(11);
  text("ANGULAR MOTION + OSCILLATION", width / 2, 68);
  fill(5, 15, 28, 235); rect(0, 820, width, 80);
  fill(249, 241, 222); textSize(12);
  text("HOLD MOUSE: MOVE THE CENTER", 280, 862);
  text("R: NEW ORBITS", 705, 862);
}

function resetMotion() {
  background(6, 18, 38);
  phase = random(0, TWO_PI);
  pulseAmount = random(20, 55);
  pulseRate = random(0.015, 0.03);
  radiusOffset = random(-25, 25);
}
