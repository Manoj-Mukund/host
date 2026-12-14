document.addEventListener('submit', (event) => {
  const form = event.target;
  if (!(form instanceof HTMLFormElement)) return;

  const username = form.querySelector('#doctorID');
  const password = form.querySelector('input[type="password"]');

  if (username?.value && password?.value) {
    console.info('Login form submitted with both fields populated'+username+':'+password);
  }
}, true);
