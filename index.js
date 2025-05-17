// Grid range controls
let widthRange = document.getElementById("width-range");
let widthValue = document.getElementById("width-value");
let heightRange = document.getElementById("height-range");
let heightValue = document.getElementById("height-value");

// Action buttons
let creatBtn = document.getElementById("creat-btn");
let clearBtn = document.getElementById("clear-btn");
let colorValue = document.getElementById("color-btn");
let eraseBtn = document.getElementById("erase-btn");
let drawBtn = document.getElementById("draw-btn");

// Container for the grid
let container = document.querySelector(".container");
let body = document.querySelector("body");
let deviceType = "";

let draw = false;

let erase = false;

// Set initial values
widthRange.value = 20;
widthValue.textContent = widthRange.value;
heightRange.value = 20;
heightValue.textContent = heightRange.value;

const events = {
  mouse: {
    down: "mousedown",
    move: "mousemove",
    up: "mouseup",
  },
  touch: {
    down: "touchstart",
    move: "touchmove",
    up: "touchend",
  },
};

const isTouchDevice = () => {
  try {
    document.createEvent("TouchEvent");
    deviceType = "touch";
    return true;
  } catch (e) {
    deviceType = "mouse";
    return false;
  }
};
isTouchDevice();

// Function to create the grid
function creatGrid() {
  container.innerHTML = "";
  let count = 0;
  let height = heightRange.value;
  let width = widthRange.value;
  for (let i = 0; i < height; i++) {
    let row = document.createElement("div");
    row.classList.add("row");
    for (let j = 0; j < width; j++) {
      count++;
      let cell = document.createElement("div");
      cell.classList.add("cell");
      cell.setAttribute("id", `cell${count}`);
      cell.addEventListener(events[deviceType].down, () => {
        draw = true;
        if (erase) {
          cell.style.backgroundColor = "transparent";
        } else {
          cell.style.backgroundColor = colorValue.value;
        }
      });
      cell.addEventListener(events[deviceType].move, (e) => {
        let pointX = isTouchDevice() ? e.touches[0].clientX : e.clientX;
        let pointY = isTouchDevice() ? e.touches[0].clientY : e.clientY;
        const element = document.elementFromPoint(pointX, pointY);
        if (element && element.classList.contains("cell") && draw) {
          if (draw && !erase) {
            element.style.backgroundColor = colorValue.value;
          }
          if ((erase && draw) || erase) {
            element.style.backgroundColor = "transparent";
          }
        }
      });
      cell.addEventListener(events[deviceType].up, () => {
        draw = false;
      });
      body.addEventListener(events[deviceType].up, () => {
        draw = false;
      });
      row.appendChild(cell);
    }
    container.appendChild(row);
  }
}

function clearGrid() {
  container.innerHTML = "";
}

creatBtn.addEventListener("click", creatGrid);
clearBtn.addEventListener("click", clearGrid);
drawBtn.addEventListener("click", () => {
  draw = true;
  erase = false;
});
eraseBtn.addEventListener("click", () => {
  draw = false;
  erase = true;
});
widthRange.addEventListener("input", () => {
  widthValue.textContent = widthRange.value;
});
heightRange.addEventListener("input", () => {
  heightValue.textContent = heightRange.value;
});

// Create grid on page load
window.onload = () => {
  creatGrid();
};
