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
let renderCallback = null;

const getRandomPhotos = (items) => {
  const copy = items.slice();

  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }

  return copy.slice(0, RANDOM_PHOTOS_COUNT);
};

const getDiscussedPhotos = (items) =>
  items.slice().sort((firstItem, secondItem) => secondItem.comments.length - firstItem.comments.length);

const getFilteredPhotos = () => {
  switch (currentFilter) {
    case FilterType.RANDOM:
      return getRandomPhotos(photos);
    case FilterType.DISCUSSED:
      return getDiscussedPhotos(photos);
    default:
      return photos.slice();
  }
};

const onFiltersFormClick = (evt) => {
  const clickedButton = evt.target.closest('.img-filters__button');

  if (!clickedButton || clickedButton.id === currentFilter) {
    return;
  }

  const activeButton = imgFiltersFormElement.querySelector('.img-filters__button--active');
  if (activeButton) {
    activeButton.classList.remove('img-filters__button--active');
  }

  clickedButton.classList.add('img-filters__button--active');
  currentFilter = clickedButton.id;

  if (renderCallback) {
    renderCallback(getFilteredPhotos());
  }
};

const initFilters = (loadedPhotos, callback) => {
  photos = loadedPhotos.slice();
  renderCallback = callback;

  imgFiltersElement.classList.remove('img-filters--inactive');
  imgFiltersFormElement.addEventListener('click', onFiltersFormClick);
};

export { initFilters };
