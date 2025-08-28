class PistolBase {
    //右から左に流れるピストル
    constructor() {
      this.x=12;
      this.y=random(200, height-170);
      this.vx=1.0;
      this.vy=10.0;
      this.dx=200;
      this.dy=25;
    }
     display() {
      stroke(0);
      strokeWeight(1);
      fill(230, 180, 34);
      rect(this.x, this.y, 60, this.dy);
      rect(this.x-4, this.y+4, 4, this.dy-8);
      rect(this.x-10, this.y, 6, this.dy);
      arc(this.x+60, this.y+12.5, 60, this.dy-4, -HALF_PI, HALF_PI);
      line(this.x+60, this.y, this.x+60, this.y + this.dy);
    }
     move() {
    }
  
     JudgeAtariHuman(_x, _y, _dx, _dy) {
      if (((this.x<=_x+_dx&& this.x>=_x)||(this.x+60<=_x+_dx &&this.x+60>=_x)) && this.y+12.5<=_y+_dy && this.y+12.5>=_y) {
        return true;
      }
      return false;
    }
  }





  
  class StraightPistolClass extends PistolBase {
    constructor(){
      super();
    }
     move1() {
      this.x+=this.vx;
      this.vx+=0.4;
      if (this.x-this.dx/2>width)
        Spistol[0]=new StraightPistolClass();
    }
     move2() {
      this.x+=this.vx;
      this.vx+=0.4;
      if (this.x-this.dx/2>width)
        Spistol[1]=new StraightPistolClass();
    }
  }
  
  class DropPistolClass extends PistolBase {
    //上から下に降ってくるピストル
    constructor(){
      super();
      this.x=random(150, 1100);
      this.y=12;
    }
     move1() {
      this.y+=this.vy;
      if (this.y+this.dx/2>height-floorheight)
        Dpistol[0]=new DropPistolClass();
    }
  
     move2() {
      this.y+=this.vy;
      if (this.y+this.dx/2>height-floorheight)
        Dpistol[1]=new DropPistolClass();
    }
     display() {
      if (this.y+this.dx/2<=height-floorheight) {
        stroke(0);
        strokeWeight(1);
        fill(230, 180, 34);
        rect(this.x, this.y, this.dy, 60);
        rect(this.x+4, this.y-4, this.dy-8, 4);
        rect(this.x, this.y-10, this.dy, 6);
        arc(this.x+12.5, this.y+60, this.dy-4, 60, 0, PI);
        line(this.x, this.y+60, this.x+this.dy, this.y+60);
      }
    }
  
     JudgeAtariHuman(_x, _y, _dx, _dy) {
      if ((this.x+12.5<=_x+_dx&& this.x+12.5>=_x) && this.y+60<=_y+_dy && this.y+60>=_y) {
        return true;
      }
      return false;
    }
  }
  
  class ReflectPistolClass extends PistolBase {
    //跳ね返って暴れまわるピストル
    constructor() {
      super();
      this.vx=14.0;
      this.vy=10.0;
      this.angle = atan2(this.vy, this.vx);  // 初期の角度を計算
    }
  
     move() {
      this.x -= this.vx;
      this.y -= this.vy;
      this.angle = atan2(this.vy, this.vx);  // 進行方向の角度を更新
  
      // 壁に当たったら反射する処理
      if (this.x < 0) {
        this.x = 0;
        this.vx = -this.vx;
      }
      if (this.x > width) {
        this.x = width;
        this.vx = -this.vx;
      }
      if (this.y < 0) {
        this.y = 0;
        this.vy = -this.vy;
      }
      if (this.y > height-floorheight) {
        this.y = height-floorheight;
        this.vy = -this.vy;
      }
    }
  
     display() {
  
      strokeWeight(2);
      fill(0);
      push();
      translate(this.x, this.y);
      rotate(this.angle+PI);
      stroke(0);
      strokeWeight(1);
      fill(230, 180, 34);
      rect(0, 0, 60, this.dy);
      rect(-4, 4, 4, this.dy-8);
      rect(-10, 0, 6, this.dy);
      arc(60, 12.5, 60, this.dy-4, -HALF_PI, HALF_PI);
      line(60, 0, 60, this.dy);
      pop();
    }
  }
  
  class VibrationClass extends PistolBase {
  
    constructor() {
      super();
      this.r = 28;
      this.x = 12;
      this.y = height - 160 - floorheight;
      this.A = 580 ;
      this.period = 250;
      this.t = 0;
      this.theta = 0;
      this.omega = TWO_PI / this.period;  // 角周波数
      this.reflect=false;    //falseで右向き。trueで左向き
    }
  
     move() {
      // 単振動の位置更新
      this.x = this.A * cos(this.omega * this.t+PI) + 650;
      this.t++;
      if (this.t%(this.period/2)==0) {
        this.reflect=!this.reflect;
      }
    }
  
     display() {
      strokeWeight(1);
      push();
      translate(this.x, this.y);
      if (this.reflect)
        rotate(PI);
      // 笑顔を描画
      // 目の弧を描画
      stroke(0);
      strokeWeight(1);
      fill(188, 226, 232);
      rect(0, 0, 60, this.dy);
      rect(-4, +4, 4, this.dy-8);
      rect(-10, 0, 6, this.dy);
      arc(+60, +12.5, 60, this.dy-4, -HALF_PI, HALF_PI);
      line(+60, 0, +60, +this.dy);
      pop();
    }
     JudgeAtariHuman(_x, _y, _dx, _dy) {
      if (this.reflect) {
        //左向き
        if (((this.x<=_x+_dx&& this.x>=_x)||(this.x-60<=_x+_dx &&this.x-60>=_x)) && this.y+12.5<=_y+_dy && this.y+12.5>=_y)
          return true;
        return false;
      } else if (!this.reflect) {
        //右向きthis.
        if (((this.x<=_x+_dx&& this.x>=_x)||(this.x+60<=_x+_dx &&this.x+60>=_x)) && this.y+12.5<=_y+_dy && this.y+12.5>=_y)
          return true;
        return false;
      }
      return false;
    }
  }