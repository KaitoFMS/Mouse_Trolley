class AppleClass {
  constructor () {
    this.g=9.8;
    this.y=30;
    this.r=25;
    this.t=0;
    this.x=random(75, width-this.r-10);
  }
   move0() {
    if (this.y+this.r>height-80)
      apple=new AppleClass();
    this.y=this.g*this.t*this.t/2+30;
    this.t+=0.10;
  }

   move1() {
    if (this.y+this.r>height-80)
      apple2=new AppleClass();
    this.y=this.g*this.t*this.t/2+30;
    this.t+=0.10;
  }

   display() {
    if (this.y+this.r<=height-80) {
      noStroke();
      fill(217, 51, 63);
      circle(this.x, this.y, this.r*2);
      fill(104, 210, 0);
      ellipse(this.x+15, this.y-this.r-10, 26, 10);
      fill(150, 53, 49);
      quad(this.x-2, this.y-this.r+10, this.x+2, this.y-this.r+10, this.x+4, this.y-this.r-15, this.x-4, this.y-this.r-15);
      noFill();
      stroke(0);
      arc(this.x, this.y-this.r+6, 10, 10, radians(10), radians(170));
    }
  }

   AtariTrolley(_x, _y) {
    //トロッコとリンゴの当たり判定
    if (this.x>=_x&&this.x<=_x+trolley.dx &&this.y+this.r>=_y)
      return true;
    else return false;
  }
   AtariHuman(_x, _y) {
    if (dist(this.x, this.y, _x, _y)<=this.r+25||(this.x>=_x-15 && this.x<=_x+15 && this.y>=_y+20 && this.y<=_y+90) )return true;
    return false;
  }
}

class OrangeClass {
  constructor() {
    this.g=9.8;
    this.y=30;
    this.t=0;
    this.rx=50;
    this.ry=40;
    this.x=random(75, width-this.rx-10);
  }
   move0() {
    if (this.y+this.ry>height-80)
      orange=new OrangeClass();
    this.y=this.g*this.t*this.t/2+30;
    this.t+=0.08;
  }
   move1() {
    if (this.y+this.ry>height-80)
      orange2=new OrangeClass();
    this.y=this.g*this.t*this.t/2+30;
    this.t+=0.08;
  }

   display() {
    if (this.y+this.ry<=height-80) {
      noStroke();
      fill(238, 120, 93);
      ellipse(this.x, this.y, this.rx, this.ry);
      fill(104, 210, 0);
      ellipse(this.x, this.y-this.ry/2+6, 14, 8);
      fill(180, 83, 60  );
      for (let a=0; a<3; a++)
        for (let b=0; b<2; b++)
          circle(this.x-this.rx/2+(a+1)*12, this.y-this.ry/2+(b+1)*14+3, 3);
      for (let a=0; a<4; a++)
        for (let b=0; b<1; b++)
          circle(this.x-this.rx/2+(a+1)*11-3, this.y-this.ry/2+(b+1)*14+10, 3);
    }
  }
   AtariTrolley(_x, _y) {
    //トロッコとリンゴの当たり判定
    if (this.x>=_x&&this.x<=_x+trolley.dx &&this.y+this.ry/2>=_y)
      return true;
    else return false;
  }
   AtariHuman(_x, _y) {
    if (dist(this.x, this.y, _x, _y)<=this.rx/2+25 || (this.x>=_x-15 && this.x<=_x+15 && this.y>=_y+20 && this.y<=_y+90) )return true;
    return false;
  }
}

class MelonClass {
  constructor () {
    this.g=9.8;
    this.y=30;
    this.r=30;
    this.t=0;
    this.x=random(75, width-this.r-15);
  }
   move() {
    if (this.y+this.r>height-80) {
      melon=new MelonClass();
    }
    this.y=this.g*this.t*this.t/2+30;
    this.t+=0.18;
  }

   display() {
    if (this.y+this.r<=height-80) {
      let ln=4;
      noStroke();
      fill(122, 206, 5);
      rect(this.x-5, this.y-this.r-14, 10, 14);
      rect(this.x-18, this.y-this.r-24, 36, 10);
      arc(this.x-18, this.y-this.r-19, 10, 10, HALF_PI, HALF_PI*3);
      arc(this.x+18, this.y-this.r-19, 10, 10, -HALF_PI, HALF_PI);
      circle(this.x, this.y, this.r*2);
      stroke(206, 230, 193);
      strokeWeight(2);
      for (let i=0; i<ln; i++)
        line(this.x+this.r*sin(radians(90*i/(ln-1))), this.y-this.r*cos(radians(90*i/(ln-1))), this.x-this.r*cos(radians(90*i/(ln-1))), this.y+this.r*sin(radians(90*i/(ln-1))));
      for (let i=0; i<5; i++)
        line(this.x-this.r*sin(radians(90*i/(ln-1))), this.y-this.r*cos(radians(90*i/(ln-1))), this.x+this.r*cos(radians(90*i/(ln-1))), this.y+this.r*sin(radians(90*i/(ln-1))));
    }
  }



  AtariTrolley(_x, _y) {
   //トロッコとリンゴの当たり判定
    if (this.x+this.r/3>=_x&& this.x-this.r/3<=_x+trolley.dx &&this.y+this.r>=_y)
      return true;
    return false;
  }
  AtariHuman(_x,  _y) {
    if (dist(this.x, this.y, _x, _y)<=this.r+25 || (this.x>=_x-15 && this.x<=_x+15 && this.y>=_y+20 && this.y<=_y+90)) return true;
    return false;
  }
}
