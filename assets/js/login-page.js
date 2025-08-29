
// Live validation for login form
document.addEventListener('DOMContentLoaded', function() {
	const form = document.getElementById('loginForm');
	if (!form) return;
	const email = document.getElementById('loginEmail');
	const password = document.getElementById('loginPassword');

	function validateEmail() {
		const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		if (!re.test(email.value.trim())) {
			email.classList.add('is-invalid');
			return false;
		} else {
			email.classList.remove('is-invalid');
			email.classList.add('is-valid');
			return true;
		}
	}
	function validatePassword() {
		if (password.value.length < 6) {
			password.classList.add('is-invalid');
			return false;
		} else {
			password.classList.remove('is-invalid');
			password.classList.add('is-valid');
			return true;
		}
	}
	email.addEventListener('input', validateEmail);
	password.addEventListener('input', validatePassword);
	form.addEventListener('submit', function(e) {
		let valid = validateEmail() & validatePassword();
		if (!valid) {
			e.preventDefault();
		}
	});
});
