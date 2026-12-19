import { previewElement, initScale, resetScale } from './scale.js';
import { initEffects, resetEffects } from './effect.js';
import { sendData } from './api.js';
import { isEscapeKey } from './util.js';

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

const ErrorPriority = {
  INVALID_COUNT: 3,
  NOT_UNIQUE: 2,
  INVALID_PATTERN: 1,
};

const formElement = document.querySelector('.img-upload__form');
const overlayElement = formElement.querySelector('.img-upload__overlay');
const cancelButtonElement = formElement.querySelector('.img-upload__cancel');
const fileInputElement = formElement.querySelector('.img-upload__input');
const hashtagInputElement = formElement.querySelector('.text__hashtags');
const commentInputElement = formElement.querySelector('.text__description');
const submitButtonElement = formElement.querySelector('.img-upload__submit');
const effectPreviewElements = formElement.querySelectorAll('.effects__preview');
const successTemplateElement = document.querySelector('#success').content.querySelector('.success');
const errorTemplateElement = document.querySelector('#error').content.querySelector('.error');

let modalListenersController = new AbortController();

const pristine = new Pristine(formElement, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextClass: 'img-upload__field-wrapper--error',
});

const normalizeTags = (tagString) => tagString
  .trim()
  .split(/\s+/)
  .filter((tag) => tag.length > 0);

const hasValidTags = (value) => normalizeTags(value).every((tag) => VALID_SYMBOLS.test(tag));

const hasValidCount = (value) => normalizeTags(value).length <= MAX_HASHTAG_COUNT;

const hasUniqueTags = (value) => {
  const lowerCaseTags = normalizeTags(value.toLowerCase());
  return lowerCaseTags.length === new Set(lowerCaseTags).size;
};

const hasValidComment = (value) => value.length <= MAX_COMMENT_LENGTH;

const blockSubmitButton = () => {
  submitButtonElement.disabled = true;
  submitButtonElement.textContent = SubmitButtonText.SENDING;
};

const unblockSubmitButton = () => {
  submitButtonElement.disabled = false;
  submitButtonElement.textContent = SubmitButtonText.IDLE;
};

const showMessage = (templateElement, buttonSelector) => {
  const messageElement = templateElement.cloneNode(true);
  const closeButtonElement = messageElement.querySelector(buttonSelector);
  const controller = new AbortController();
  const { signal } = controller;

  const closeMessage = () => {
    controller.abort();
    messageElement.remove();
  };

  const onCloseButtonClick = () => closeMessage();

  const onMessageKeydown = (evt) => {
    if (isEscapeKey(evt)) {
      evt.preventDefault();
      evt.stopPropagation();
      closeMessage();
    }
  };

  const onDocumentClick = (evt) => {
    if (evt.target === messageElement) {
      closeMessage();
    }
  };

  closeButtonElement.addEventListener('click', onCloseButtonClick, { signal });
  document.addEventListener('keydown', onMessageKeydown, { capture: true, signal });
  document.addEventListener('click', onDocumentClick, { signal });

  document.body.append(messageElement);
};

const loadUserPhoto = () => {
  const file = fileInputElement.files[0];

  if (!file) {
    return;
  }

  const fileName = file.name.toLowerCase();
  const isImage = FILE_TYPES.some((type) => fileName.endsWith(type));

  if (isImage) {
    const url = URL.createObjectURL(file);
    previewElement.src = url;
    effectPreviewElements.forEach((effectPreviewElement) => {
      effectPreviewElement.style.backgroundImage = `url(${url})`;
    });
  }
};


const hideModal = () => {
  formElement.reset();
  resetScale();
  resetEffects();
  pristine.reset();
  overlayElement.classList.add('hidden');
  document.body.classList.remove('modal-open');
  modalListenersController.abort();
};

const isTextFieldFocused = () =>
  document.activeElement === hashtagInputElement || document.activeElement === commentInputElement;

const onDocumentKeydown = (evt) => {
  if (isEscapeKey(evt) && !isTextFieldFocused()) {
    evt.preventDefault();
    hideModal();
  }
};

const onCancelButtonClick = () => hideModal();

const onFormSubmit = (evt) => {
  evt.preventDefault();

  if (pristine.validate()) {
    blockSubmitButton();
    sendData(new FormData(evt.target))
      .then(() => {
        hideModal();
        showMessage(successTemplateElement, '.success__button');
      })
      .catch(() => {
        showMessage(errorTemplateElement, '.error__button');
      })
      .finally(unblockSubmitButton);
  }
};

const showModal = () => {
  pristine.reset();
  overlayElement.classList.remove('hidden');
  document.body.classList.add('modal-open');

  modalListenersController.abort();
  modalListenersController = new AbortController();
  const { signal } = modalListenersController;
  document.addEventListener('keydown', onDocumentKeydown, { signal });
  cancelButtonElement.addEventListener('click', onCancelButtonClick, { signal });
  formElement.addEventListener('submit', onFormSubmit, { signal });
  initScale(signal);
  initEffects(signal);
};


const onFileInputChange = () => {
  loadUserPhoto();
  showModal();
};

pristine.addValidator(hashtagInputElement, hasValidCount, ErrorText.INVALID_COUNT, ErrorPriority.INVALID_COUNT, true);
pristine.addValidator(hashtagInputElement, hasUniqueTags, ErrorText.NOT_UNIQUE, ErrorPriority.NOT_UNIQUE, true);
pristine.addValidator(hashtagInputElement, hasValidTags, ErrorText.INVALID_PATTERN, ErrorPriority.INVALID_PATTERN, true);
pristine.addValidator(commentInputElement, hasValidComment, ErrorText.INVALID_COMMENT);

fileInputElement.addEventListener('change', onFileInputChange);
