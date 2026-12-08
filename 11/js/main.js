import { renderPhotos } from './gallery.js';
import { getData } from './api.js';
import { showAlert } from './util.js';
import './form.js';

getData()
  .then((photos) => {
    renderPhotos(photos);
  })
  .catch((err) => {
    showAlert(err.message);
  });
