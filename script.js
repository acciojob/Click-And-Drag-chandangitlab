// Your code here.
const container = document.querySelector('.container');
const cubes = document.querySelectorAll('.cube');

let activeCube = null; // cube being dragged
let offsetX = 0;       // where inside the cube it was grabbed
let offsetY = 0;
let topZ = 1;          // keeps the latest dragged cube on top

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

// Move a cube, never letting it leave the container
function placeCube(cube, x, y) {
  const maxX = container.clientWidth - cube.offsetWidth;
  const maxY = container.clientHeight - cube.offsetHeight;
  cube.style.left = `${clamp(x, 0, maxX)}px`;
  cube.style.top = `${clamp(y, 0, maxY)}px`;
}

// Turn the CSS grid layout into absolute positions
function initGrid() {
  // Read every position BEFORE changing any, or the grid would reflow
  const positions = [...cubes].map(cube => ({ x: cube.offsetLeft, y: cube.offsetTop }));

  // Lock the height so the container doesn't collapse
  container.style.height = `${container.offsetHeight}px`;

  cubes.forEach((cube, i) => {
    cube.style.position = 'absolute';
    cube.style.left = `${positions[i].x}px`;
    cube.style.top = `${positions[i].y}px`;
  });
}

function onMouseDown(e) {
  if (e.button !== 0) return; // left button only
  e.preventDefault();         // no text selection while dragging

  activeCube = e.currentTarget;
  const rect = activeCube.getBoundingClientRect();
  offsetX = e.clientX - rect.left;
  offsetY = e.clientY - rect.top;

  activeCube.style.zIndex = ++topZ;
  activeCube.classList.add('dragging');

  // Listen on the document so fast movements don't lose the cube
  document.addEventListener('mousemove', onMouseMove);
  document.addEventListener('mouseup', stopDrag);
}

function onMouseMove(e) {
  const rect = container.getBoundingClientRect();
  // clientLeft/clientTop account for the container's border
  const x = e.clientX - rect.left - container.clientLeft - offsetX;
  const y = e.clientY - rect.top - container.clientTop - offsetY;
  placeCube(activeCube, x, y);
}

function stopDrag() {
  if (!activeCube) return;
  activeCube.classList.remove('dragging');
  activeCube = null;
  document.removeEventListener('mousemove', onMouseMove);
  document.removeEventListener('mouseup', stopDrag);
}

initGrid();
cubes.forEach(cube => cube.addEventListener('mousedown', onMouseDown));

// Drop the cube if the window loses focus mid-drag
window.addEventListener('blur', stopDrag);

// Pull cubes back inside if the container shrinks
window.addEventListener('resize', () => {
  cubes.forEach(cube => placeCube(cube, cube.offsetLeft, cube.offsetTop));
});