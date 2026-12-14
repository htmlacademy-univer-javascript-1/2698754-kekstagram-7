import { resetScale } from './scale.js';
import { resetEffects } from './effect.js';
import { sendData } from './api.js';

const MAX_HASHTAG_COUNT = 5;
const MAX_COMMENT_LENGTH = 140;
const VALID_SYMBOLS = /^#[a-zа-яё0-9]{1,19}$/i;
const FILE_TYPES = ['jpg', 'jpeg', 'png'];

const SubmitButtonText = {
  IDLE: 'Опубликовать',
  SENDING: 'Публикую...',
};

const ErrorText = {
  INVALID_COUNT: `Максимум ${MAX_HASHTAG_COUNT} хэш-тегов`,
  NOT_UNIQUE: 'Хэш-теги должны быть уникальными',
  INVALID_PATTERN: 'Неправильный хэш-тег',
  INVALID_COMMENT: `Длина комментария не может составлять больше ${MAX_COMMENT_LENGTH} символов`,
};

const body = document.body;
const form = document.querySelector('.img-upload__form');
const overlay = form.querySelector('.img-upload__overlay');
const cancelButton = form.querySelector('.img-upload__cancel');
const fileField = form.querySelector('.img-upload__input');
const hashtagField = form.querySelector('.text__hashtags');
const commentField = form.querySelector('.text__description');
const submitButton = form.querySelector('.img-upload__submit');
const photoPreview = form.querySelector('.img-upload__preview img');
const effectsPreviews = form.querySelectorAll('.effects__preview');

const pristine = new Pristine(form, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextClass: 'img-upload__field-wrapper--error',
});

const normalizeTags = (tagString) => tagString
  .trim()
  .split(/\s+/)
  .filter((tag) => Boolean(tag.length));

const hasValidTags = (value) => normalizeTags(value).every((tag) => VALID_SYMBOLS.test(tag));

const hasValidCount = (value) => normalizeTags(value).length <= MAX_HASHTAG_COUNT;

const hasUniqueTags = (value) => {
  const lowerCaseTags = normalizeTags(value).map((tag) => tag.toLowerCase());
  return lowerCaseTags.length === new Set(lowerCaseTags).size;
};

const hasValidComment = (value) => value.length <= MAX_COMMENT_LENGTH;

const blockSubmitButton = () => {
  submitButton.disabled = true;
  submitButton.textContent = SubmitButtonText.SENDING;
};

const unblockSubmitButton = () => {
  submitButton.disabled = false;
  submitButton.textContent = SubmitButtonText.IDLE;
};

const showMessage = (templateId, buttonClass) => {
  const template = document.querySelector(`#${templateId}`);
  const message = template.content.cloneNode(true).firstElementChild;
  const closeButton = message.querySelector(buttonClass);
  let isClosed = false;

  const closeMessage = () => {
    if (isClosed) {
      return;
    }

    isClosed = true;
    document.removeEventListener('keydown', onMessageKeydown, true);
    document.removeEventListener('click', onMessageOutsideClick);
    message.remove();
  };

  function onMessageKeydown(evt) {
    if (evt.key === 'Escape') {
      evt.preventDefault();
      evt.stopPropagation();
      closeMessage();
    }
  }

  function onMessageOutsideClick(evt) {
    if (evt.target === message) {
      closeMessage();
    }
  }

  closeButton.addEventListener('click', closeMessage);
  document.addEventListener('keydown', onMessageKeydown, true);
  document.addEventListener('click', onMessageOutsideClick);

  body.append(message);
};

const loadUserPhoto = () => {
  const file = fileField.files[0];

  if (!file) {
    return;
  }

  const fileName = file.name.toLowerCase();
  const matches = FILE_TYPES.some((type) => fileName.endsWith(type));

  if (matches) {
    const url = URL.createObjectURL(file);
    photoPreview.src = url;
    effectsPreviews.forEach((preview) => {
      preview.style.backgroundImage = `url(${url})`;
    });
  }
};


const showModal = () => {
  overlay.classList.remove('hidden');
  body.classList.add('modal-open');
  document.addEventListener('keydown', onDocumentKeydown);
};

const hideModal = () => {
  form.reset();
  resetScale();
  resetEffects();
  pristine.reset();
  overlay.classList.add('hidden');
  body.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);
};

const isTextFieldFocused = () =>
  document.activeElement === hashtagField || document.activeElement === commentField;

function onDocumentKeydown(evt) {
  if (evt.key === 'Escape' && !isTextFieldFocused()) {
    evt.preventDefault();
    hideModal();
  }
}

const onCancelButtonClick = () => hideModal();

const onFileInputChange = () => {
  loadUserPhoto();
  showModal();
};

const onFormReset = () => {
  resetScale();
  resetEffects();
  pristine.reset();
};

const onFormSubmit = (evt) => {
  evt.preventDefault();

  if (pristine.validate()) {
    blockSubmitButton();
    sendData(new FormData(evt.target))
      .then(() => {
        hideModal();
        showMessage('success', '.success__button');
      })
      .catch(() => {
        showMessage('error', '.error__button');
      })
      .finally(unblockSubmitButton);
  }
};

pristine.addValidator(hashtagField, hasValidCount, ErrorText.INVALID_COUNT, 3, true);
pristine.addValidator(hashtagField, hasUniqueTags, ErrorText.NOT_UNIQUE, 2, true);
pristine.addValidator(hashtagField, hasValidTags, ErrorText.INVALID_PATTERN, 1, true);
pristine.addValidator(commentField, hasValidComment, ErrorText.INVALID_COMMENT);

fileField.addEventListener('change', onFileInputChange);
cancelButton.addEventListener('click', onCancelButtonClick);
form.addEventListener('reset', onFormReset);
form.addEventListener('submit', onFormSubmit);


