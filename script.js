// Your code here.
const container = document.querySelector('.items');
const cubes = document.querySelectorAll('.item');

let activeCube = null;
let offsetX = 0;
let offsetY = 0;

cubes.forEach(cube => {
  cube.addEventListener('mousedown', (e) => {
    activeCube = cube;
    activeCube.style.position = 'relative';
    
    const currentLeft = parseFloat(activeCube.style.left) || 0;
    const currentTop = parseFloat(activeCube.style.top) || 0;
    
    offsetX = e.clientX - currentLeft;
    offsetY = e.clientY - currentTop;
    
    activeCube.style.zIndex = '1000';
    activeCube.style.cursor = 'grabbing';
  });
});

document.addEventListener('mousemove', (e) => {
  if (!activeCube) return;
  
  e.preventDefault();

  let newLeft = e.clientX - offsetX;
  let newTop = e.clientY - offsetY;

  const containerRect = container.getBoundingClientRect();
  const cubeRect = activeCube.getBoundingClientRect();

  // Enforce boundary constraints so the cube stays inside the container
  if (cubeRect.left + (newLeft - (parseFloat(activeCube.style.left) || 0)) < containerRect.left) {
    newLeft += containerRect.left - (cubeRect.left + (newLeft - (parseFloat(activeCube.style.left) || 0)));
  }
  if (cubeRect.right + (newLeft - (parseFloat(activeCube.style.left) || 0)) > containerRect.right) {
    newLeft -= (cubeRect.right + (newLeft - (parseFloat(activeCube.style.left) || 0))) - containerRect.right;
  }
  if (cubeRect.top + (newTop - (parseFloat(activeCube.style.top) || 0)) < containerRect.top) {
    newTop += containerRect.top - (cubeRect.top + (newTop - (parseFloat(activeCube.style.top) || 0)));
  }
  if (cubeRect.bottom + (newTop - (parseFloat(activeCube.style.top) || 0)) > containerRect.bottom) {
    newTop -= (cubeRect.bottom + (newTop - (parseFloat(activeCube.style.top) || 0))) - containerRect.bottom;
  }

  activeCube.style.left = `${newLeft}px`;
  activeCube.style.top = `${newTop}px`;
});

document.addEventListener('mouseup', () => {
  if (!activeCube) return;
  
  activeCube.style.zIndex = '';
  activeCube.style.cursor = 'pointer';
  activeCube = null;
});