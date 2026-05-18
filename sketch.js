// 第五人格風格鬼抓人（AI不卡牆完整版）

let player;
let hunter;

let walls = [];
let coins = [];

let gameOver = false;
let win = false;

let score = 0;
let totalCoins = 6;

function setup() {

  createCanvas(1000, 600);

  createGame();
}

// ===== 建立遊戲 =====
function createGame() {

  player = {
    x: 100,
    y: 100,
    size: 30,
    speed: 4
  };

  hunter = {
    x: 850,
    y: 450,
    size: 40,
    speed: 2.2
  };

  walls = [];
  coins = [];

  score = 0;

  // ===== 隨機牆壁 =====
  for (let i = 0; i < 8; i++) {

    let w = random(80, 180);

    let h = random(80, 200);

    let x = random(180, width - 220);

    let y = random(50, height - 220);

    walls.push({
      x: x,
      y: y,
      w: w,
      h: h
    });
  }

  // ===== 隨機金幣 =====
  for (let i = 0; i < totalCoins; i++) {

    let placed = false;

    while (!placed) {

      let x = random(80, width - 80);

      let y = random(80, height - 80);

      if (!hitWall(x, y, 20)) {

        let overlap = false;

        for (let c of coins) {

          let d = dist(x, y, c.x, c.y);

          if (d < 60) {

            overlap = true;
          }
        }

        let startDist = dist(
          x,
          y,
          player.x,
          player.y
        );

        if (!overlap && startDist > 120) {

          coins.push({

            x: x,
            y: y,
            taken: false

          });

          placed = true;
        }
      }
    }
  }
}

function draw() {

  background(30, 35, 45);

  drawGrid();

  drawWalls();

  drawCoins();

  if (!gameOver) {

    movePlayer();

    moveHunter();

    collectCoins();

    checkCatch();

    checkWin();
  }

  drawExit();

  drawPlayer();

  drawHunter();

  drawUI();

  if (gameOver) {

    showResult();
  }
}

// ===== 格線 =====
function drawGrid() {

  stroke(45);

  for (let x = 0; x < width; x += 40) {

    line(x, 0, x, height);
  }

  for (let y = 0; y < height; y += 40) {

    line(0, y, width, y);
  }
}

// ===== 牆壁 =====
function drawWalls() {

  noStroke();

  for (let w of walls) {

    fill(70);

    rect(w.x, w.y, w.w, w.h, 10);

    fill(100);

    rect(w.x + 5, w.y + 5, w.w - 10, 8, 5);
  }
}

// ===== 金幣 =====
function drawCoins() {

  for (let c of coins) {

    if (!c.taken) {

      fill(255, 220, 0);

      ellipse(c.x, c.y, 22);

      fill(255, 255, 150);

      ellipse(c.x - 3, c.y - 3, 8);
    }
  }
}

// ===== 吃金幣 =====
function collectCoins() {

  for (let c of coins) {

    if (!c.taken) {

      let d = dist(
        player.x,
        player.y,
        c.x,
        c.y
      );

      if (d < 25) {

        c.taken = true;

        score++;
      }
    }
  }
}

// ===== 玩家 =====
function drawPlayer() {

  push();

  translate(player.x, player.y);

  fill(120, 220, 255);

  ellipse(0, 0, player.size);

  fill(0);

  ellipse(-5, -3, 4);

  ellipse(5, -3, 4);

  fill(255);

  textAlign(CENTER);

  text("求生者", 0, -25);

  pop();
}

// ===== 監管者 =====
function drawHunter() {

  push();

  translate(hunter.x, hunter.y);

  fill(255, 70, 70);

  ellipse(0, 0, hunter.size);

  fill(0);

  ellipse(-6, -5, 5);

  ellipse(6, -5, 5);

  // 武器
  stroke(255);

  strokeWeight(4);

  line(15, 10, 30, 25);

  noStroke();

  fill(255);

  textAlign(CENTER);

  text("監管者", 0, -35);

  pop();
}

// ===== 玩家移動 =====
function movePlayer() {

  let nextX = player.x;

  let nextY = player.y;

  if (keyIsDown(LEFT_ARROW)) {

    nextX -= player.speed;
  }

  if (keyIsDown(RIGHT_ARROW)) {

    nextX += player.speed;
  }

  if (keyIsDown(UP_ARROW)) {

    nextY -= player.speed;
  }

  if (keyIsDown(DOWN_ARROW)) {

    nextY += player.speed;
  }

  if (!hitWall(nextX, nextY, player.size)) {

    player.x = nextX;

    player.y = nextY;
  }
}

// ===== AI監管者 =====
function moveHunter() {

  let dx = player.x - hunter.x;

  let dy = player.y - hunter.y;

  let distance = dist(
    hunter.x,
    hunter.y,
    player.x,
    player.y
  );

  if (distance > 1) {

    let vx =
      (dx / distance) * hunter.speed;

    let vy =
      (dy / distance) * hunter.speed;

    let nextX = hunter.x + vx;

    let nextY = hunter.y + vy;

    // 安全距離
    let safeSize = hunter.size + 18;

    // X方向
    if (
      !hitWall(nextX, hunter.y, safeSize)
    ) {

      hunter.x = nextX;

    } else {

      // 繞路
      if (
        !hitWall(
          hunter.x,
          hunter.y - hunter.speed,
          safeSize
        )
      ) {

        hunter.y -= hunter.speed;

      } else if (
        !hitWall(
          hunter.x,
          hunter.y + hunter.speed,
          safeSize
        )
      ) {

        hunter.y += hunter.speed;
      }
    }

    // Y方向
    if (
      !hitWall(hunter.x, nextY, safeSize)
    ) {

      hunter.y = nextY;

    } else {

      if (
        !hitWall(
          hunter.x - hunter.speed,
          hunter.y,
          safeSize
        )
      ) {

        hunter.x -= hunter.speed;

      } else if (
        !hitWall(
          hunter.x + hunter.speed,
          hunter.y,
          safeSize
        )
      ) {

        hunter.x += hunter.speed;
      }
    }
  }
}

// ===== 撞牆 =====
function hitWall(x, y, size) {

  for (let w of walls) {

    let margin = 10;

    if (

      x + size / 2 > w.x - margin &&
      x - size / 2 < w.x + w.w + margin &&

      y + size / 2 > w.y - margin &&
      y - size / 2 < w.y + w.h + margin

    ) {

      return true;
    }
  }

  return false;
}

// ===== 被抓 =====
function checkCatch() {

  let d = dist(
    player.x,
    player.y,
    hunter.x,
    hunter.y
  );

  if (d < 35) {

    gameOver = true;

    win = false;
  }
}

// ===== 出口 =====
function drawExit() {

  if (score >= totalCoins) {

    fill(100, 255, 120);

  } else {

    fill(120);
  }

  rect(900, 500, 60, 60, 10);

  fill(0);

  textAlign(CENTER, CENTER);

  textSize(18);

  if (score >= totalCoins) {

    text("出口", 930, 530);

  } else {

    text("鎖住", 930, 530);
  }
}

// ===== 勝利 =====
function checkWin() {

  if (

    score >= totalCoins &&
    player.x > 900 &&
    player.y > 500

  ) {

    gameOver = true;

    win = true;
  }
}

// ===== UI =====
function drawUI() {

  fill(255);

  textSize(22);

  textAlign(LEFT);

  text("方向鍵移動", 20, 35);

  text(
    "金幣：" + score + " / " + totalCoins,
    20,
    70
  );

  text(
    "收集全部金幣後逃到出口！",
    20,
    105
  );
}

// ===== 結果 =====
function showResult() {

  fill(0, 180);

  rect(0, 0, width, height);

  textAlign(CENTER, CENTER);

  if (win) {

    fill(120, 255, 120);

    textSize(60);

    text(
      "逃脫成功！",
      width / 2,
      height / 2
    );

  } else {

    fill(255, 80, 80);

    textSize(60);

    text(
      "你被抓到了！",
      width / 2,
      height / 2
    );
  }

  fill(255);

  textSize(25);

  text(
    "按 R 重新開始",
    width / 2,
    height / 2 + 80
  );
}

// ===== 重開 =====
function keyPressed() {

  if (key === 'r' || key === 'R') {

    gameOver = false;

    createGame();
  }
}