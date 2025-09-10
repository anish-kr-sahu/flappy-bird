async function main() {
    let canvas = document.getElementById('gameCanvas');
    let ctx = canvas.getContext("2d");

    // Bird physics
    let y = 200;
    let yVelocity = 0;
    let yAcc = 9.8;

    // Game constants
    const BIRD_WIDTH = 50;
    const BIRD_HEIGHT = 40;
    const TOWER_WIDTH = 100;
    const GAP_HEIGHT = 160;
    let towers = [{ x: 800, gapY: randomGap(), passed: false }];

    let score = 0; // 🟢 score tracker

    // Load images
    let bgImg = new Image();
    bgImg.src = "bg.png";
    let birdImg = new Image();
    birdImg.src = "angry-bird.webp";
    let towerImg = new Image();
    towerImg.src = "pipe.png";

    document.onkeydown = function () {
        yVelocity = -30; // jump
    };

    // Game loop
    for (let i = 0; i < 1000000000; i++) {
        yVelocity = yVelocity + 0.33 * yAcc;
        y = y + yVelocity * 0.33;

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Draw background
        ctx.drawImage(bgImg, 0, 0, canvas.width, canvas.height);

        // Draw bird
        ctx.drawImage(birdImg, 50, y, BIRD_WIDTH, BIRD_HEIGHT);

        // Update & draw towers
        for (let t of towers) {
            // Top tower
            ctx.drawImage(towerImg, t.x, 0, TOWER_WIDTH, t.gapY);
            // Bottom tower
            ctx.drawImage(towerImg, t.x, t.gapY + GAP_HEIGHT, TOWER_WIDTH, canvas.height - (t.gapY + GAP_HEIGHT));
            // Move tower
            t.x -= 2;

            // Bird hitboxes
            const bird = { x: 50, y: y, w: BIRD_WIDTH, h: BIRD_HEIGHT };
            const topTower = { x: t.x, y: 0, w: TOWER_WIDTH, h: t.gapY };
            const bottomTower = { x: t.x, y: t.gapY + GAP_HEIGHT, w: TOWER_WIDTH, h: canvas.height - (t.gapY + GAP_HEIGHT) };

            // Collision check
            if (rectsCollide(bird, topTower) || rectsCollide(bird, bottomTower) || y < 0 || y + BIRD_HEIGHT > canvas.height) {
                alert("Game Over! Final Score: " + score);
                location.reload(); // restart game
                return;
            }

            // 🟢 Increase score when bird passes tower
            if (!t.passed && t.x + TOWER_WIDTH < bird.x) {
                score++;
                t.passed = true; // mark tower as scored
            }
        }

        // Add new tower
        if (towers[towers.length - 1].x < canvas.width - 250) {
            towers.push({ x: canvas.width, gapY: randomGap(), passed: false });
        }

        // Remove old towers
        if (towers[0].x + TOWER_WIDTH < 0) {
            towers.shift();
        }

        // 🟢 Draw Score
        ctx.fillStyle = "white";
        ctx.font = "30px Arial";
        ctx.fillText("Score: " + score, 20, 40);

        await new Promise((r) => setTimeout(r, 1000 / 60)); // 60fps
    }
}

// Random vertical gap generator
function randomGap() {
    return Math.floor(Math.random() * 250) + 100;
}

// AABB collision
function rectsCollide(a, b) {
    return a.x < b.x + b.w && a.x + a.w > b.x &&
           a.y < b.y + b.h && a.y + a.h > b.y;
}

main();
