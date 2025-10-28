const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score');
const levelElement = document.getElementById('level');
const linesElement = document.getElementById('lines');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const gameOverElement = document.getElementById('gameOver');

// 游戏配置
const BOARD_WIDTH = 10;
const BOARD_HEIGHT = 20;
const BLOCK_SIZE = 30;

// 游戏状态
let board = [];
let currentPiece = null;
let nextPiece = null;
let score = 0;
let level = 1;
let lines = 0;
let gameRunning = false;
let gamePaused = false;
let dropTime = 0;
let dropInterval = 1000;

// 方块形状定义
const PIECES = {
    I: {
        shape: [
            [1, 1, 1, 1]
        ],
        color: '#00f0f0'
    },
    O: {
        shape: [
            [1, 1],
            [1, 1]
        ],
        color: '#f0f000'
    },
    T: {
        shape: [
            [0, 1, 0],
            [1, 1, 1]
        ],
        color: '#a000f0'
    },
    S: {
        shape: [
            [0, 1, 1],
            [1, 1, 0]
        ],
        color: '#00f000'
    },
    Z: {
        shape: [
            [1, 1, 0],
            [0, 1, 1]
        ],
        color: '#f00000'
    },
    J: {
        shape: [
            [1, 0, 0],
            [1, 1, 1]
        ],
        color: '#0000f0'
    },
    L: {
        shape: [
            [0, 0, 1],
            [1, 1, 1]
        ],
        color: '#f0a000'
    }
};

// 初始化游戏板
function initBoard() {
    board = [];
    for (let row = 0; row < BOARD_HEIGHT; row++) {
        board[row] = [];
        for (let col = 0; col < BOARD_WIDTH; col++) {
            board[row][col] = 0;
        }
    }
}

// 创建新方块
function createPiece() {
    const pieces = Object.keys(PIECES);
    const randomPiece = pieces[Math.floor(Math.random() * pieces.length)];
    return {
        shape: PIECES[randomPiece].shape,
        color: PIECES[randomPiece].color,
        x: Math.floor(BOARD_WIDTH / 2) - Math.floor(PIECES[randomPiece].shape[0].length / 2),
        y: 0
    };
}

// 旋转方块
function rotatePiece(piece) {
    const rotated = [];
    const rows = piece.shape.length;
    const cols = piece.shape[0].length;

    for (let col = 0; col < cols; col++) {
        rotated[col] = [];
        for (let row = rows - 1; row >= 0; row--) {
            rotated[col][rows - 1 - row] = piece.shape[row][col];
        }
    }

    return rotated;
}

// 检查碰撞
function isValidMove(piece, dx = 0, dy = 0, newShape = null) {
    const shape = newShape || piece.shape;
    const newX = piece.x + dx;
    const newY = piece.y + dy;

    for (let row = 0; row < shape.length; row++) {
        for (let col = 0; col < shape[row].length; col++) {
            if (shape[row][col]) {
                const boardX = newX + col;
                const boardY = newY + row;

                // 检查边界
                if (boardX < 0 || boardX >= BOARD_WIDTH || boardY >= BOARD_HEIGHT) {
                    return false;
                }

                // 检查是否碰到已放置的方块
                if (boardY >= 0 && board[boardY][boardX]) {
                    return false;
                }
            }
        }
    }

    return true;
}

// 将方块固定到游戏板
function lockPiece(piece) {
    for (let row = 0; row < piece.shape.length; row++) {
        for (let col = 0; col < piece.shape[row].length; col++) {
            if (piece.shape[row][col]) {
                const boardY = piece.y + row;
                const boardX = piece.x + col;
                if (boardY >= 0) {
                    board[boardY][boardX] = piece.color;
                }
            }
        }
    }
}

// 清除完整的行
function clearLines() {
    let linesCleared = 0;

    for (let row = BOARD_HEIGHT - 1; row >= 0; row--) {
        if (board[row].every(cell => cell !== 0)) {
            // 移除完整的行
            board.splice(row, 1);
            // 在顶部添加新的空行
            board.unshift(new Array(BOARD_WIDTH).fill(0));
            linesCleared++;
            row++; // 重新检查当前行
        }
    }

    if (linesCleared > 0) {
        lines += linesCleared;
        score += linesCleared * 100 * level;

        // 每清除10行升一级
        level = Math.floor(lines / 10) + 1;
        dropInterval = Math.max(100, 1000 - (level - 1) * 100);

        updateScore();
    }
}

// 更新分数显示
function updateScore() {
    scoreElement.textContent = score;
    levelElement.textContent = level;
    linesElement.textContent = lines;
}

// 绘制游戏
function draw() {
    // 清空画布
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // 绘制游戏板
    for (let row = 0; row < BOARD_HEIGHT; row++) {
        for (let col = 0; col < BOARD_WIDTH; col++) {
            if (board[row][col]) {
                ctx.fillStyle = board[row][col];
                ctx.fillRect(col * BLOCK_SIZE, row * BLOCK_SIZE, BLOCK_SIZE - 1, BLOCK_SIZE - 1);
            }
        }
    }

    // 绘制当前方块
    if (currentPiece) {
        ctx.fillStyle = currentPiece.color;
        for (let row = 0; row < currentPiece.shape.length; row++) {
            for (let col = 0; col < currentPiece.shape[row].length; col++) {
                if (currentPiece.shape[row][col]) {
                    const x = (currentPiece.x + col) * BLOCK_SIZE;
                    const y = (currentPiece.y + row) * BLOCK_SIZE;
                    ctx.fillRect(x, y, BLOCK_SIZE - 1, BLOCK_SIZE - 1);
                }
            }
        }
    }

    // 绘制网格线
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 1;
    for (let i = 0; i <= BOARD_WIDTH; i++) {
        ctx.beginPath();
        ctx.moveTo(i * BLOCK_SIZE, 0);
        ctx.lineTo(i * BLOCK_SIZE, canvas.height);
        ctx.stroke();
    }
    for (let i = 0; i <= BOARD_HEIGHT; i++) {
        ctx.beginPath();
        ctx.moveTo(0, i * BLOCK_SIZE);
        ctx.lineTo(canvas.width, i * BLOCK_SIZE);
        ctx.stroke();
    }
}

// 移动方块
function movePiece(dx, dy) {
    if (isValidMove(currentPiece, dx, dy)) {
        currentPiece.x += dx;
        currentPiece.y += dy;
        return true;
    }
    return false;
}

// 旋转方块
function rotate() {
    const rotatedShape = rotatePiece(currentPiece);
    if (isValidMove(currentPiece, 0, 0, rotatedShape)) {
        currentPiece.shape = rotatedShape;
        return true;
    }
    return false;
}

// 硬降落
function hardDrop() {
    while (movePiece(0, 1)) {
        score += 2; // 硬降落奖励分数
    }
}

// 检查游戏结束
function isGameOver() {
    return !isValidMove(currentPiece);
}

// 游戏主循环
function gameLoop(timestamp) {
    if (!gameRunning || gamePaused) return;

    if (timestamp - dropTime > dropInterval) {
        if (!movePiece(0, 1)) {
            // 方块无法继续下落，固定到游戏板
            lockPiece(currentPiece);
            clearLines();

            // 生成新方块
            currentPiece = createPiece();

            if (isGameOver()) {
                gameOver();
                return;
            }
        }
        dropTime = timestamp;
    }

    draw();
    requestAnimationFrame(gameLoop);
}

// 游戏结束
function gameOver() {
    gameRunning = false;
    gameOverElement.style.display = 'block';
    startBtn.textContent = '重新开始';
    startBtn.style.display = 'block';
    pauseBtn.style.display = 'none';
}

// 开始游戏
function startGame() {
    initBoard();
    score = 0;
    level = 1;
    lines = 0;
    dropInterval = 1000;
    currentPiece = createPiece();
    gameRunning = true;
    gamePaused = false;

    updateScore();
    gameOverElement.style.display = 'none';
    startBtn.style.display = 'none';
    pauseBtn.style.display = 'block';
    pauseBtn.textContent = '暂停';

    dropTime = performance.now();
    requestAnimationFrame(gameLoop);
}

// 暂停/继续游戏
function togglePause() {
    if (!gameRunning) return;

    gamePaused = !gamePaused;
    pauseBtn.textContent = gamePaused ? '继续' : '暂停';

    if (!gamePaused) {
        dropTime = performance.now();
        requestAnimationFrame(gameLoop);
    }
}

// 键盘事件处理
document.addEventListener('keydown', (e) => {
    if (!gameRunning || gamePaused) return;

    switch (e.code) {
        case 'ArrowLeft':
            e.preventDefault();
            movePiece(-1, 0);
            break;
        case 'ArrowRight':
            e.preventDefault();
            movePiece(1, 0);
            break;
        case 'ArrowDown':
            e.preventDefault();
            if (movePiece(0, 1)) {
                score += 1; // 软降落奖励分数
                updateScore();
            }
            break;
        case 'ArrowUp':
            e.preventDefault();
            rotate();
            break;
        case 'Space':
            e.preventDefault();
            hardDrop();
            updateScore();
            break;
    }
    draw();
});

// 按钮事件
startBtn.addEventListener('click', startGame);
pauseBtn.addEventListener('click', togglePause);

// 初始化显示
draw();