function setup() {
  createCanvas(600, 400);
}

function draw() {
  background('#000033');
  strokeWeight(1);
  stroke(255); 
  noFill(); 
  ellipse(300, 200, 400, 50);
  ellipse(300, 200, 50, 300);
 
  stroke(0); 
  fill('#FFFFCC');   
  ellipse(300, 200, 50, 50);
  line(400,200,200,200);
  
  stroke('#80FFFF'); 
  noFill();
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
  
  stroke(200);
  strokeWeight(2);
  line(600,0,400,200);
  line(400,100,600,100);
  
  stroke('#80FFC0');
  fill('#80FFC0');
  strokeWeight(1);
  arc(50, 80, 100, 100, radians(0), radians(270));
  
  stroke('#FF9999');
  fill('#FF9999');
  strokeWeight(1);
  arc(80, 120, 80, 80, radians(270), radians(180));
  
  stroke('#00FFFF');
  fill('#00FFFF');
  fill(255);
  strokeWeight(20);
  point(300, 350);
  
  fill(255);
  strokeWeight(20);
  point(300, 50); 
  
  fill(255);
  strokeWeight(10);
  point(500, 200); 
  
  fill(255);
  strokeWeight(10);
  point(100, 200); 
  
  fill(0);
  stroke(0);
  strokeWeight(1);
  rectMode(CENTER);
  rect(200, 300, 100, 100); 
  
  fill(255);
  stroke(0);
  quad(200, 250, 250, 300, 200, 350, 150, 300);

  fill(255, 0, 0);
  triangle(350,300,400,350,400,250);
 
  fill('#FF8000');
  stroke('#FF8000');
  ellipse(550, 300, 80, 40);
  stroke(0);
  fill('#3399FF');
  rect(480, 300, 70, 55, 20); 
  fill(0, 0, 255);
  rect(450, 300, 100, 55, 20); 
}