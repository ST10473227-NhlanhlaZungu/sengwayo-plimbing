// Main JavaScript file for Sengwayo Plumbing and Projects
document.addEventListener('DOMContentLoaded', function() {
    console.log('Sengwayo Plumbing - JavaScript initialized');
    
    // Initialize all functionality
    initMobileMenu();
    initImageGallery();
    initFormValidation();
    initServiceTabs();
    initSmoothScrolling();
    initAnimations();
    initMap();
});

// Mobile menu functionality
function initMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            this.classList.toggle('active');
            
            // Update aria-expanded attribute for accessibility
            const isExpanded = this.classList.contains('active');
            this.setAttribute('aria-expanded', isExpanded);
        });
        
        // Close menu when clicking on a link
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                menuToggle.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', 'false');
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            if (!navMenu.contains(event.target) && !menuToggle.contains(event.target)) {
                navMenu.classList.remove('active');
                menuToggle.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', 'false');
            }
        });
    }
}

// Image gallery with lightbox
function initImageGallery() {
    const galleryImages = document.querySelectorAll('.gallery-image');
    
    galleryImages.forEach(image => {
        image.style.cursor = 'pointer';
        image.addEventListener('click', function() {
            const imgSrc = this.src;
            const imgAlt = this.alt;
            
            // Create lightbox
            const lightbox = document.createElement('div');
            lightbox.className = 'lightbox';
            lightbox.style.display = 'flex';
            lightbox.setAttribute('role', 'dialog');
            lightbox.setAttribute('aria-label', 'Image preview');
            lightbox.innerHTML = `
                <div class="lightbox-content">
                    <button class="close" aria-label="Close image preview">&times;</button>
                    <img src="${imgSrc}" alt="${imgAlt}">
                    <div class="caption">${imgAlt}</div>
                </div>
            `;
            
            document.body.appendChild(lightbox);
            document.body.style.overflow = 'hidden'; // Prevent scrolling
            
            // Close lightbox
            const closeBtn = lightbox.querySelector('.close');
            closeBtn.addEventListener('click', function() {
                lightbox.remove();
                document.body.style.overflow = '';
            });
            
            lightbox.addEventListener('click', function(e) {
                if (e.target === lightbox) {
                    lightbox.remove();
                    document.body.style.overflow = '';
                }
            });
            
            // Close on escape key
            const closeOnEscape = function(e) {
                if (e.key === 'Escape') {
                    lightbox.remove();
                    document.body.style.overflow = '';
                    document.removeEventListener('keydown', closeOnEscape);
                }
            };
            document.addEventListener('keydown', closeOnEscape);
            
            // Focus management for accessibility
            closeBtn.focus();
        });
    });
}

// Form validation
function initFormValidation() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.setAttribute('novalidate', 'true'); // Disable HTML5 validation
        
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateForm(this)) {
                processForm(this);
            }
        });
        
        // Real-time validation
        const inputs = form.querySelectorAll('input, textarea, select');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });
            
            input.addEventListener('input', function() {
                clearFieldError(this);
            });
        });
    });
}

// Form validation logic
function validateForm(form) {
    let isValid = true;
    const requiredInputs = form.querySelectorAll('[required]');
    
    requiredInputs.forEach(input => {
        if (!validateField(input)) {
            isValid = false;
        }
    });
    
    return isValid;
}

function validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    
    // Clear previous errors
    clearFieldError(field);
    
    // Check required fields
    if (field.hasAttribute('required') && !value) {
        showFieldError(field, 'This field is required');
        isValid = false;
    }
    
    // Email validation
    if (field.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            showFieldError(field, 'Please enter a valid email address');
            isValid = false;
        }
    }
    
    // Phone validation
    if ((field.name === 'phone' || field.name === 'contact_phone') && value) {
        const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
        const cleanPhone = value.replace(/[\s\-\(\)]/g, '');
        if (!phoneRegex.test(cleanPhone)) {
            showFieldError(field, 'Please enter a valid phone number');
            isValid = false;
        }
    }
    
    // Text area minimum length
    if (field.type === 'textarea' && value.length < 10) {
        showFieldError(field, 'Please provide more details (minimum 10 characters)');
        isValid = false;
    }
    
    return isValid;
}

function showFieldError(field, message) {
    field.classList.add('error');
    field.setAttribute('aria-invalid', 'true');
    
    const errorElement = document.createElement('div');
    errorElement.className = 'field-error';
    errorElement.textContent = message;
    errorElement.id = `${field.id}-error`;
    
    field.setAttribute('aria-describedby', errorElement.id);
    field.parentNode.appendChild(errorElement);
}

function clearFieldError(field) {
    field.classList.remove('error');
    field.removeAttribute('aria-invalid');
    field.removeAttribute('aria-describedby');
    
    const existingError = field.parentNode.querySelector('.field-error');
    if (existingError) {
        existingError.remove();
    }
}

function processForm(form) {
    const submitButton = form.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    
    // Show loading state
    submitButton.textContent = 'Processing...';
    submitButton.disabled = true;
    submitButton.classList.add('loading');
    
    // Simulate form submission (replace with actual API call in production)
    setTimeout(() => {
        let message = 'Thank you for your message! We will contact you soon.';
        let messageType = 'success';
        
        // Custom messages for different forms
        if (form.id === 'enquiryForm') {
            const serviceType = form.querySelector('#service_type').value;
            switch(serviceType) {
                case 'emergency':
                    message = '🚨 Emergency service request received! We will call you within 30 minutes. Emergency call-out fee: R450.';
                    break;
                case 'installation':
                    message = '🔧 Installation enquiry received! We will provide a quote within 24 hours. Standard installation starts from R850.';
                    break;
                case 'maintenance':
                    message = '🛠️ Maintenance request received! Our technician will schedule a visit. Maintenance service starts from R350.';
                    break;
                case 'renovation':
                    message = '🏠 Renovation enquiry received! We will schedule a consultation. Renovations start from R15,000.';
                    break;
                default:
                    message = 'Thank you for your enquiry! We will contact you shortly with more information.';
            }
        } else if (form.id === 'contactForm') {
            const messageTypeSelect = form.querySelector('#message_type');
            if (messageTypeSelect) {
                const selectedType = messageTypeSelect.value;
                if (selectedType === 'emergency') {
                    message = '🚨 Emergency message received! We will contact you immediately. For urgent issues, call 079 123 4567.';
                }
            }
        }
        
        showFormMessage(form, message, messageType);
        form.reset();
        
        // Restore button
        submitButton.textContent = originalText;
        submitButton.disabled = false;
        submitButton.classList.remove('loading');
        
        // Scroll to top of form to show success message
        form.scrollIntoView({ behavior: 'smooth', block: 'start' });
        
    }, 2000);
}

function showFormMessage(form, message, type) {
    // Remove existing messages
    const existingMessages = form.querySelectorAll('.form-message');
    existingMessages.forEach(msg => msg.remove());
    
    // Create new message
    const messageElement = document.createElement('div');
    messageElement.className = `form-message ${type}`;
    messageElement.textContent = message;
    messageElement.setAttribute('role', 'alert');
    
    form.insertBefore(messageElement, form.firstChild);
    
    // Auto-remove after 8 seconds
    setTimeout(() => {
        if (messageElement.parentNode) {
            messageElement.remove();
        }
    }, 8000);
}

// Service tabs
function initServiceTabs() {
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabContents = document.querySelectorAll('.tab-content');
    
    if (tabButtons.length > 0) {
        tabButtons.forEach(button => {
            button.addEventListener('click', function() {
                // Remove active class from all buttons and contents
                tabButtons.forEach(btn => {
                    btn.classList.remove('active');
                    btn.setAttribute('aria-selected', 'false');
                });
                tabContents.forEach(content => {
                    content.classList.remove('active');
                    content.setAttribute('aria-hidden', 'true');
                });
                
                // Add active class to clicked button
                this.classList.add('active');
                this.setAttribute('aria-selected', 'true');
                
                // Show corresponding content
                const tabId = this.getAttribute('data-tab');
                const targetContent = document.getElementById(tabId);
                if (targetContent) {
                    targetContent.classList.add('active');
                    targetContent.setAttribute('aria-hidden', 'false');
                }
            });
        });
        
        // Set initial ARIA attributes
        tabButtons.forEach((button, index) => {
            button.setAttribute('role', 'tab');
            button.setAttribute('aria-selected', index === 0 ? 'true' : 'false');
            button.setAttribute('aria-controls', button.getAttribute('data-tab'));
        });
        
        tabContents.forEach((content, index) => {
            content.setAttribute('role', 'tabpanel');
            content.setAttribute('aria-hidden', index === 0 ? 'false' : 'true');
        });
    }
}

// Smooth scrolling
function initSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Skip if it's just "#"
            if (href === '#') return;
            
            const targetElement = document.querySelector(href);
            if (targetElement) {
                e.preventDefault();
                
                // Calculate header height for offset
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Update URL without jumping
                history.pushState(null, null, href);
            }
        });
    });
}

// Animations
function initAnimations() {
    // Add fade-in animation to elements
    const animateElements = document.querySelectorAll('.service-card, .team-member, .feature, .faq-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target); // Stop observing once animated
            }
        });
    }, { 
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    animateElements.forEach(el => {
        observer.observe(el);
    });
}

// Google Maps functionality
function initMap() {
    const mapContainers = document.querySelectorAll('.map-container');
    
    mapContainers.forEach(container => {
        // In a real implementation, you would initialize Google Maps here
        // For now, we'll create a styled placeholder
        
        const placeholder = container.querySelector('.map-placeholder');
        if (!placeholder) {
            container.innerHTML = `
                <div class="map-placeholder">
                    <i class="fas fa-map-marker-alt"></i>
                    <h3>Pretoria Service Area</h3>
                    <p>We cover all suburbs in and around Pretoria</p>
                    <div class="map-key">
                        <div class="key-item">
                            <span class="key-color primary"></span>
                            <span>Primary Service Area</span>
                        </div>
                        <div class="key-item">
                            <span class="key-color secondary"></span>
                            <span>Extended Service Area</span>
                        </div>
                    </div>
                    <p><small>Interactive map would be implemented with Google Maps API</small></p>
                </div>
            `;
        }
    });
}

// Utility function to set active navigation based on current page
function setActiveNavigation() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    navLinks.forEach(link => {
        const linkHref = link.getAttribute('href');
        if (linkHref === currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// Initialize active navigation when DOM is loaded
document.addEventListener('DOMContentLoaded', setActiveNavigation);

// Add loading state to all buttons with type submit
document.addEventListener('DOMContentLoaded', function() {
    const submitButtons = document.querySelectorAll('button[type="submit"]');
    submitButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Loading state is handled in processForm function
        });
    });
});

// Add keyboard navigation to tabs
document.addEventListener('keydown', function(e) {
    const activeTab = document.querySelector('.tab-button.active');
    if (activeTab && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
        const tabs = Array.from(document.querySelectorAll('.tab-button'));
        const currentIndex = tabs.indexOf(activeTab);
        let nextIndex;
        
        if (e.key === 'ArrowLeft') {
            nextIndex = currentIndex > 0 ? currentIndex - 1 : tabs.length - 1;
        } else {
            nextIndex = currentIndex < tabs.length - 1 ? currentIndex + 1 : 0;
        }
        
        tabs[nextIndex].click();
        tabs[nextIndex].focus();
        e.preventDefault();
    }
});

console.log('Sengwayo Plumbing - All JavaScript functionality loaded successfully');