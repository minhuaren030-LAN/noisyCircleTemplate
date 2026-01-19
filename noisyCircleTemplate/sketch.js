
let vertNum = 30;
let radius = 100;

function setup() {
  createCanvas(400, 400);

}

function draw() {
  background(0,15);


  // angle between each point that makes up our circle
  let angleStep = 360.0/vertNum;

  push();
  
  translate(width/2,height/2);
  
  stroke(255);
  noFill();
  beginShape();
  for (let vn = 0; vn <= vertNum; vn++) {
    
    //get points along a circle
    let radian = radians(angleStep*vn);//working with radians
    let vX = cos(radian) * radius;
    let vY = sin(radian) * radius;

    //ADD IN NOISE HERE

    //vertex in shape
    vertex(vX,vY);

   
  }
  endShape();
  
  pop();


}

