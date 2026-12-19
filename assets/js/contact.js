/*
	Contact form: sends messages to Formspree without leaving the page.

	- With a Formspree endpoint in the form's action, the message is posted with fetch()
	  and a success or error message is shown under the button.
	- While the action still contains YOUR_FORM_ID, the form opens the visitor's email app
	  with the message filled in, addressed to data-fallback-email.
	- Without JavaScript, the browser posts the form to Formspree directly.
*/

(function() {

	var form = document.getElementById('contact-form');

	if (!form || !window.fetch || !window.FormData)
		return;

	var status = form.querySelector('.form-status'),
		button = form.querySelector('button[type="submit"]'),
		fallbackEmail = form.getAttribute('data-fallback-email'),
		configured = form.getAttribute('action').indexOf('YOUR_FORM_ID') === -1;

	function setStatus(message, type) {
		status.textContent = message;
		status.className = 'form-status' + (type ? ' ' + type : '');
	}

	function directEmailHint() {
		return fallbackEmail ? ' You can also email me directly at ' + fallbackEmail + '.' : '';
	}

	function openEmailApp() {
		var name = form.elements.name.value.trim(),
			email = form.elements.email.value.trim(),
			message = form.elements.message.value.trim();

		window.location.href = 'mailto:' + fallbackEmail
			+ '?subject=' + encodeURIComponent('Message from ' + name)
			+ '&body=' + encodeURIComponent(message + '\n\n' + name + ' <' + email + '>');

		setStatus('Opening your email app\u2026 If nothing happens, email me at ' + fallbackEmail + '.');
	}

	form.addEventListener('submit', function(event) {

		event.preventDefault();

		// Honeypot filled in: almost certainly a bot. Pretend it worked.
			if (form.elements._gotcha.value) {
				form.reset();
				setStatus('Thanks! Your message has been sent.', 'success');
				return;
			}

		// No endpoint configured yet.
			if (!configured) {
				openEmailApp();
				return;
			}

		button.disabled = true;
		setStatus('Sending\u2026');

		fetch(form.action, {
			method: 'POST',
			body: new FormData(form),
			headers: { 'Accept': 'application/json' }
		})
			.then(function(response) {
				return response.json()
					.catch(function() { return {}; })
					.then(function(data) {
						if (response.ok) {
							form.reset();
							setStatus('Thanks! Your message has been sent. I\'ll get back to you soon.', 'success');
						}
						else {
							var detail = (data.errors || []).map(function(e) { return e.message; }).join(' ');
							setStatus((detail || 'Sorry, your message could not be sent.') + directEmailHint(), 'error');
						}
					});
			})
			.catch(function() {
				setStatus('Sorry, there was a network problem sending your message.' + directEmailHint(), 'error');
			})
			.then(function() {
				button.disabled = false;
			});

	});

})();
