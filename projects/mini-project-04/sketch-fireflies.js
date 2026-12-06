let seed;

function setup() {
  createCanvas(800, 500);
  seed = random(1000);
}

function draw() {
  background(8, 20, 45);
  noStroke(); fill(6, 35, 38); rect(0, 450, width, 50);

  for (let i = 0; i < 90; i++) {
    let x = random(20, width - 20);
    let y = random(90, 450);
    let n = noise(x * 0.01, y * 0.01, seed);
    let size = map(n, 0, 1, 2, 9);
    let brightness = map(n, 0, 1, 70, 230);

    noStroke(); fill(249, 220, 120, brightness);
    circle(x, y, size);
    if (n > 0.65) {
      noFill(); stroke(249, 220, 120, 45); strokeWeight(1);
      circle(x, y, size * 3.5);
    }
  }

  noStroke(); fill(249, 241, 222);
  textAlign(CENTER, CENTER); textFont("sans-serif"); textStyle(BOLD); textSize(16);
  text("FIREFLIES / RANDOM + NOISE", width / 2, 38);
  textStyle(NORMAL); textFont("monospace"); textSize(10);
  text("CLICK FOR A NEW SKY AND PNG", width / 2, 62);
  noLoop();
}

function mousePressed() {
  seed = random(1000);
  redraw();
  saveCanvas("fireflies", "png");
}
