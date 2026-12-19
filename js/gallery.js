import { openBigPhoto } from './big-photo.js';

const pictureTemplateElement = document.querySelector('#picture').content.querySelector('.picture');
const picturesContainerElement = document.querySelector('.pictures');

let currentPhotos = [];

const clearPhotos = () => {
  const pictureElements = picturesContainerElement.querySelectorAll('.picture');
  pictureElements.forEach((pictureElement) => pictureElement.remove());
};

const createPictureElement = (photo) => {
  const { id, url, description, likes, comments } = photo;
  const pictureElement = pictureTemplateElement.cloneNode(true);

  pictureElement.dataset.pictureId = id;
  const imageElement = pictureElement.querySelector('.picture__img');
  imageElement.src = url;
  imageElement.alt = description;
  pictureElement.querySelector('.picture__likes').textContent = likes;
  pictureElement.querySelector('.picture__comments').textContent = comments.length;

  return pictureElement;
};

const onPicturesContainerClick = (evt) => {
  const thumbnailElement = evt.target.closest('.picture');

  if (!thumbnailElement) {
    return;
  }

  evt.preventDefault();
  const pictureId = Number(thumbnailElement.dataset.pictureId);
  const photo = currentPhotos.find((item) => item.id === pictureId);

  openBigPhoto(photo);
};

const renderPhotos = (photos) => {
  currentPhotos = photos;
  clearPhotos();

  const listFragment = document.createDocumentFragment();
  photos.forEach((photo) => {
    listFragment.append(createPictureElement(photo));
  });

  picturesContainerElement.append(listFragment);
};

picturesContainerElement.addEventListener('click', onPicturesContainerClick);

export { renderPhotos };

