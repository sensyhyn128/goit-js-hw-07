const form = document.querySelector('.login-form');

function handleSubmit(event) {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const email = formData.get('email');
  const password = formData.get('password');
  if (!email.trim() || !password.trim()) {
    alert('All form fields must be filled in');
  } else {
    console.log({ email, password });
    event.currentTarget.reset();
  }
}

form.addEventListener('submit', handleSubmit);
