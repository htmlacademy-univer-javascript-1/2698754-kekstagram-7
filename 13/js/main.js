import { renderPhotos } from './gallery.js';
import { getData } from './api.js';
import { showAlert, debounce } from './util.js';
import { initFilters } from './filters.js';
import './form.js';

getData()
  .then((photos) => {
    renderPhotos(photos);
    initFilters(photos, debounce(renderPhotos));
  })
  .catch((err) => {
    showAlert(err.message);
  });
