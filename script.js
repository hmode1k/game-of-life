let canvas = document.getElementById("gameCanvas");
let ctx = canvas.getContext("2d");

let mouseDown = false;
 
let gridWidth = 10;
let gridHeight = 10;

let gridSize = gridWidth * gridHeight;

let gameGrid = [];

for (let i = 0; i < gridWidth; i++) {
    gameGrid[i] = [];
    for (let j = 0; j < gridHeight; j++) {
        gameGrid[i][j] = 0;
    }
}


function drawGrid() {
    let cellSize = 20;
    for (let i = 0; i < gridWidth; i++) {
        for (let j = 0; j < gridHeight; j++) {
           ctx.fillStyle = gameGrid[i][j] === 1 ? "yellow" : "white";
           ctx.fillRect(i * cellSize, j * cellSize, cellSize, cellSize);

           ctx,strokeStyle = "black";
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

canvas.addEventListener("mouseleave", () => {
    mouseDown = false;
});


canvas.addEventListener("mousemove", (e) => {
    if (!mouseDown) return;;
})



drawGrid();