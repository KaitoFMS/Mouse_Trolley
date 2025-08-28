class Pendulum {
    constructor (origin_) {
      this.location =createVector(width,0);
      this.r=600;
      this.angle=-PI*2/5;
      this.R=30;
      this.aVelocity=0.0;
      this.aAcceleration=0.0;
      this.dx=200;
      this.dy=25;
      this.isFlipped=false;   //falseで右向き。trueで左向き
    }
  
  
     update() {
      let gravity=0.3;
      this.aAcceleration=(-1*gravity/this.r)*sin(this.angle);
  
      this.aVelocity+=this.aAcceleration;
      this.angle+=this.aVelocity;
      if (this.angle>PI*2/5||this.angle<-PI*2/5)
       this.isFlipped=!this.isFlipped;
    }
  
     display() {
      this.location.set(this.r*sin(this.angle), this.r*cos(this.angle), 0);
      this.location.add(this.origin);
      strokeWeight(1);
      push();
      translate(this.location.x, this.location.y);
      if (this.isFlipped )     //左向き
        rotate(-this.angle+PI);
      else if (!this.isFlipped) //右向き
        rotate(-this.angle);
      stroke(0);
      strokeWeight(1);
      fill(223, 113, 99);
      rect(0, 0, 60, this.dy);
      rect(-4, +4, 4, this.dy-8);
      rect(-10, 0, 6, this.dy);
      arc(60, +12.5, 60, this.dy-4, -HALF_PI, HALF_PI);
      line(60, 0, 60, this.dy);
      pop();
    }
     JudgeAtariHuman(_x, _y, _dx, _dy) {
      if (!this.isFlipped) {
        //右向き
        if (((this.location.x<=_x+_dx&& this.location.x>=_x)||(this.location.x+60<=_x+_dx &&this.location.x+60>=_x)) && this.location.y+12.5<=_y+_dy && this.location.y+12.5>=_y)
          return true;
        return false;
      } else if (this.isFlipped) {
        if (((this.location.x<=_x+_dx&& this.location.x>=_x)||(this.location.x-60<=_x+_dx &&this.location.x-60>=_x)) && this.location.y+12.5<=_y+_dy && this.location.y+12.5>=_y)
          return true;
        return false;
      }
      return false;
    }
  }