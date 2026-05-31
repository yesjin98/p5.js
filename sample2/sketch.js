function setup() {
  createCanvas(600, 400);
}

function draw() {
  background(235, 235, 235);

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
  stroke(215, 180, 70);
  strokeWeight(3);
  arc(226, 192, 14, 14, 0, PI + HALF_PI);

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

  fill(255);
  stroke(95, 75, 70);
  strokeWeight(2);
  ellipse(268, 175, 32, 20);
  ellipse(332, 177, 30, 20);

  noStroke();
  fill(60, 40, 35);
  ellipse(270, 176, 11, 11);
  ellipse(334, 178, 11, 11);
  fill(255);
  ellipse(273, 173, 3, 3);
  ellipse(337, 175, 3, 3);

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
  fill(220, 160, 160, 80);
  ellipse(250, 215, 24, 12);
  ellipse(350, 215, 24, 12);

  noStroke();
  fill(120, 98, 88);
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
}

