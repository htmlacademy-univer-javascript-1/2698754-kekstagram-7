const RANDOM_PHOTOS_COUNT = 10;

const FilterType = {
  DEFAULT: 'filter-default',
  RANDOM: 'filter-random',
  DISCUSSED: 'filter-discussed',
};

const imgFiltersElement = document.querySelector('.img-filters');
const imgFiltersFormElement = imgFiltersElement.querySelector('.img-filters__form');

let currentFilter = FilterType.DEFAULT;
let photos = [];
let discussedPhotos = [];
let renderCallback = null;
let activeButtonElement = imgFiltersFormElement.querySelector('.img-filters__button--active');

const getRandomPhotos = (items) => {
  const itemsCopy = items.slice();

  const count = Math.min(RANDOM_PHOTOS_COUNT, itemsCopy.length);

  for (let i = 0; i < count; i++) {
    const j = i + Math.floor(Math.random() * (itemsCopy.length - i));
    [itemsCopy[i], itemsCopy[j]] = [itemsCopy[j], itemsCopy[i]];
  }

  return itemsCopy.slice(0, count);
};

const getDiscussedPhotos = (items) =>
  items.slice().sort((firstItem, secondItem) => secondItem.comments.length - firstItem.comments.length);

const getFilteredPhotos = () => {
  switch (currentFilter) {
    case FilterType.RANDOM:
      return getRandomPhotos(photos);
    case FilterType.DISCUSSED:
      return discussedPhotos;
    default:
      return photos;
  }
};

const onFiltersFormClick = (evt) => {
  const clickedButtonElement = evt.target.closest('.img-filters__button');

  if (!clickedButtonElement || clickedButtonElement.id === currentFilter) {
    return;
  }

  activeButtonElement.classList.remove('img-filters__button--active');
  activeButtonElement = clickedButtonElement;
  activeButtonElement.classList.add('img-filters__button--active');
  currentFilter = clickedButtonElement.id;

  renderCallback(getFilteredPhotos());
};

const initFilters = (loadedPhotos, callback) => {
  photos = loadedPhotos;
  discussedPhotos = getDiscussedPhotos(loadedPhotos);
  renderCallback = callback;

  imgFiltersElement.classList.remove('img-filters--inactive');
  imgFiltersFormElement.addEventListener('click', onFiltersFormClick);
};

export { initFilters };
