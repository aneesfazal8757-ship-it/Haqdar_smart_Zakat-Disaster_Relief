// Mobile menu
document.documentElement.classList.add('js');
const toggle = document.querySelector('.nav-toggle');
const menu = document.querySelector('.nav-menu');
toggle.addEventListener('click', () => {
  toggle.setAttribute('aria-expanded', menu.classList.toggle('open'));
});

// Login / signup: demo redirect until a backend exists.
// This keeps passwords and CNIC numbers out of the page address.
const authForm = document.querySelector('form[data-next]');
if (authForm) {
  const pass = authForm.querySelector('[name="password"]');
  const confirmPass = authForm.querySelector('[name="confirm_password"]');
  if (confirmPass) {
    const check = () => confirmPass.setCustomValidity(
      confirmPass.value === pass.value ? '' : 'Passwords do not match');
    pass.addEventListener('input', check);
    confirmPass.addEventListener('input', check);
  }
  authForm.addEventListener('submit', e => {
    e.preventDefault();
    location.href = authForm.dataset.next;
  });
}
