const ALERT_SHOW_TIME = 5000;
const DEBOUNCE_DELAY = 500;

const isEscapeKey = (evt) => evt.key === 'Escape';

const showAlert = (message) => {
  const dataErrorTemplate = document.querySelector('#data-error');

  if (dataErrorTemplate) {
    const dataErrorElement = dataErrorTemplate.content.querySelector('.data-error').cloneNode(true);
    if (message) {
      const title = dataErrorElement.querySelector('.data-error__title');
      if (title) {
        title.textContent = message;
      }
    }
    document.body.append(dataErrorElement);

    setTimeout(() => {
      dataErrorElement.remove();
    }, ALERT_SHOW_TIME);
    return;
  }

  const alertContainer = document.createElement('div');
  alertContainer.style.zIndex = '100';
  alertContainer.style.position = 'absolute';
  alertContainer.style.left = '0';
  alertContainer.style.top = '0';
  alertContainer.style.right = '0';
  alertContainer.style.padding = '10px 3px';
  alertContainer.style.fontSize = '30px';
  alertContainer.style.textAlign = 'center';
  alertContainer.style.backgroundColor = 'red';
  alertContainer.textContent = message;

  document.body.append(alertContainer);

  setTimeout(() => {
    alertContainer.remove();
  }, ALERT_SHOW_TIME);
};

const debounce = (callback, timeoutDelay = DEBOUNCE_DELAY) => {
  let timeoutId;

  return (...rest) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => callback.apply(this, rest), timeoutDelay);
  };
};

export { isEscapeKey, showAlert, debounce };

