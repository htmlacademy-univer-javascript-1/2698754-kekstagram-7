import { openBigPhoto } from './big-photo.js';

const pictureTemplate = document.querySelector('#picture').content.querySelector('.picture');
const picturesContainer = document.querySelector('.pictures');

let currentPhotos = [];

const clearPhotos = () => {
  const pictures = picturesContainer.querySelectorAll('.picture');
  pictures.forEach((picture) => picture.remove());
};

const createPictureElement = (photo) => {
  const { id, url, description, likes, comments } = photo;
  const pictureElement = pictureTemplate.cloneNode(true);

  pictureElement.dataset.pictureId = id;
  pictureElement.querySelector('.picture__img').src = url;
  pictureElement.querySelector('.picture__img').alt = description;
  pictureElement.querySelector('.picture__likes').textContent = likes;
  pictureElement.querySelector('.picture__comments').textContent = comments.length;

  return pictureElement;
};

const onPicturesContainerClick = (evt) => {
  const thumbnail = evt.target.closest('.picture');

  if (!thumbnail) {
    return;
  }

  evt.preventDefault();
  const pictureId = Number(thumbnail.dataset.pictureId);
  const photo = currentPhotos.find((item) => item.id === pictureId);

  if (photo) {
    openBigPhoto(photo);
  }
};

const renderPhotos = (photos) => {
  currentPhotos = photos;
  clearPhotos();

  const listFragment = document.createDocumentFragment();
  photos.forEach((photo) => {
    listFragment.appendChild(createPictureElement(photo));
  });

  picturesContainer.appendChild(listFragment);
};

picturesContainer.addEventListener('click', onPicturesContainerClick);

export { renderPhotos };

