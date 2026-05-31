function setup() {
  createCanvas(600, 400);
}

function draw() {
  background('#000033');

  let t = frameCount * 0.03;
  let shipX = 600 - (frameCount % 900);

  colorMode(RGB);

  let c1 = color('#FFFFCC');
  let c2 = color('#FF0000');
  let amt = (sin(frameCount * 0.05) + 1) / 2;
  let centerColor = lerpColor(c1, c2, amt);

  let centerSize = 50 + sin(frameCount * 0.08) * 10;

  push();
  translate(300, 200);
  rotate(t);

  strokeWeight(1);
  stroke(255);
  noFill();
  ellipse(0, 0, 400, 50);
  ellipse(0, 0, 50, 300);

  stroke(0);
  fill(centerColor);
  ellipse(0, 0, centerSize, centerSize);

  line(100, 0, -100, 0);

  fill(255);
  stroke('#00FFFF');
  strokeWeight(20);
  point(0, 150);
  point(0, -150);

  strokeWeight(10);
  point(200, 0);
  point(-200, 0);

  pop();

  stroke('#80FFFF');
  noFill();
  strokeWeight(1);
  quad(300, 150, 350, 200, 300, 250, 250, 200);

  stroke('#FFFFE5');
  fill('#FFFFE5');
  ellipse(500, 100, 100, 100);

  stroke('#FFFF99');
  fill('#FFFF99');
  ellipse(500, 100, 80, 80);

  stroke('#FFCC99');
  fill('#FFCC99');
  ellipse(500, 100, 60, 60);

  stroke('#FFC080');
  fill('#FFC080');
  ellipse(500, 100, 40, 40);

  stroke('#FF4040');
  fill('#FF4040');
  ellipse(500, 100, 20, 20);

  push();
  translate(500, 100);
  rotate(t);
  stroke(200);
  strokeWeight(2);
  line(100, -100, -100, 100);
  pop();

  push();
  translate(500, 100);
  rotate(-t);
  stroke(200);
  strokeWeight(2);
  line(-100, 0, 100, 0);
  pop();

  let arcColor1 = color('#80FFC0');
  let arcColor2 = color('#FF9999');
  let arcAmt = (sin(frameCount * 0.05) + 1) / 2;
  let leftArcColor1 = lerpColor(arcColor1, arcColor2, arcAmt);
  let leftArcColor2 = lerpColor(arcColor2, arcColor1, arcAmt);

  push();
  translate(50, 80);
  rotate(t);
  stroke(leftArcColor1);
  fill(leftArcColor1);
  strokeWeight(1);
  arc(0, 0, 100, 100, radians(0), radians(270));
  pop();

  push();
  translate(80, 120);
  rotate(-t);
  stroke(leftArcColor2);
  fill(leftArcColor2);
  strokeWeight(1);
  arc(0, 0, 80, 80, radians(270), radians(180));
  pop();

  fill(0);
  stroke(0);
  strokeWeight(1);
  rectMode(CENTER);
  rect(200, 300, 100, 100);

  fill(255);
  stroke(0);
  quad(200, 250, 250, 300, 200, 350, 150, 300);

  push();
  translate(shipX, 0);

  fill(255, 0, 0);
  stroke(0);
  triangle(350, 300, 400, 350, 400, 250);

  fill('#FF8000');
  stroke('#FF8000');
  ellipse(550, 300, 80, 40);

  stroke(0);
  fill('#3399FF');
  rect(480, 300, 70, 55, 20);

  fill(0, 0, 255);
  rect(450, 300, 100, 55, 20);

  pop();
}

function keyPressed() {
  if (key === 's' || key === 'S') {
    saveGif('과제4_움직이는추상화', 20);
  }
}