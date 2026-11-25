const button = document.querySelector('#change-message');
const message = document.querySelector('#message');

button.addEventListener('click', () => {
  message.textContent = 'JavaScript промени съдържанието на страницата!';
});
