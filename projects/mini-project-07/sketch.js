let dancers = [];

function setup() {
  createCanvas(800, 500);
  for (let i = 0; i < 5; i++) {
    dancers.push(new LumaDancer(120 + i * 140, 265));
  }
}

function draw() {
  background(20, 24, 48);
  noStroke(); fill(117, 255, 214, 25);
  for (let i = 0; i < 6; i++) circle(70 + i * 135, 105, 50);
  stroke(249, 241, 222, 45); line(0, 395, width, 395);

  for (let i = 0; i < dancers.length; i++) {
    dancers[i].update();
    dancers[i].display();
  }

  noStroke(); fill(249, 241, 222);
  textAlign(CENTER, CENTER); textFont("sans-serif"); textStyle(BOLD); textSize(16);
  text("LUMA DANCE PARTY", width / 2, 38);
  textStyle(NORMAL); textFont("monospace"); textSize(10);
  text("HOLD THE MOUSE TO RAISE THE ENERGY", width / 2, 62);
  fill(117, 255, 214); textSize(11);
  text("FIVE INSTANCES OF ONE SELF-CONTAINED CLASS", width / 2, 478);
}

class LumaDancer {
  constructor(startX, startY) {
    this.startX = startX;
    this.startY = startY;
    this.x = startX;
    this.y = startY;
    this.phase = random(TWO_PI);
    this.step = random(0.8, 1.2);
    this.size = random(60, 75);
    this.r = random(80, 140);
    this.g = random(180, 240);
    this.b = random(170, 230);
    this.energy = 1;
  }

  update() {
    this.x = this.startX + sin(frameCount * 0.03 * this.step + this.phase) * 22;
    this.y = this.startY - abs(sin(frameCount * 0.05 * this.step + this.phase)) * 22;
    this.angle = sin(frameCount * 0.04 + this.phase) * 0.12;
    if (mouseIsPressed) {
      this.energy = 2;
    } else {
      this.energy = 1;
    }
  }

  display() {
    push();
    translate(this.x, this.y);
    rotate(this.angle);
    scale(1 + sin(frameCount * 0.05 + this.phase) * 0.04);
    this.drawArm(-1);
    this.drawArm(1);

    stroke(249, 241, 222); strokeWeight(8); strokeCap(ROUND);
    line(-15, 30, -25, 80); line(15, 30, 25, 80);
    noStroke(); fill(this.r, this.g, this.b, 215);
    ellipse(0, 0, this.size, this.size * 1.1);
    fill(238, 177, 73); triangle(-25, -38, 0, -75, 25, -38);
    fill(249, 241, 222); circle(0, -35, 45);
    fill(20, 24, 48); circle(-8, -38, 5); circle(8, -38, 5);
    noFill(); stroke(20, 24, 48); strokeWeight(2); arc(0, -30, 18, 15, 0, PI);
    pop();
  }

  drawArm(side) {
    push();
    translate(side * 25, -10);
    rotate(side * (0.5 + sin(frameCount * 0.06 * this.energy + this.phase) * 0.45));
    stroke(this.r, this.g, this.b); strokeWeight(9); strokeCap(ROUND);
    line(0, 0, side * 42, 35);
    noStroke(); fill(238, 177, 73); circle(side * 42, 35, 13);
    pop();
  }
}
