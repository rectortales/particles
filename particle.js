class particle{
    constructor(posX, posY,d){
    this.x = posX;
    this.y = posY;
    this.d = diam;
    this.r = random(200,255);
    this.g = random(0,200);
    this.b = 0; 

    this.nPos1 = random (-1000,1000);
    this.nPos2 = random (-1000,1000);
}

display(){
    noStroke();
    fill(this.r, this.g, this.b);
    circle(this.x,this.y, this.d);
}
    update(){
    
    let nSpeed = 0.005;
    let xNoise =(this.nPos1 += nSpeed);
    let yNoise =(this.nPos2 += nSpeed);
    
    let xMove = map(xNoise,0,1,0,width);
    let yMove = map(xNoise,0,1,0,height);
    this.x = xMove;
    this.y = yMove;
    }
}