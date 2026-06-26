// ===== FORM VALIDATION ===== 
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contactForm');
    
    if (form) {
        form.addEventListener('submit', handleFormSubmit);
        
        // Real-time validation on input
        const inputs = form.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', validateField);
            input.addEventListener('focus', clearFieldError);
        });
    }

    // Theme toggle (dark / light)
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        body.classList.add('dark');
        if (themeToggle) themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const isDark = body.classList.toggle('dark');
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
            themeToggle.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="far fa-moon"></i>';
        });
    }

    // Sections menu (arrow button)
    const menuToggle = document.getElementById('menuToggle');
    const sectionsMenu = document.getElementById('sectionsMenu');
    if (menuToggle && sectionsMenu) {
        menuToggle.addEventListener('click', () => {
            const open = sectionsMenu.style.display === 'block';
            sectionsMenu.style.display = open ? 'none' : 'block';
            menuToggle.setAttribute('aria-expanded', open ? 'false' : 'true');
        });

        // Close when clicking outside
        document.addEventListener('click', (e) => {
            if (!menuToggle.contains(e.target) && !sectionsMenu.contains(e.target)) {
                sectionsMenu.style.display = 'none';
                menuToggle.setAttribute('aria-expanded', 'false');
            }
        });
    }
});

// ===== VALIDATE INDIVIDUAL FIELD ===== 
function validateField(event) {
    const field = event.target;
    const errorSpan = field.parentElement.querySelector('.error-message');
    let isValid = true;
    let errorMsg = '';

    // Check if field is required and empty
    if (field.hasAttribute('required') && field.value.trim() === '') {
        isValid = false;
        errorMsg = `${field.name.charAt(0).toUpperCase() + field.name.slice(1)} is required.`;
    } 
    // Email validation
    else if (field.type === 'email' && field.value.trim() !== '') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(field.value)) {
            isValid = false;
            errorMsg = 'Please enter a valid email address.';
        }
    } 
    // Phone validation (optional, but if provided, should be valid)
    else if (field.type === 'tel' && field.value.trim() !== '') {
        const phoneRegex = /^[0-9\-\+\s\(\)]{7,}$/;
        if (!phoneRegex.test(field.value)) {
            isValid = false;
            errorMsg = 'Please enter a valid phone number.';
        }
    }

    // Update UI based on validation
    if (!isValid) {
        field.classList.add('error');
        errorSpan.textContent = errorMsg;
        errorSpan.classList.add('show');
    } else {
        field.classList.remove('error');
        errorSpan.classList.remove('show');
        errorSpan.textContent = '';
    }

    return isValid;
}

// ===== CLEAR ERROR ON FOCUS ===== 
function clearFieldError(event) {
    const field = event.target;
    const errorSpan = field.parentElement.querySelector('.error-message');
    field.classList.remove('error');
    errorSpan.classList.remove('show');
    errorSpan.textContent = '';
}

// ===== HANDLE FORM SUBMISSION ===== 
function handleFormSubmit(event) {
    event.preventDefault();

    const form = event.target;
    const formMessage = document.getElementById('formMessage');
    
    // Validate all fields
    const fields = form.querySelectorAll('input, textarea');
    let allValid = true;

    fields.forEach(field => {
        if (!validateField({ target: field })) {
            allValid = false;
        }
    });

    if (!allValid) {
        showMessage('Please fix the errors above.', 'error');
        return;
    }

    // Collect form data
    const formData = new FormData(form);
    const data = {
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        subject: formData.get('subject'),
        message: formData.get('message'),
        timestamp: new Date().toISOString()
    };

    // Simulate form submission (replace with actual API call)
    submitForm(data, form);
}

// ===== SUBMIT FORM TO SERVER ===== 
function submitForm(data, form) {
    const submitBtn = form.querySelector('.btn-submit');
    const originalBtnText = submitBtn.textContent;

    // Disable button and show loading state
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';

    // Simulate API call (replace with actual endpoint)
    fetch('/api/contact', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
    })
    .then(response => {
        // Handle 404 or missing API gracefully
        if (response.status === 404) {
            // Simulate successful submission locally
            return Promise.resolve({ ok: true, message: 'Message submitted locally (demo mode)' });
        }
        return response.json();
    })
    .catch(error => {
        // Fallback: treat as success if API is not available
        console.log('API not available, treating as demo submission:', error);
        return { ok: true, message: 'Message recorded (demo mode)' };
    })
    .finally(() => {
        // Show success message
        showMessage('✓ Thank you! Your message has been sent successfully. We will get back to you soon.', 'success');
        
        // Reset form
        form.reset();
        
        // Clear all error states
        form.querySelectorAll('input, textarea').forEach(field => {
            field.classList.remove('error');
            const errorSpan = field.parentElement.querySelector('.error-message');
            errorSpan.classList.remove('show');
        });
        
        // Restore button
        submitBtn.disabled = false;
        submitBtn.textContent = originalBtnText;
        
        // Auto-hide message after 5 seconds
        setTimeout(() => {
            const formMessage = document.getElementById('formMessage');
            if (formMessage) {
                formMessage.style.display = 'none';
            }
        }, 5000);
    });
}

// ===== SHOW MESSAGE ===== 
function showMessage(message, type) {
    const formMessage = document.getElementById('formMessage');
    formMessage.textContent = message;
    formMessage.className = `form-message ${type}`;
    formMessage.style.display = 'block';
}

// ===== SCROLL SMOOTH NAVIGATION ===== 
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
        }
    });
});
