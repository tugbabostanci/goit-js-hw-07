function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, 0)}`;
}

const elements = {
  divControl: document.querySelector('#controls'),
  input: document.querySelector('#controls > input'),
  createBtn: document.querySelector('button[data-create]'),
  destroyBtn: document.querySelector('button[data-destroy]'),
  divBoxes: document.querySelector('#boxes'),
};

elements.createBtn.addEventListener('click', onCreateBtnClick);
elements.destroyBtn.addEventListener('click', onDestroyBtnClick);

function onCreateBtnClick() {
  elements.divBoxes.innerHTML = '';

  const arrayNumber = +elements.input.value;
  if (arrayNumber <= 0 || arrayNumber > 100) {
    return;
  }

  createBoxes(arrayNumber);
  elements.input.value = '';
}

function onDestroyBtnClick(event) {
  elements.divBoxes.innerHTML = '';
  elements.input.value = '';
}

function createBoxes(amount) {
  const array = [];

  for (let i = 0; i < amount; i++) {
    const boxSize = `${30 + i * 10}px`;
    const boxEl = document.createElement('div');
    boxEl.style.width = boxSize;
    boxEl.style.height = boxSize;
    boxEl.style.backgroundColor = getRandomHexColor();

    array.push(boxEl);
  }
  elements.divBoxes.append(...array);
}