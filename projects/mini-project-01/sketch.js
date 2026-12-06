let gazeX = 0, gazeY = 0;

function setup() {
  createCanvas(900, 900);
  angleMode(DEGREES);
}

function draw() {
  noStroke();
  fill(225, 237, 231); rect(0, 0, width / 2, height);
  fill(244, 222, 205); rect(width / 2, 0, width / 2, height);

  stroke(31, 44, 55, 20); strokeWeight(1);
  for (let i = 0; i <= height; i += 45) {
    if (i <= width / 2) line(i, 0, i, height);
    line(0, i, width / 2, i);
  }

  noFill(); stroke(220, 107, 89, 80); strokeWeight(3);
  arc(735, 220, 330, 330, 105, 285);
  arc(735, 220, 250, 250, 105, 285);
  noStroke(); fill(238, 177, 73, 120); circle(740, 205, 150);
  fill(249, 241, 222, 130); circle(740, 205, 100);
  fill(220, 107, 89); circle(115, 170, 14);
  fill(55, 91, 168); circle(782, 410, 18);
  circle(715, 585, 11);

  drawBody();
  drawFace();
  drawHeadphones();

  noStroke(); fill(31, 44, 55);
  textAlign(CENTER, CENTER); textFont("sans-serif"); textSize(14);
  text("A SELF-PORTRAIT IN SHAPES", width / 2, 48);
  textFont("monospace"); textSize(18); textAlign(LEFT, CENTER);
  text("{ x + y }", 58, 535);
  textSize(14); text("A.N. / 2026", 48, 858);
  textAlign(RIGHT, CENTER); text("LOGIC x IMAGINATION", 852, 858);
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
  noFill(); stroke(31, 44, 55); strokeWeight(5);
  arc(450, 463, 105, 62, 18, 162);
  stroke(220, 107, 89); strokeWeight(3); arc(450, 482, 43, 18, 20, 160);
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
