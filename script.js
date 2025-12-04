let confetti = [];
let cnv;
const NUM_CONFETTI = 70;

function setup() {
  // find container and use its size (fallback to 800x300)
  const wrap = document.getElementById('canvas-wrap');
  const w = Math.max(320, wrap ? wrap.clientWidth : 800);
  const h = Math.max(180, wrap ? wrap.clientHeight : 300);


  cnv = createCanvas(w, h);
  if (wrap) cnv.parent('canvas-wrap');

  pixelDensity(1);
  colorMode(RGB, 255);
  noStroke();

  //  confetti
  confetti = [];
  for (let i = 0; i < NUM_CONFETTI; i++) {
    confetti.push(new Confetti(random(width), random(-height, height), random(6, 18), random(0.6, 2.2)));
  }
}

function windowResized() {

  const wrap = document.getElementById('canvas-wrap');
  if (!wrap) return;
  const w = Math.max(320, wrap.clientWidth);
  const h = Math.max(180, wrap.clientHeight);
  resizeCanvas(w, h);
  
  for (let c of confetti) {
    c.x = random(width);
    c.y = random(-height, height);
  }
}

function draw() {
  // 
  background(4, 6, 25, 200);

  // 
  push();
  for (let i = 0; i < 8; i++) {
    fill(0, 0, 0, map(i, 0, 7, 6, 24));
    ellipse(width / 2, height / 2, width - i * 60, height - i * 18);
  }
  pop();

  // 
  push();
  noStroke();
  const floorH = min(80, height * 0.28);
  for (let i = 0; i < 10; i++) {
    fill(6, 140 + i * 8, 255, 12 + i * 6);
    rect(0, height - floorH + i * 3, width, floorH / 2, 6);
  }
  pop();

  // 
  for (let c of confetti) {
    c.update();
    c.show();
  }

  // 
  push();
  textFont('Poppins');
  textAlign(RIGHT, TOP);
  textSize(max(16, width * 0.04));
  fill(110, 220, 255, 200);
  drawingContext.shadowColor = 'rgba(50,200,255,0.45)';
  drawingContext.shadowBlur = 18;
  text('21', width - 12, 10);
  pop();
}

/* -------- Confetti class -------- */
class Confetti {
  constructor(x, y, size, speed) {
    this.x = x;
    this.y = y;
    this.size = size;
    this.speed = speed;
    this.ang = random(TWO_PI);
    this.amp = random(6, 20);
    // hue-like color range around electric blue
    this.base = color(20 + random(0, 40), 150 + random(20, 80), 255, random(140, 255));
    this.inner = color(120, 230, 255, 200);
    this.spin = random(-0.06, 0.06);
  }

  update() {
    
    this.ang += this.spin;
    this.x += cos(this.ang) * 0.6;
    this.y += this.speed;

    this.wob = map(sin(this.ang * 3), -1, 1, 0.6, 1.4);

   
    if (this.y - this.size > height) {
      this.y = random(-50, -10);
      this.x = random(width);
      this.speed = random(0.6, 2.2);
    }
  }

  show() {
    push();
    translate(this.x, this.y);

    
    drawingContext.shadowColor = 'rgba(0,180,255,0.35)';
    drawingContext.shadowBlur = 18;

    noStroke();
    fill(this.base);
    ellipse(0, 0, this.size * this.wob, this.size * 0.9);

   
    drawingContext.shadowBlur = 0;
    fill(this.inner);
    ellipse(0, 0, this.size * 0.45, this.size * 0.45);
    pop();
  }
}
