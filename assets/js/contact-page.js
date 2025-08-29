// Initialize EmailJS (required for sending)
emailjs.init("haJhSVHOWtwyGDbIx");

// Live validation for contact form
document.addEventListener('DOMContentLoaded', function() {
	const form = document.getElementById('contactForm');
	if (!form) return;
	const name = document.getElementById('cName');
	const email = document.getElementById('cEmail');
	const message = document.getElementById('cMessage');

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
	email.addEventListener('input', validateEmail);
	message.addEventListener('input', validateMessage);
	form.addEventListener('submit', function(e) {
		let valid = validateName() & validateEmail() & validateMessage();
		const successMsg = document.getElementById('contactSuccess');
		const errorMsg = document.getElementById('contactError');
		if (!valid) {
			e.preventDefault();
			if (successMsg) successMsg.classList.add('d-none');
			if (errorMsg) errorMsg.classList.add('d-none');
		} else {
			e.preventDefault();
			// Send email using EmailJS
			emailjs.send("service_8np644h", "template_ejqhf7h", {
        from_name: name.value.trim(), // Sender's name
        from_email: email.value.trim(), // Sender's email
        message: message.value.trim() // Sender's message
      }, "haJhSVHOWtwyGDbIx")
      .then(function(response) {
        // Always send thank you email to the user after main email is sent
        emailjs.send("service_8np644h", "template_3b9q2pt", {
          to_name: name.value.trim(),
          to_email: email.value.trim(),
          website_name: "Drape Me.AI"
        }, "haJhSVHOWtwyGDbIx")
        .then(function(resp2) {
          // Thank you email sent to user successfully
        }, function(error2) {
          // Thank you email failed, but main email was sent
          console.warn('Thank you email failed to send:', error2);
        });
        if (successMsg) successMsg.classList.remove('d-none');
        if (errorMsg) errorMsg.classList.add('d-none');
        form.reset();
        name.classList.remove('is-valid');
        email.classList.remove('is-valid');
        message.classList.remove('is-valid');
      }, function(error) {
        if (successMsg) successMsg.classList.add('d-none');
        if (errorMsg) errorMsg.classList.remove('d-none');
        errorMsg.textContent = 'There was an error sending your message. Please try again.';
      });
		}
	});
	
});
