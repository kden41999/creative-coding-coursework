let spotSize, energy = 1;

function setup() {
  createCanvas(800, 500);
  spotSize = random(5, 12);
}

function draw() {
  drawCreature();
}

function drawCreature() {
  background(6, 18, 38);
  noStroke(); fill(117, 255, 214, 35);
  for (let i = 0; i < 12; i++) {
    circle(i * 75, 90 + (i % 3) * 120, 4 + (i % 2) * 3);
  }

  if (mouseIsPressed) {
    energy = 2;
  } else {
    energy = 1;
  }

  push();
  let bob = sin(frameCount * 0.025) * 10;
  translate(width / 2, 220 + bob);
  rotate(map(mouseX, 0, width, -0.12, 0.12));

  drawFin(-0.55, 0);
  drawFin(-0.18, 1.5);
  drawFin(0.18, 3);
  drawFin(0.55, 4.5);

  let pulse = 1 + sin(frameCount * 0.04) * 0.04;
  if (mouseIsPressed) pulse += 0.08;
  push();
  scale(pulse);
  drawBody();
  pop();
  pop();

  noStroke(); fill(249, 241, 222);
  textAlign(CENTER, CENTER); textFont("sans-serif"); textStyle(BOLD); textSize(16);
  text("MOTE / THE TIDEKEEPER", width / 2, 38);
  textStyle(NORMAL); textFont("monospace"); textSize(10);
  text("HOLD: EXCITE  /  CLICK: NEW SPOTS", width / 2, 62);
  fill(5, 15, 28, 220); rect(0, 455, width, 45);
  fill(117, 255, 214); textSize(11);
  text("A SMALL POND CREATURE LEARNING TO MOVE", width / 2, 478);
}

function drawFin(angle, phase) {
  push();
  rotate(angle + sin(frameCount * 0.05 * energy + phase) * 0.22);
  noStroke(); fill(99, 177, 157, 190);
  beginShape();
  vertex(-11, 35); vertex(11, 35); vertex(9, 105);
  vertex(0, 140); vertex(-9, 105);
  endShape(CLOSE);
  pop();
}

function drawBody() {
  stroke(170, 255, 230); strokeWeight(2); fill(117, 255, 214, 185);
  beginShape();
  vertex(0, -70); vertex(45, -45); vertex(60, 0); vertex(40, 48);
  vertex(0, 70); vertex(-40, 48); vertex(-60, 0); vertex(-45, -45);
  endShape(CLOSE);

  noStroke(); fill(238, 177, 73, 175); circle(0, 15, 35);
  fill(249, 220, 120, 150);
  circle(-25, 5, spotSize); circle(22, 28, spotSize * 0.8); circle(0, -38, spotSize * 0.65);
  fill(6, 18, 38);
  circle(-20, -15, 10); circle(20, -15, 10);
  fill(249, 241, 222);
  circle(-18, -18, 3); circle(22, -18, 3);
  noFill(); stroke(6, 18, 38); strokeWeight(3);
  arc(0, 2, 25, 22, 0, PI);
}

function mousePressed() {
  spotSize = random(5, 12);
}
