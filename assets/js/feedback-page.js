
// Live validation for feedback form
document.addEventListener('DOMContentLoaded', function() {
	const form = document.getElementById('feedbackForm');
	if (!form) return;
	const name = document.getElementById('fName');
	const rating = document.getElementById('fRating');
	const message = document.getElementById('fMessage');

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
	function validateRating() {
		const val = parseInt(rating.value, 10);
		if (isNaN(val) || val < 1 || val > 5) {
			rating.classList.add('is-invalid');
			return false;
		} else {
			rating.classList.remove('is-invalid');
			rating.classList.add('is-valid');
			return true;
		}
	}
	function validateMessage() {
		if (message.value.trim() === '') {
			message.classList.add('is-invalid');
			return false;
		} else {
			message.classList.remove('is-invalid');
			message.classList.add('is-valid');
			return true;
		}
	}
	name.addEventListener('input', validateName);
	rating.addEventListener('input', validateRating);
	message.addEventListener('input', validateMessage);
	form.addEventListener('submit', function(e) {
		let valid = validateName() & validateRating() & validateMessage();
		if (!valid) {
			e.preventDefault();
		}
	});
});
