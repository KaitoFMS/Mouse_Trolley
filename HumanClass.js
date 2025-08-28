let flag=false;
//人が2回目のジャンプをしているときにトロッコがジャンプしないようにする。
//trueで飛べないようにする。falseで飛べるようにする。
class HumanClass {
  constructor()
  {
    this.x=650;
    this.y=560;
    this.vx=30;
    this.vy1=60;
    this.vy2=65;
    this.dx=70;
    this.dy=120;
    this.g=9.8;
    this.t = [];
    this.t.push(0.0);
    this.t.push(0.0);
    this.jump = [];
    this.jump.push(false);
    this.jump.push(false);
    this.rightclickcount=0;
    this.r=25;
    this.damage=false;   //falseで無傷　trueでダメージ
    this.itemget=false;
    this.dt=0;
    this.it=0;
  }


  display() {
    fill(255);
    strokeWeight(1);
    stroke(0);
    fill(245, 178, 178);
    rect(this.x-15, this.y+20, 30, 45);
    rect(this.x-15, this.y+65, 13, 30);
    rect(this.x+2, this.y+65, 13, 30);
    quad(this.x-15, this.y+30, this.x-this.dx/2, this.y+61.21, this.x-29.094, this.y+65, this.x-15, this.y+43);
    quad(this.x+15, this.y+30, this.x+this.dx/2, this.y+59, this.x+27, this.y+65, this.x+15, this.y+43);
    fill(255);
    if (!this.damage) {
      circle(this.x, this.y, this.r*2);
      arc(this.x-10, this.y-5, 15, 15, PI, TWO_PI);  //左目
      arc(this.x+10, this.y-5, 15, 15, PI, TWO_PI);  //右目
      if (this.itemget) {
        triangle(this.x-10, this.y+5, this.x+10, this.y+5, this.x, this.y+15);
        this.it++;
        if (this.it>=25) {
          this.itemget=false;
          this.it=0;
        }
      } else if (!this.itemget)
        arc(this.x, this.y+5, 20, 20, radians(20), radians(160));
    } else if (this.damage) {
      circle(this.x, this.y, this.r*2);
      line(this.x-5, this.y-7, this.x-15, this.y-12);
      line(this.x-5, this.y-7, this.x-15, this.y-2);
      line(this.x+5, this.y-7, this.x+15, this.y-12);
      line(this.x+5, this.y-7, this.x+15, this.y-2);
      ellipse(this.x, this.y+10, 16, 12);
      push();
      translate(this.x-15, this.y);
      rotate(radians(35));
      arc(2, 0, 4, 14, radians(10), radians(180));
      arc(7, 7, 4, 14, radians(10), radians(180));
      pop();
      push();
      translate(this.x+15, this.y);
      rotate(radians(-35));
      arc(-2, 0, 4, 14, radians(0), radians(170));
      arc(-5, 7, 4, 14, radians(0), radians(170));
      pop();
      fill(228, 62, 80);
      human.flower(20, 30, 15);
      this.dt++;
      if (this.dt>=20) {
        this.dt=0;
        this.damage=false;
      }
    }
  }

  Wheelmove() {
    this.x+=-e[1]*this.vx;
    e[1]=0;
  }

  Jump() {
    //mouseClickedの中に入れる関数
    if (!this.jump[0]&& !this.jump[1]) {
      this.jump[0]=true;
    } else if (this.jump[0]&&!this.jump[1]) {
      se1.play();
      this.jump[1]=true;
      this.savey=this.y;
    }
  }


  Clickmove() {
    if (this.jump[0]&&!this.jump[1] ) {
      this.y=-this.vy1*this.t[0]+this.g*this.t[0]*this.t[0]/2+560;
      this.t[0]+=1.0;
    }
    if (this.jump[0]&&this.jump[1])
    {
      this.y=-this.vy2*this.t[1]+this.g*this.t[1]*this.t[1]/2+this.savey;
      this.t[1]+=1.0;
    }
    if (this.jump[1])
      flag=true;
    if (this.y>560) {
      this.y=560;
      if (this.jump[0]) {
        this.t[0]=0;
        this.jump[0]=false;
      }
      if (this.jump[1]) {
        this.t[1]=0;
        this.jump[1]=false;
        flag=false;
      }
    }
  }
  savey() {
    this.savey=this.y;
  }



  move() {
    //端より先に行かないようにする。
    if (this.x<90+10) this.x=100;
    else if (this.x>width-90-10) this.x=width-100;
  }

  atariapple() {
    if (apple.AtariHuman(this.x, this.y) ) {
      score+=2;
      apple=new AppleClass();
      this.itemget=true;
      itemgetse.play();
    }
  }

  atariorange() {
    if (orange.AtariHuman(this.x, this.y) ) {
      score++;
      orange=new OrangeClass();
      this.itemget=true;
      itemgetse.play();
    }
  }

  atariorange2() {
    if (orange2.AtariHuman(this.x, this.y) ) {
      score++;
      orange2=new OrangeClass();
      this.itemget=true;
      itemgetse.play();
    }
  }

  atarimelon() {
    if (melon.AtariHuman(this.x, this.y) ) {
      score+=3;
      melon=new MelonClass();
      this.itemget=true;
      itemgetsemelon.play();
    }
  }
  atariapple2() {
    if (apple2.AtariHuman(this.x, this.y) ) {
      score+=3;
      apple2=new AppleClass();
      this.itemget=true;
      itemgetse.play();
    }
  }

  ataripistol() {
    for (let i=0; i<2; i++) {
      if (Spistol[i].JudgeAtariHuman(this.x-this.dx/2, this.y-25, this.dx, this.dy)) {
        score--;
        Spistol[i]=new StraightPistolClass();
        this.damage=true;
        damaged.play();
      }
    }
  }

  ataripistol1() {
    for (let i=0; i<2; i++) {
      if (Dpistol[i].JudgeAtariHuman(this.x-this.dx/2, this.y-this.r, this.dx, this.dy)) {
        score--;
        Dpistol[i]=new DropPistolClass();
        this.damage=true;
        damaged.play();
      }
    }
  }

  ataripistol2() {
    if (pistol2.JudgeAtariHuman(this.x-this.dx/2, this.y-25, this.dx, this.dy)) {
      score--;
      pistol2=new ReflectPistolClass();
      this.damage=true;
      damaged.play();
    }
  }
  ataripistol3() {
    if (pistol3.JudgeAtariHuman(this.x-this.dx/2, this.y-25, this.dx, this.dy)) {
      score--;
      pistol3=new ReflectPistolClass();
      this.damage=true;
      damaged.play();
    }
  }
  ataripendulumpistol() {
    if (p.JudgeAtariHuman(this.x-this.dx/2, this.y-25, this.dx, this.dy)) {
      score--;
      p=new Pendulum(createVector(width, 0));
      this.damage=true;
      damaged.play();
    }
  }
  atariVpistol() {
    if (Vpistol.JudgeAtariHuman(this.x-this.dx/2, this.y-25, this.dx, this.dy)) {
      score--;
      Vpistol=new VibrationClass();
      this.damage=true;
      damaged.play();
    }
  }
  flower(r1, r2, n) {
    let angle=TWO_PI/n;
    beginShape();
    for (let a=0; a<=TWO_PI+angle; a+=angle) {
      let sx=this.x+cos(a)*r1;
      let sy=(this.y+50)+sin(a)*r1;
      curveVertex(sx, sy);
      sx=this.x+cos(a+angle/2.0)*r2;
      sy=(this.y+50)+sin(a+angle/2.0)*r2;
      curveVertex(sx, sy);
    }
    endShape(CLOSE);
  }
}
