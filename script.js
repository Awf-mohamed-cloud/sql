document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const form = e.target;
    const submitBtn = document.getElementById('submitBtn');
    const formContainer = document.getElementById('contact-form-container');
    const successContainer = document.getElementById('success-container');
    const successMsg = document.getElementById('success-msg');
    
    // Show loading state
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;
    submitBtn.querySelector('span').textContent = 'Sending...';

    const data = {
        name: document.getElementById('contact-name').value,
        email: document.getElementById('contact-email').value,
        message: document.getElementById('contact-message').value
    };

    console.log("data ", JSON.stringify(data))

    fetch('/save', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    })
    .then(response => {
        if (response.ok) {
            return response.json();
        }
        throw new Error('Could not save contact message.');
    })
    .then(data => {
        // Animate transition to success
        formContainer.classList.add('fade-out');
        setTimeout(() => {
            formContainer.classList.add('hidden');
            successContainer.classList.remove('hidden');
            successContainer.classList.add('fade-in');
            successMsg.textContent = `Thank you, ${data.name}! Your message has been saved successfully to our database.`;
        }, 300);
    })
    .catch(error => {
        console.error('Error:', error);
        alert('Something went wrong. Please check your connection and try again.');
    })
    .finally(() => {
        submitBtn.classList.remove('loading');
        submitBtn.disabled = false;
        submitBtn.querySelector('span').textContent = 'Send Message';
    });
});

document.getElementById('resetBtn').addEventListener('click', function() {
    const form = document.getElementById('contactForm');
    const formContainer = document.getElementById('contact-form-container');
    const successContainer = document.getElementById('success-container');
    
    form.reset();
    
    successContainer.classList.add('fade-out');
    setTimeout(() => {
        successContainer.classList.add('hidden');
        successContainer.classList.remove('fade-out', 'fade-in');
        formContainer.classList.remove('hidden', 'fade-out');
        formContainer.classList.add('fade-in');
    }, 300);
});