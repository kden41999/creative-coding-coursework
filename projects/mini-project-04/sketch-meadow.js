let seed;

function setup() {
  createCanvas(800, 500);
  seed = random(1000);
}

function draw() {
  background(225, 237, 231);
  noStroke(); fill(238, 177, 73, 120); circle(655, 100, 95);

  for (let y = 175; y < 455; y += 45) {
    for (let x = 20; x < width; x += 32) {
      let n = noise(x * 0.015, y * 0.015, seed);
      let h = map(n, 0, 1, 12, 55);
      let sway = map(noise(x * 0.02 + seed, y * 0.02), 0, 1, -7, 7);
      stroke(45, 95, 75, 175); strokeWeight(2);
      line(x, y, x + sway, y - h);
      noStroke(); fill(55, 91, 120, 150);
      circle(x + sway, y - h, 3 + n * 5);
    }
  }

  noStroke(); fill(31, 44, 55);
  textAlign(CENTER, CENTER); textFont("sans-serif"); textStyle(BOLD); textSize(16);
  text("MEADOW / GRID + NOISE", width / 2, 38);
  textStyle(NORMAL); textFont("monospace"); textSize(10);
  text("CLICK FOR A NEW FIELD AND PNG", width / 2, 62);
  noLoop();
}

function mousePressed() {
  seed = random(1000);
  redraw();
  saveCanvas("meadow", "png");
}
