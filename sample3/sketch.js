let faceX = 300;
let faceY = 170;

let earringColor;
let blushColor;
let clothColor;


let defaultEarring;
let defaultBlush;
let defaultCloth;

function setup() {
  createCanvas(600, 400);


  defaultEarring = color(215, 180, 70);
  defaultBlush = color(220, 160, 160, 80);
  defaultCloth = color(120, 98, 88);


  earringColor = defaultEarring;
  blushColor = defaultBlush;
  clothColor = defaultCloth;
}

function draw() {
  background(235, 235, 235);


  faceX = lerp(faceX, mouseX, 0.08);
  faceY = lerp(faceY, mouseY, 0.08);

  let dx = faceX - 300;
  let dy = faceY - 170;


  let blink = frameCount % 120;
  let eyeH = 20;
  if (blink < 4) eyeH = 14;
  else if (blink < 8) eyeH = 7;
  else if (blink < 12) eyeH = 3;
  else if (blink < 16) eyeH = 7;
  else if (blink < 20) eyeH = 14;

  push();
  translate(dx, dy);

  noStroke();
  fill(52, 33, 30);
  ellipse(300, 165, 220, 240);
  ellipse(235, 240, 95, 210);
  ellipse(365, 240, 100, 220);

  fill(240, 217, 198);
  rect(278, 240, 44, 55, 10);

  ellipse(300, 170, 145, 190);

  ellipse(228, 182, 18, 28);
  ellipse(372, 182, 18, 28);


  noFill();
  stroke(earringColor);
  strokeWeight(3);
  arc(226, 192, 14, 14, 0, PI + HALF_PI);
  arc(374, 192, 14, 14, HALF_PI, TWO_PI);

  noStroke();
  fill(45, 28, 26);
  arc(300, 115, 170, 95, PI, TWO_PI);

  ellipse(255, 135, 60, 70);
  ellipse(345, 135, 60, 70);

  noFill();
  stroke(90, 68, 60);
  strokeWeight(3);
  arc(268, 150, 32, 10, PI, TWO_PI);
  arc(332, 152, 30, 10, PI, TWO_PI);


  stroke(95, 75, 70);
  strokeWeight(2);
  fill(255);
  ellipse(268, 175, 32, eyeH);
  ellipse(332, 177, 30, eyeH);

  if (eyeH > 6) {
    noStroke();
    fill(60, 40, 35);
    ellipse(270, 176, 11, 11);
    ellipse(334, 178, 11, 11);

    fill(255);
    ellipse(273, 173, 3, 3);
    ellipse(337, 175, 3, 3);
  } else {
    noFill();
    stroke(95, 75, 70);
    strokeWeight(2);
    line(252, 175, 284, 175);
    line(317, 177, 347, 177);
  }

  stroke(180, 150, 135);
  strokeWeight(1.5);
  line(300, 185, 297, 212);
  arc(300, 217, 14, 8, 0, PI);

  noStroke();
  fill(214, 150, 145);
  arc(300, 238, 34, 14, 0, PI);

  stroke(170, 110, 110);
  strokeWeight(1);
  noFill();
  arc(300, 238, 32, 8, 0.1, PI - 0.1);


  noStroke();
  fill(blushColor);
  ellipse(250, 215, 24, 12);
  ellipse(350, 215, 24, 12);

  
  noStroke();
  fill(clothColor);
  beginShape();
  vertex(180, 285);
  vertex(245, 275);
  vertex(285, 315);
  vertex(300, 400);
  vertex(110, 400);
  endShape(CLOSE);

  beginShape();
  vertex(355, 315);
  vertex(392, 275);
  vertex(455, 285);
  vertex(490, 400);
  vertex(300, 400);
  endShape(CLOSE);

  fill(140, 115, 102);
  triangle(240, 280, 292, 288, 250, 335);
  triangle(308, 288, 360, 280, 348, 335);

  fill(245);
  triangle(275, 305, 325, 305, 300, 395);

  pop();
}

function keyPressed() {

  if (key === 'g' || key === 'G') {
    earringColor = color(0, 180, 80);
  }

  if (key === 'r' || key === 'R') {
    blushColor = color(255, 80, 80, 120);
  }

  if (key === 'o' || key === 'O') {
    clothColor = color(255, 140, 0);
  }

  if (key === 'c' || key === 'C') {
    earringColor = defaultEarring;
    blushColor = defaultBlush;
    clothColor = defaultCloth;
  }
  if (key === 's' || key === 'S') {
    saveGif('mySketch', 10);
  }
}