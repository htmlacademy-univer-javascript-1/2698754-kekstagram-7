const ALERT_SHOW_TIME = 5000;
const DEBOUNCE_DELAY = 500;

const isEscapeKey = (evt) => evt.key === 'Escape';

const showAlert = (message) => {
  const alertElement = document.createElement('div');
  alertElement.classList.add('data-error');
  alertElement.textContent = message;
  document.body.append(alertElement);

  setTimeout(() => alertElement.remove(), ALERT_SHOW_TIME);
};

const debounce = (callback, timeoutDelay = DEBOUNCE_DELAY) => {
  let timeoutId;

  return (...rest) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => callback.apply(this, rest), timeoutDelay);
  };
};

export { isEscapeKey, showAlert, debounce };

