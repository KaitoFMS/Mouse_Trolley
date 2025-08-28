let se1;
let se2;
let itemgetse;
let itemgetsemelon;
let damaged;
let gameclearbgm;
let scoredisplay;
let Pressstartbutton;
let godscore, goodscore, subtlescore, badscore;

let e=new Array(2);
let apple;
var orange;
var melon;
var apple2;
var orange2;

var p;
var poortown;
var startTime;
var thetastartTime=0;
let flagheight;
var font;
var gamestart=false;    //falseでまだゲームは始まっていない。trueでゲーム開始
var gamestartfont;
var gamestartflag=false;    //trueのとき、gamestarttimeが増えていく。

var scorese;

var starttrolley;
var startmelon;    //ゲーム開始画面のイラスト
var startpistol;


function preload(){
  se1= loadSound( "jump1.wav");
  se2= loadSound( "jump2.wav");
  itemgetse= loadSound( "itemget2.wav");
  itemgetsemelon= loadSound( "itemget1.wav");
  damaged= loadSound( "damaged.mp3");
  gameclearbgm= loadSound( "gameclear.wav");
  scoredisplay= loadSound( "scoredisplay.mp3");
  Pressstartbutton= loadSound( "let it go.wav");
  godscore= loadSound( "God score.mp3");
  goodscore= loadSound( "God score.mp3");
  subtlescore= loadSound( "Subtle score.mp3");
  badscore= loadSound( "Bad score.mp3");
  poortown　=　loadImage("town.png");
  font = "Meiryo";
  gameclear="Meiryo";
  gamestartfont="Meiryo";
}


function setup() {
  createCanvas(1300, 800);
  apple=new AppleClass();
  orange=new OrangeClass();
  melon=new MelonClass ();
  apple2=new AppleClass();
  orange2=new OrangeClass();
  scorese = new Array(4);


  p=new Pendulum(new createVector(width/2, 0));
  

  starttrolley=new TrolleyClass();
  starttrolley.y=280;
  starttrolley.x=450;
  startmelon=new MelonClass();
  startmelon.x=930;
  startmelon.y=330;
  startpistol=new PistolBase();
  startpistol.x=150;
  startpistol.y=315;
  
  treetheta=30;
  gamestarttime = 0;
  
  trolley=new TrolleyClass();
  human=new HumanClass();
  controltime=40;
  towncount=0;     
  theta=-90.0;
  score=0; 
  floorheight=80;
  translatex=0;
  
  masterx=-20;
  mastery=690-110;
  mastertime=0;
  gamecleartime=-80;
  
  Spistol = []
  Dpistol = []
  for (let i=0; i<2; i++) {
    Spistol.push(new StraightPistolClass());
    Dpistol.push(new  DropPistolClass());
  }
  
  Vpistol=new VibrationClass();
  pistol2=new ReflectPistolClass();
  pistol3=new ReflectPistolClass();
  
  
  a=0;
  b=0;
  
  
  
  
  for (let i=0; i<scorese.length; i++)
    scorese[i]=0;
 
  textFont(font, 50);
	background(255);
  push();
  scale(1.2);
  starttrolley.display();
  startmelon.display();
  startpistol.display();
  pop();
	   stroke(0);
    strokeWeight(3);
    rect(320, height-250, 660, 130);
    fill(0);
    textFont(gamestartfont, 50);
    textAlign(CENTER, CENTER)
    text("G A M E  S T A R T", width/2, height-190);
    textFont(gamestartfont, 85);
    text("M o u s e   T r o l l e y", width/2, 150);
    textFont(font, 35);
    text("Click!!", 100, height-190);
    line(180, height-190, 270, height-190);
    line(270, height-190, 240, height-210);
    line(270, height-190, 240, height-170);
}

function draw() {
  if (!gamestart) {
    frameRate(40);
    background(255);
    push();
    scale(1.2);
    starttrolley.display();
    startmelon.display();
    startpistol.display();
    pop();
    if (gamestartflag)
      gamestarttime++;
    if (gamestarttime==0)
      fill(255);
    else if (gamestarttime>0 && gamestarttime<=120)
      fill(255, 0, 0);
    stroke(0);
    strokeWeight(3);
    rect(320, height-250, 660, 130);
    fill(0);
    textFont(gamestartfont, 50);
    textAlign(CENTER, CENTER)
    text("G A M E  S T A R T", width/2, height-190);
    textFont(gamestartfont, 85);
    text("M o u s e   T r o l l e y", width/2, 150);
    textFont(font, 35);
    text("Click!!", 100, height-190);
    line(180, height-190, 270, height-190);
    line(270, height-190, 240, height-210);
    line(270, height-190, 240, height-170);
    if (gamestarttime>120) {
      gamestart=true;
      gamestarttime=121;
    }
  } else if (gamestart) {
    background(255);

    endTime=second()+minute()*60;
    background(255);
    push();
    if (endTime-startTime>=0 &&endTime-startTime<=40)
      translate(width/2, height);
    if (endTime-startTime>40 &&endTime-startTime<=60)
      translate(width/2+translatex, height);
    branch(270);
    pop();

    if (endTime-startTime<=40) {
      //前半戦
      frameRate(30);

      orange.move0();
      orange.display();
      trolley.atariorange();
      human.atariorange();


      if (endTime-startTime>=10 ) {
        apple.move0();
        apple.display();
        trolley.atariapple();
        human.atariapple();
      }

      if (endTime-startTime>=20 ) {
        melon.move();
        melon.display();
        trolley.atarimelon();
        human.atarimelon();
      }

      if (endTime-startTime>=30 ) {
        apple2.move1();
        apple2.display();
        trolley.atariapple2();
        human.atariapple2();

        orange2.move1();
        orange2.display();
        trolley.atariorange2();
        human.atariorange2();
      }
    }

    if (endTime-startTime>controltime) {
      //後半戦


      if (endTime-startTime>controltime+6) {
        if (towncount<4)
          backScroll();
        else if (towncount==4) {
          image(poortown, 0, 0, width, height);
          drawgoalflag(width-200, height-floorheight-flagheight);
        }
      }
      drawmaster();


      if (endTime-startTime>controltime+6) {
        //ピストルの回避ゲーム
        masterx-=10;
        if (!JudgeGameClear())
          Spistol[0].move1();
        Spistol[0].display();
        human.ataripistol();
      }
      if (endTime-startTime>=controltime+16) {
        if (!JudgeGameClear())
          Vpistol.move();
        Vpistol.display();
        human.atariVpistol();
      }

      if (endTime-startTime>=controltime+26) {
        if (!JudgeGameClear())
          p.update();
        p.display();
        human.ataripendulumpistol();


        if (!JudgeGameClear())
          Spistol[1].move2();
        Spistol[1].display();
        human.ataripistol();
      }
      if (endTime-startTime>=controltime+36) {
        if (!JudgeGameClear())
          Dpistol[0].move1();
        Dpistol[0].display();
        human.ataripistol1();

        if (!JudgeGameClear())
          Dpistol[1].move2();
        Dpistol[1].display();
        human.ataripistol1();

        if (!JudgeGameClear())
          pistol2.move();
        pistol2.display();
        human.ataripistol2();
      }
      if (endTime-startTime>=controltime+36) {
        if (!JudgeGameClear())
          pistol3.move();
        pistol3.display();
        human.ataripistol3();
      }
    }
    if (endTime-startTime>=0 && endTime-startTime<=controltime)
      drawclock(40);
    drawfloor();
    if (!JudgeGameClear()) {
      human.Clickmove();
      human.move();
      trolley.Clickmove();
      trolley.move();
    }
    human.display();
    trolley.display();

    if (!JudgeGameClear()) {
      fill(0);
      textFont(font, 38);
      textAlign(RIGHT, CENTER);
      text("Score= "+score, width-40, 50);
    }
    if (score<0)
      score=0;
    if (JudgeGameClear()) {
      if (a==0) {
        gameclearbgm.play();
        a=1;
      }
      gamecleartime++;
      if (gamecleartime>=60)
        drawgameclear();
      if (gamecleartime>=125) {
        background(216, 56, 97);
        if (gamecleartime>=165) {
          if (b==0) {
            scoredisplay.play();
            b=1;
          }
          fill(0);
          textFont(font, 55);
          textAlign(CENTER, CENTER);
          text("Score= "+score, width/2, 200);
          if (gamecleartime>=185) {
            if (score>=0 && score<20) {
              if (scorese[0]==0) {
                badscore.play();
                scorese[0]=1;
              }
              text("Bad Score・・・", width/2, 300);
              text("Hunger will not be satisfied.", width/2, 400);
              Badscoreface(120, 250, 25);
              Badscoreface(400, 250, 25);
            } else if (score>=20 &&score<40) {
              if (scorese[1]==0) {
                scorese[1]=1;
                subtlescore.play();
              }
              text("Subtle score・・・", width/2, 300);
              text("Still a little hungry.", width/2, 400);
              Subtlescoreface(120, 250, 25);
              Subtlescoreface(400, 250, 25);
            } else if (score>=40 && score<60) {
              if (scorese[2]==0) {
                scorese[2]=1;
                goodscore.play();
              }
              text("Good score！！", width/2, 300);
              text("It's an eight-pack!", width/2, 400);
              Goodscoreface(120, 250, 25);
              Goodscoreface(400, 250, 25);
            } else if (score>=60) {
              if (scorese[3]==0) {
                scorese[3]=1;
                godscore.play();
              }
              text("God score！！", width/2, 300);
              text("I'm crazy full.", width/2, 400);
              Godscoreface(120, 250, 25);
              Godscoreface(400, 250, 25);
            }
          }
        }
      }
    }
  }
}


function mouseWheel(event) {
  e[0] = event.delta / 80;
  e[1] = event.delta / 80;
  if (gamestart) {
    if (!JudgeGameClear()) {

      trolley.Wheelmove();
      human.Wheelmove();
    }
  }
}

function mousePressed() {
  if (mouseButton==LEFT) {
    if (gamestart) {
      trolley.Jump();
      human.Jump();
    } else if (!gamestart&&!gamestartflag) {
      if (mouseX>=320 && mouseX<=980 && mouseY>=550 && mouseY<=680) {
        Pressstartbutton.play();
        gamestartflag=true;
        startTime=second()+minute()*60+3;
        thetastartTime=second()+minute()*60+3;
      }
    }
  }
}

function drawfloor() {
  fill(188, 118, 60);
  noStroke();
  rect(0, height-floorheight, width, floorheight);
}

function drawclock(r) {
  thetaTime=second()+minute()*60;
  fill(255);
  stroke(0);
  strokeWeight(1);
  circle(40, 40, r*2);
  fill(255, 0, 0);
  arc(40, 40, 80, 80, radians(-90), radians(theta));
  theta=(thetaTime-thetastartTime)*9.0-90.0;
}

function backScroll() {
  //40秒たったら、強制横スクロール
  push();
  translatex-=5;
  translate(translatex, 270);
  branch(270);
  smooth();
  drawtown();
  pop();
  if (translatex%-width==0)
    towncount++;
}

function drawtown() {
  for (let i=1; i<5; i++)
    image(poortown, i*width, 0, width, height);
}


function drawgoalflag(x, y) {
  flagheight=450;
  strokeWeight(5);
  stroke(80, 0, 0);
  line(x, y, x, y+flagheight);
  line(x-60, y+448, x+60, y+448);
  fill(0, 255, 0);
  triangle(x, y, x+90, y+40, x, y+80);
}

function branch(len) {
  //再帰を用いて木を描く
  strokeWeight(len/8);
  if (len<=270 &&len>=50)
    stroke(142, 62, 31);
  else if (len<50&&len>2)
    stroke(63, 119, 53);
  line(0, 0, 0, -len);
  translate(0, -len);

  len*=0.68;
  if (len>2) {
    push();

    rotate(radians(treetheta));
    branch(len);
    pop();

    push();
    rotate(radians(-treetheta));
    branch(len);
    pop();
  }
}

function JudgeGameClear() {
  if (towncount==4)
  {
    if (trolley.x+trolley.dx-30>=1100)
      return true;
  }
  return false;
}

function drawgameclear() {
  textFont(gameclear, 100);
  textAlign(CENTER, CENTER);
  fill(220, 20, 20);
  text("G A M E   C L E A R", width/2, 250);
}

function Badscoreface(x, y, r) {
  push();
  scale(2.5);
  fill(255);
  stroke(0);
  strokeWeight(1);
  circle(x, y, r*2);
  line(x-5, y-7, x-15, y-12);
  line(x-5, y-7, x-15, y-2);
  line(x+5, y-7, x+15, y-12);
  line(x+5, y-7, x+15, y-2);
  ellipse(x, y+10, 16, 12);
  push();
  translate(x-15, y);
  rotate(radians(35));
  arc(2, 0, 4, 14, radians(10), radians(180));
  arc(7, 7, 4, 14, radians(10), radians(180));
  pop();
  push();
  translate(x+15, y);
  rotate(radians(-35));
  arc(-2, 0, 4, 14, radians(0), radians(170));
  arc(-5, 7, 4, 14, radians(0), radians(170));
  pop();
  pop();
}

function Subtlescoreface(x, y, r) {
  push();
  scale(2.5);
  fill(255);
  stroke(0);
  strokeWeight(1);
  circle(x, y, r*2);
  arc(x-10, y-10, 10, 8, radians(190), radians(350));  //左目
  arc(x+10, y-10, 10, 8, radians(190), radians(350));  //右目
  arc(x, y+10, 16, 8, PI, TWO_PI);
  pop();
}

function Goodscoreface(x, y, r) {
  push();
  scale(2.5);
  fill(255);
  stroke(0);
  strokeWeight(1);
  circle(x, y, r*2);
  arc(x-10, y-8, 10, 8, PI, TWO_PI);  //左目
  arc(x+10, y-8, 10, 8, PI, TWO_PI);  //右目
  arc(x, y+8, 16, 12, 0, PI);
  line(x+8, y+8, x-8, y+8);
  pop();
}

function Godscoreface(x, y, r) {
  push();
  scale(2.5);
  fill(255);
  stroke(0);
  strokeWeight(1);
  circle(x, y, r*2);
  circle(x-12, y-5, 16);     //左目
  circle(x+12, y-5, 16);    //右目
  fill(0);
  circle(x-12, y-5, 5);
  circle(x+12, y-5, 5);
  fill(255);
  triangle(x-8, y+10, x+8, y+10, x, y+20);   //口
  pop();
}


function drawmaster() {
  fill(255);
  stroke(0);
  strokeWeight(1);
  circle(masterx, mastery, 70);
  line(masterx, mastery+35, masterx, mastery+110);
  line(masterx, mastery+35, masterx-30, mastery+65);     //左手
  line(masterx, mastery+35, masterx+30, mastery+65);    //右手
  line(masterx, mastery+110, masterx-30, mastery+140);    //左足
  line(masterx, mastery+110, masterx+30, mastery+140);    //右足
  arc(masterx-10, mastery-4, 14, 12, PI, TWO_PI);
  arc(masterx+10, mastery-4, 14, 12, PI, TWO_PI);
  stroke(0);
  ellipse(masterx, mastery+15, 18, 10);
  push();
  translate(masterx+10, mastery-20);
  rotate(HALF_PI/2);
  stroke(200, 0, 0);
  arc(0, -5, 4, 4, 0, PI);   //怒りマーク
  arc(6, 0, 4, 4, HALF_PI, HALF_PI*3);
  arc(0, 5, 4, 4, PI, TWO_PI);
  arc(-6, 0, 4, 4, -HALF_PI, HALF_PI);
  pop();
  if (masterx>200) {
    fill(255);
    stroke(0);
    arc(masterx+150, mastery-120, 220, 110, radians(115), radians(460));
    line(336, 515, 280, 550);
    line(309, 508, 280, 550);
    fill(0);
    textAlign(CENTER, CENTER);
    textSize(30);
    if (mastertime>=0 && mastertime<60)
      text("Thief?", masterx+150, mastery-120);
    else if (mastertime>=60)
      text("Brace yourself.", masterx+150, mastery-120);
    masterx=200;
    mastertime++;
  }
  masterx+=5;
}

