const DEFAULT_SCALE = 100;
const MAX_SCALE = 100;
const MIN_SCALE = 25;
const SCALE_STEP = 25;

const smallerButtonElement = document.querySelector('.scale__control--smaller');
const biggerButtonElement = document.querySelector('.scale__control--bigger');
const scaleInputElement = document.querySelector('.scale__control--value');
const previewElement = document.querySelector('.img-upload__preview img');

const scaleImage = (value) => {
  previewElement.style.transform = `scale(${value / DEFAULT_SCALE})`;
  scaleInputElement.value = `${value}%`;
};

const changeScale = (step) => {
  const value = parseInt(scaleInputElement.value, 10) + step;
  scaleImage(Math.min(Math.max(value, MIN_SCALE), MAX_SCALE));
};

const onSmallerButtonClick = () => changeScale(-SCALE_STEP);

const onBiggerButtonClick = () => changeScale(SCALE_STEP);

const resetScale = () => scaleImage(DEFAULT_SCALE);

const initScale = (signal) => {
  smallerButtonElement.addEventListener('click', onSmallerButtonClick, { signal });
  biggerButtonElement.addEventListener('click', onBiggerButtonClick, { signal });
};

export { previewElement, initScale, resetScale };


