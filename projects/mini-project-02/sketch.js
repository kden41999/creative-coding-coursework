let skyR = 6, skyG = 18, skyB = 38;
let seaR = 11, seaG = 61, seaB = 82;
let glowR = 117, glowG = 255, glowB = 214;
let gazeX = 0, gazeY = 0, planktonTime = 0;
let dreamMode = false, rippleSize = 0, waveOffset = 0;

function setup() {
  createCanvas(900, 900);
  angleMode(DEGREES);
}

function draw() {
  updateDreamMode();
  drawBackground();
  drawBody();
  drawFace();
  drawHeadphones();
  drawWater();
  drawPlankton();
  drawMouseMemory();
  drawInterface();
}

function updateDreamMode() {
  dreamMode = keyIsPressed && (key == "d" || key == "D");
  if (keyIsPressed && (key == "r" || key == "R")) resetMemory();

  if (dreamMode) {
    skyR = 70; skyG = 65; skyB = 105;
    seaR = 85; seaG = 85; seaB = 125;
    glowR = 255; glowG = 183; glowB = 143;
  } else {
    skyR = 6; skyG = 18; skyB = 38;
    seaR = 11; seaG = 61; seaB = 82;
    glowR = 117; glowG = 255; glowB = 214;
  }
}

function drawBackground() {
  background(skyR, skyG, skyB);
  noStroke(); fill(255, 241, 196, 165);
  for (let i = 0; i < 16; i++) {
    circle((i * 157) % width, 90 + (i * 71) % 390, 2 + (i % 3));
  }

  let moonY = 165 + map(mouseY, 0, height, -8, 8);
  fill(249, 231, 173, 35); circle(735, moonY, 190);
  fill(249, 231, 173, 65); circle(735, moonY, 145);
  fill(249, 231, 173); circle(735, moonY, 104);
  fill(skyR, skyG, skyB, 90); circle(710, moonY - 15, 18);
  noFill(); stroke(glowR, glowG, glowB, 55); strokeWeight(2);
  arc(735, moonY, 255, 255, 105, 275);
}

function drawBody() {
  noStroke(); fill(169, 112, 82); rect(382, 510, 136, 150, 35);
  fill(211, 161, 119); rect(382, 500, 136, 145, 35);
  fill(55, 91, 168); ellipse(450, 850, 570, 500);
  fill(249, 241, 222); triangle(365, 635, 535, 635, 450, 900);
  fill(37, 59, 116);
  triangle(350, 632, 405, 660, 320, 835);
  triangle(550, 632, 495, 660, 580, 835);

  noFill(); stroke(37, 59, 116); strokeWeight(4);
  circle(450, 770, 66); rect(423, 743, 54, 54);
  noStroke(); fill(37, 59, 116);
  textAlign(CENTER, CENTER); textFont("monospace"); textSize(13);
  text("MAKE / THINK", 450, 828);
}

function drawFace() {
  noStroke(); fill(28, 31, 39); ellipse(450, 342, 368, 424);
  fill(211, 161, 119);
  ellipse(290, 390, 72, 104); ellipse(610, 390, 72, 104);
  ellipse(450, 375, 320, 390);

  fill(28, 31, 39);
  beginShape();
  vertex(296, 350); vertex(286, 286); vertex(335, 199);
  vertex(388, 174); vertex(448, 163); vertex(512, 172);
  vertex(565, 200); vertex(600, 243); vertex(614, 296);
  vertex(606, 350); vertex(557, 291); vertex(525, 273);
  vertex(488, 272); vertex(449, 286); vertex(409, 304);
  vertex(370, 319); vertex(333, 344);
  endShape(CLOSE);

  noFill(); stroke(65, 67, 77); strokeWeight(4);
  arc(451, 265, 255, 150, 205, 326);
  arc(457, 267, 205, 118, 205, 320);
  stroke(169, 112, 82); strokeWeight(3); line(390, 190, 420, 277);
  stroke(31, 44, 55); strokeWeight(9); strokeCap(ROUND);
  arc(375, 337, 82, 33, 190, 345);
  arc(525, 337, 82, 33, 195, 350);

  gazeX = 0; gazeY = 0;
  if (mouseX > 0 && mouseX < width && mouseY > 0 && mouseY < height) {
    gazeX = map(mouseX, 0, width, -8, 8);
    gazeY = map(mouseY, 0, height, -3, 3);
  }
  drawEye(375, 378); drawEye(525, 378);

  noFill(); stroke(169, 112, 82); strokeWeight(4);
  line(454, 400, 443, 435); arc(453, 434, 31, 24, 15, 105);
  noStroke(); fill(220, 107, 89, 62);
  ellipse(345, 446, 64, 27); ellipse(555, 446, 64, 27);

  if (mouseIsPressed) {
    noStroke(); fill(105, 55, 66); ellipse(450, 480, 43, 48);
    fill(230, 130, 125); ellipse(450, 495, 25, 12);
  } else {
    noFill(); stroke(31, 44, 55); strokeWeight(5);
    arc(450, 463, 105, 62, 18, 162);
    stroke(220, 107, 89); strokeWeight(3); arc(450, 482, 43, 18, 20, 160);
  }
}

function drawEye(x, y) {
  noStroke(); fill(249, 241, 222); ellipse(x, y, 70, 34);
  fill(37, 59, 116); circle(x + gazeX, y + gazeY, 25);
  fill(31, 44, 55); circle(x + gazeX, y + gazeY, 12);
  fill(249, 241, 222); circle(x + 4 + gazeX, y - 4 + gazeY, 4);
}

function drawHeadphones() {
  noFill(); stroke(31, 44, 55); strokeWeight(20);
  arc(450, 610, 286, 235, 18, 162);
  stroke(238, 177, 73); strokeWeight(6);
  arc(450, 610, 286, 235, 25, 155);
  noStroke(); fill(31, 44, 55);
  rect(299, 653, 60, 99, 22); rect(541, 653, 60, 99, 22);
  fill(238, 177, 73);
  rect(313, 666, 16, 72, 8); rect(571, 666, 16, 72, 8);
}

function drawWater() {
  noStroke(); fill(seaR, seaG, seaB, 155); rect(0, 560, width, 340);
  noFill(); stroke(glowR, glowG, glowB, 105); strokeWeight(3);
  for (let x = -90; x < width + 90; x += 90) {
    arc(x + waveOffset, 565, 120, 28, 0, 180);
  }
  waveOffset = (waveOffset + 0.25) % 90;
}

function drawPlankton() {
  planktonTime++;
  for (let i = 0; i < 8; i++) {
    let speed = 0.35 + (i % 3) * 0.15;
    let x = (i * 137 + planktonTime * speed) % 940 - 20;
    let y = 625 + (i % 4) * 65;
    let size = 6 + (i % 4) * 2;
    drawOnePlankton(x, y, size);
  }
}

function drawOnePlankton(x, y, size) {
  noStroke();
  if (mouseIsPressed) {
    fill(glowR, glowG, glowB, 25); circle(x, y, size * 4);
    fill(glowR, glowG, glowB, 70); circle(x, y, size * 2.3);
    fill(glowR, glowG, glowB, 240); circle(x, y, size);
  } else {
    fill(glowR, glowG, glowB, 65); circle(x, y, size * 0.65);
  }
}

function drawMouseMemory() {
  if (mouseX > 0 && mouseX < width && mouseY > 0 && mouseY < height) {
    noFill(); stroke(glowR, glowG, glowB, 135); strokeWeight(2);
    circle(mouseX + 18, mouseY - 20, 11);
    circle(mouseX - 13, mouseY - 38, 7);
    circle(mouseX + 5, mouseY - 57, 4);
  }

  if (mouseIsPressed) {
    rippleSize = (rippleSize + 3) % 180;
    noFill(); stroke(glowR, glowG, glowB, 190); strokeWeight(3);
    circle(mouseX, mouseY, rippleSize);
    stroke(glowR, glowG, glowB, 95); circle(mouseX, mouseY, rippleSize * 0.62);
  } else {
    rippleSize = 0;
  }
}

function drawInterface() {
  noStroke(); fill(249, 241, 222);
  textAlign(CENTER, CENTER); textFont("sans-serif"); textStyle(BOLD); textSize(16);
  text("THE NIGHT SWIM", width / 2, 45);
  textStyle(NORMAL); textFont("monospace"); textSize(11);
  text("A DREAM YOU CAN DISTURB", width / 2, 70);
  fill(5, 15, 28, 205); rect(0, 842, width, 58);
  fill(glowR, glowG, glowB); textSize(12);
  text("HOLD MOUSE: WAKE THE WATER", 170, 873);
  text("HOLD D: DREAM IN COLOR", 500, 873);
  text("R: RESET", 790, 873);
}

function resetMemory() {
  planktonTime = 0;
  rippleSize = 0;
  waveOffset = 0;
}
