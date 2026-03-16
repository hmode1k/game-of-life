let canvas = document.getElementById("gameCanvas");
let ctx = canvas.getContext("2d");

let mouseDown = false;

let rowsInput = document.getElementById("rows");
let colsInput = document.getElementById("columns");
let updateGridBtn = document.getElementById("update-grid");
let resetBtn = document.getElementById('reset');


let rows = 20;
let cols = 20;

let gameGrid = [];
let newGrid = [];

let cellSize = 20;

document.addEventListener("DOMContentLoaded", initiateGrid());

resetBtn.addEventListener("click",() => {
    initiateGrid();
    clearInterval(intervalId);
});

updateGridBtn.addEventListener("click", () => {
    rows = parseInt(rowsInput.value);
    cols = parseInt(colsInput.value);
    initiateGrid();
})


function initiateGrid() {

    canvas.width = rows * cellSize;
    canvas.height = cols * cellSize;

    for (let i = 0; i < rows; i++) {
        gameGrid[i] = [];
        for (let j = 0; j < cols; j++) {
            gameGrid[i][j] = 0;
        }
    }

    for (let i = 0; i < rows; i++) {
        newGrid[i] = [];
        for (let j = 0; j < cols; j++) {
            newGrid[i][j] = 0;
        }
    }
    drawGrid();
}




function drawGrid() {
    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
           ctx.fillStyle = gameGrid[i][j] === 1 ? "#4caf50" : "#2c2c2c";
           ctx.fillRect(i * cellSize, j * cellSize, cellSize, cellSize);

           ctx.strokeStyle = "#666666";
           ctx.lineWidth = 1;
           ctx.strokeRect(i * cellSize, j * cellSize, cellSize, cellSize);

        }
    }
}

canvas.addEventListener("mousedown", () => {
    mouseDown = true;
})

canvas.addEventListener("mouseup", () => {
    mouseDown = false;
});


canvas.addEventListener("click", (e) => {
    
    let rect = canvas.getBoundingClientRect();
    let x = e.clientX - rect.left;
    let y = e.clientY - rect.top;

    let col = Math.floor(x / cellSize);
    let row = Math.floor(y / cellSize);
    gameGrid[col][row] = 1;
    drawGrid();
})

canvas.addEventListener("mousemove", (e) => {
    if (!mouseDown) return;

    let rect = canvas.getBoundingClientRect();
    let x = e.clientX - rect.left;
    let y = e.clientY - rect.top;

    let col = Math.floor(x / cellSize);
    let row = Math.floor(y / cellSize);
    gameGrid[col][row] = 1;
    drawGrid();
})


function updateGrid() {
    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            let counter = 0;

            for (let dx = -1; dx <= 1; dx++) {
                for (let dy = -1; dy <= 1; dy++) {

                    let ni = i + dx;
                    let nj = j + dy;
                    if ( ni < 0 || ni >= rows || nj < 0 || nj >= cols) continue;
                    

                    if (dx == 0 && dy == 0) {
                        continue;
                    }
                    if (gameGrid[ni][nj] == 1) {
                        counter++;
                    }

                }

            }

            if (gameGrid[i][j] == 0 && counter == 3) {
                newGrid[i][j] = 1;
            }
            else if (gameGrid[i][j] == 1) {
                if (counter < 2) {
                    newGrid[i][j] = 0;
                }
                else if (counter > 3) {
                    newGrid[i][j] = 0;
                }
                else {
                    newGrid[i][j] = 1;
                }
            }

        }
    }

    gameGrid = newGrid.map(row => row.slice());
}

let startBtn = document.getElementById("start");

let intervalId;

startBtn.addEventListener("click", () => {
    intervalId = setInterval(() => {
        updateGrid();
        drawGrid();
    }, 600);
})

let stopBtn = document.getElementById("stop");

stopBtn.addEventListener("click", () => {
    clearInterval(intervalId);
})
