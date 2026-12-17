import { previewElement } from './scale.js';

const EFFECTS = [
  { name: 'none', style: 'none', min: 0, max: 100, step: 1, unit: '' },
  { name: 'chrome', style: 'grayscale', min: 0, max: 1, step: 0.1, unit: '' },
  { name: 'sepia', style: 'sepia', min: 0, max: 1, step: 0.1, unit: '' },
  { name: 'marvin', style: 'invert', min: 0, max: 100, step: 1, unit: '%' },
  { name: 'phobos', style: 'blur', min: 0, max: 3, step: 0.1, unit: 'px' },
  { name: 'heat', style: 'brightness', min: 1, max: 3, step: 0.1, unit: '' },
];

const DEFAULT_EFFECT = EFFECTS[0];
let chosenEffect = DEFAULT_EFFECT;

const effectsListElement = document.querySelector('.effects');
const sliderContainerElement = document.querySelector('.img-upload__effect-level');
const sliderElement = document.querySelector('.effect-level__slider');
const effectLevelInputElement = document.querySelector('.effect-level__value');

const isDefault = () => chosenEffect === DEFAULT_EFFECT;
const showSlider = () => sliderContainerElement.classList.remove('hidden');
const hideSlider = () => sliderContainerElement.classList.add('hidden');

const updateSlider = () => {
  sliderElement.noUiSlider.updateOptions({
    range: {
      min: chosenEffect.min,
      max: chosenEffect.max,
    },
    step: chosenEffect.step,
    start: chosenEffect.max,
  });

  if (isDefault()) {
    hideSlider();
  } else {
    showSlider();
  }
};

const setEffect = (effect) => {
  previewElement.classList.remove(`effects__preview--${chosenEffect.name}`);
  chosenEffect = effect;
  previewElement.classList.add(`effects__preview--${chosenEffect.name}`);
  updateSlider();
};

const onEffectsChange = (evt) => {
  setEffect(EFFECTS.find((effect) => effect.name === evt.target.value));
};

const onSliderUpdate = () => {
  const sliderValue = sliderElement.noUiSlider.get();
  previewElement.style.filter = isDefault() ? '' : `${chosenEffect.style}(${sliderValue}${chosenEffect.unit})`;
  effectLevelInputElement.value = sliderValue;
};

const resetEffects = () => setEffect(DEFAULT_EFFECT);

const initEffects = (signal) => {
  effectsListElement.addEventListener('change', onEffectsChange, { signal });
};

noUiSlider.create(sliderElement, {
  range: {
    min: DEFAULT_EFFECT.min,
    max: DEFAULT_EFFECT.max,
  },
  start: DEFAULT_EFFECT.max,
  step: DEFAULT_EFFECT.step,
  connect: 'lower',
  format: {
    to: (value) => Number(value),
    from: (value) => Number(value),
  },
});
hideSlider();

sliderElement.noUiSlider.on('update', onSliderUpdate);

export { initEffects, resetEffects };

