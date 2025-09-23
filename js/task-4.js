const formEl = document.querySelector('.login-form');

formEl.addEventListener('submit', onFormSubmit);

function onFormSubmit(evt) {
  evt.preventDefault();

  const email = evt.currentTarget.elements.email.value.trim();
  const password = evt.currentTarget.elements.password.value.trim();

  if (!email || !password) return alert('All form fields must be filled in');

  const userData = {
    email,
    password,
  };
  evt.currentTarget.reset();
  console.log(userData);
}