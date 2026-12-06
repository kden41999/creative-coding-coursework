let seed;

function setup() {
  createCanvas(800, 500);
  angleMode(DEGREES);
  seed = random(1000);
}

function draw() {
  background(6, 18, 38);

  for (let radius = 35; radius < 350; radius += 35) {
    for (let angle = 0; angle < 360; angle += 12) {
      let warp = sin(angle * 3 + radius) * 8 + noise(angle * 0.03, radius * 0.02, seed) * 18;
      let x = width / 2 + cos(angle) * (radius + warp);
      let y = 265 + sin(angle) * (radius + warp) * 0.55;
      let size = 3 + noise(angle * 0.05, radius * 0.03, seed) * 5;
      noStroke(); fill(117, 255, 214, map(radius, 35, 350, 230, 90));
      circle(x, y, size);
    }
  }

  noStroke(); fill(238, 177, 73); circle(width / 2, 265, 12);
  fill(249, 241, 222);
  textAlign(CENTER, CENTER); textFont("sans-serif"); textStyle(BOLD); textSize(16);
  text("RIPPLES / RADIAL + SINE + NOISE", width / 2, 38);
  textStyle(NORMAL); textFont("monospace"); textSize(10);
  text("CLICK FOR A NEW POND AND PNG", width / 2, 62);
  noLoop();
}

function mousePressed() {
  seed = random(1000);
  redraw();
  saveCanvas("ripples", "png");
}
