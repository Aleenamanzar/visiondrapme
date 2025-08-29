
// Live validation for register form
document.addEventListener('DOMContentLoaded', function() {
	const form = document.getElementById('registerForm');
	if (!form) return;
	const name = document.getElementById('regName');
	const email = document.getElementById('regEmail');
	const password = document.getElementById('regPassword');

		function validateName() {
			const val = name.value.trim();
			const feedback = name.nextElementSibling;
			if (!/^[A-Za-z]{3,}$/.test(val)) {
				name.classList.add('is-invalid');
				if (feedback) feedback.textContent = 'Name must be at least 3 letters and only alphabets';
				return false;
			} else {
				name.classList.remove('is-invalid');
				name.classList.add('is-valid');
				if (feedback) feedback.textContent = '';
				return true;
			}
		}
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
	name.addEventListener('input', validateName);
	email.addEventListener('input', validateEmail);
	password.addEventListener('input', validatePassword);
	form.addEventListener('submit', function(e) {
		let valid = validateName() & validateEmail() & validatePassword();
		if (!valid) {
			e.preventDefault();
		}
	});
});
