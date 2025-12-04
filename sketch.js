let particles = [];
function setup() {
  // Create a canvas that fills the entire browser window
  createCanvas(windowWidth, windowHeight);
 for (i = 0; i < 50; i++)

 {particles.push(new paticle(width/2,height/2,10));}
}

function draw() {
background(10,10,10,100);
for (i = 0; i < 50; i++ )
{
  particles[i].display();
  particles[i].update();
}
}
