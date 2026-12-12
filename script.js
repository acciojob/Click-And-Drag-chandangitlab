// Your code here.
const container = document.querySelector('.items');
const cubes = document.querySelectorAll('.item');

let activeCube = null;
let startX = 0;
let startY = 0;
let initialLeft = 0;
let initialTop = 0;

cubes.forEach((cube) => {
  cube.style.position = 'relative';
  cube.style.cursor = 'grab';

  cube.addEventListener('mousedown', (e) => {
    activeCube = cube;
    startX = e.clientX;
    startY = e.clientY;
    initialLeft = parseFloat(cube.style.left) || 0;
    initialTop = parseFloat(cube.style.top) || 0;

    cube.style.zIndex = '1000';
    cube.style.cursor = 'grabbing';
  });
});

document.addEventListener('mousemove', (e) => {
  if (!activeCube) return;
  e.preventDefault();

  let newLeft = initialLeft + (e.clientX - startX);
  let newTop = initialTop + (e.clientY - startY);

  activeCube.style.left = `${newLeft}px`;
  activeCube.style.top = `${newTop}px`;

  const containerRect = container.getBoundingClientRect();
  const cubeRect = activeCube.getBoundingClientRect();

  if (cubeRect.left < containerRect.left) {
    newLeft += containerRect.left - cubeRect.left;
  } else if (cubeRect.right > containerRect.right) {
    newLeft -= cubeRect.right - containerRect.right;
  }

  if (cubeRect.top < containerRect.top) {
    newTop += containerRect.top - cubeRect.top;
  } else if (cubeRect.bottom > containerRect.bottom) {
    newTop -= cubeRect.bottom - containerRect.bottom;
  }

  activeCube.style.left = `${newLeft}px`;
  activeCube.style.top = `${newTop}px`;
});

document.addEventListener('mouseup', () => {
  if (!activeCube) return;

  activeCube.style.zIndex = '';
  activeCube.style.cursor = 'grab';
  activeCube = null;
});