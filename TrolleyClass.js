class TrolleyClass {
    constructor() {
      this.vx=30;
      this.vy=60;
      this.y=60;
      this.dy=86;
      this.r=17;
      this.d=48;
      this.g=9.8;
      this.t=0;
      this.dx=180;
      this.x=650-this.dx/2;
      this.y=800-80-this.dy-this.r;
      this.rightclickcount=0;
      this.angle=atan2(this.dy, -8)-HALF_PI;
      this.theta = 0.0;
      this.jump;
    }
  
     display() {
      noStroke();
      smooth();
      push();
      push();
      fill(222, 184, 135);
      noStroke();
      quad(this.x, this.y, this.x+this.dx, this.y, this.x+this.dx-8, this.y+this.dy, this.x+8, this.y+this.dy);          //トロッコのボディ
      fill(77);
      quad(this.x+this.dx-8, this.y+this.dy, this.x+this.dx-(this.dy-10)*tan(this.angle), this.y+this.dy-10, this.x+(this.dy-10)*tan(this.angle), this.y+this.dy-10, this.x+8, this.y+this.dy );     //トロッコの下部の灰色
      for (let i=0; i<3; i++) {
        //横線
        strokeWeight(2);
        stroke(177, 139, 85);
        line(this.x+(i+1)*((this.dy-10)/4)*tan(this.angle)+2, this.y+((this.dy-10)/4)*(i+1), this.x+this.dx-(i+1)*((this.dy-10)/4)*tan(this.angle)-2, this.y+(i+1)*((this.dy-10)/4));
      }
      noStroke();
      fill(150);
      quad(this.x+this.d-14, this.y, this.x+this.d+2, this.y, this.x+this.d+8, this.y+this.dy, this.x+this.d-8, this.y+this.dy);                      //縦の灰色の線。左側
      quad(this.x+this.dx-this.d+14, this.y, this.x+this.dx-this.d-2, this.y, this.x+this.dx-this.d-8, this.y+this.dy, this.x+this.dx-this.d+8, this.y+this.dy);         //縦の灰色の線。右側
      fill(192);
      strokeWeight(2);
      translate(this.x+this.d, this.y+this.dy);
      rotate(radians(this.theta));
      noStroke();
      stroke(192);
      strokeWeight(4);
      noFill();
      circle(0, 0, this.r*2);        //右のタイヤ
      stroke(192);
      strokeWeight(4);
      for (let i=1; i<4; i+=2)
        line((this.r-3)*sin(radians(45*i)), -(this.r-3)*cos(radians(45*i)), -(this.r-3)*sin(radians(45*i)), (this.r-3)*cos(radians(45*i)));
      fill(192);
      noStroke();
      circle(0, 0, (this.r-11)*2);
      pop();
      translate(this.x+this.dx-this.d, this.y+this.dy);
      rotate(radians(this.theta));
      stroke(192);
      strokeWeight(4);
      noFill();
      circle(0, 0, this.r*2);        //右のタイヤ
      stroke(192);
      strokeWeight(4);
      for (let i=1; i<4; i+=2)
        line((this.r-3)*sin(radians(45*i)), -(this.r-3)*cos(radians(45*i)), -(this.r-3)*sin(radians(45*i)), (this.r-3)*cos(radians(45*i)));
      fill(192);
      noStroke();
      circle(0, 0, (this.r-11)*2);
      pop();
    }
  
  
     Wheelmove() {
      this.x+=-e[0]*this.vx;
      this.theta+=-e[0]*15.0;
      e[0]=0;
    }
  
     Jump() {
      if (!this.jump&&!flag)
        se1.play();
      if (!flag)
        this.jump=true;
    }
  
     Clickmove() {
      if (this.jump) {
        this.y=-this.vy*this.t+this.g*this.t*this.t/2+800-floorheight-this.r-this.dy;
        this.t+=1.0;
      }
      if (this.y>800-floorheight-this.r-this.dy) {
        this.y=800-floorheight-this.r-this.dy;
        this.t=0;
        this.jump=false;
      }
    }
     move() {
      //端より先には行かないようにする
      if (this.x<10)   this.x=10;
      else if (this.x+this.dx>width-10)  this.x=width-this.dx-10;
    }
  
     atariapple() {
      if (apple.AtariTrolley(this.x, this.y)) {
        score+=2;
        apple=new AppleClass();
        itemgetse.play();
      }
    }
  
     atariorange() {
      if (orange.AtariTrolley(this.x, this.y)) {
        score++;
        orange=new OrangeClass();
        itemgetse.play();
      }
    }
  
     atariorange2() {
      if (orange2.AtariTrolley(this.x, this.y)) {
        score++;
        orange2=new OrangeClass();
        itemgetse.play();
      }
    }
  
     atarimelon() {
      if (melon.AtariTrolley(this.x, this.y) ) {
        score+=3;
        melon=new MelonClass();
        itemgetsemelon.play();
      }
    }
  
     atariapple2() {
      if (apple2.AtariTrolley(this.x, this.y) ) {
        score+=3;
        apple2=new AppleClass();
        itemgetse.play();
      }
    }
     
  }