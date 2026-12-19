import { isEscapeKey } from './util.js';

const COMMENTS_STEP = 5;
const AVATAR_SIZE = 35;

const bigPhotoElement = document.querySelector('.big-picture');
const bigPhotoImgElement = bigPhotoElement.querySelector('.big-picture__img img');
const bigPhotoCloseElement = bigPhotoElement.querySelector('.big-picture__cancel');
const socialCaptionElement = bigPhotoElement.querySelector('.social__caption');
const socialCommentsElement = bigPhotoElement.querySelector('.social__comments');
const shownCommentsCountElement = bigPhotoElement.querySelector('.social__comment-shown-count');
const totalCommentsCountElement = bigPhotoElement.querySelector('.social__comment-total-count');
const likesCountElement = bigPhotoElement.querySelector('.likes-count');
const commentsLoaderElement = bigPhotoElement.querySelector('.comments-loader');

let currentComments = [];
let commentsShown = 0;
let listenersController = new AbortController();

const createComment = ({ avatar, name, message }) => {
  const avatarElement = document.createElement('img');
  avatarElement.classList.add('social__picture');
  avatarElement.src = avatar;
  avatarElement.alt = name;
  avatarElement.width = AVATAR_SIZE;
  avatarElement.height = AVATAR_SIZE;

  const commentElement = document.createElement('li');
  commentElement.classList.add('social__comment');

  const textElement = document.createElement('p');
  textElement.classList.add('social__text');
  textElement.textContent = message;

  commentElement.append(avatarElement, textElement);
  return commentElement;
};

const renderComments = () => {
  const comments = currentComments.slice(commentsShown, commentsShown + COMMENTS_STEP);
  socialCommentsElement.append(...comments.map(createComment));
  commentsShown += comments.length;
  commentsLoaderElement.classList.toggle('hidden', commentsShown === currentComments.length);
  shownCommentsCountElement.textContent = commentsShown;
  totalCommentsCountElement.textContent = currentComments.length;
};

const onCommentsLoaderClick = () => renderComments();

const closeBigPhoto = () => {
  bigPhotoElement.classList.add('hidden');
  document.body.classList.remove('modal-open');
  listenersController.abort();
};

const onBigPhotoCloseClick = () => closeBigPhoto();

const onDocumentKeydown = (evt) => {
  if (isEscapeKey(evt)) {
    evt.preventDefault();
    closeBigPhoto();
  }
};

const openBigPhoto = (photo) => {
  bigPhotoElement.classList.remove('hidden');
  document.body.classList.add('modal-open');

  listenersController.abort();
  listenersController = new AbortController();
  const { signal } = listenersController;
  document.addEventListener('keydown', onDocumentKeydown, { signal });
  bigPhotoCloseElement.addEventListener('click', onBigPhotoCloseClick, { signal });
  commentsLoaderElement.addEventListener('click', onCommentsLoaderClick, { signal });

  socialCaptionElement.textContent = photo.description;
  bigPhotoImgElement.src = photo.url;
  bigPhotoImgElement.alt = photo.description;
  likesCountElement.textContent = photo.likes;

  currentComments = photo.comments;
  commentsShown = 0;
  socialCommentsElement.innerHTML = '';
  renderComments();
};

export { openBigPhoto };
