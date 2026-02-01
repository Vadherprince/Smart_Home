document.addEventListener('DOMContentLoaded', function() {
    initCategoryFilter();
    initFormValidation();
    initTestimonialSlider();
    initFAQToggle();
    initMobileMenu();
    
    if (document.getElementById('serviceType')) {
        document.getElementById('serviceType').addEventListener('change', updateServiceDetails);
    }
});

function toggleMenu() {
    const navLinks = document.querySelector('.nav-links');
    navLinks.classList.toggle('show');
}

function initMobileMenu() {
    document.addEventListener('click', function(e) {
        const navLinks = document.querySelector('.nav-links');
        const hamburger = document.querySelector('.hamburger');
        
        if (!navLinks.contains(e.target) && !hamburger.contains(e.target)) {
            navLinks.classList.remove('show');
        }
    });
}

// ==================== CATEGORY FILTER ====================
function initCategoryFilter() {
    const categoryBtns = document.querySelectorAll('.category-btn');
    
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            categoryBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            const category = this.getAttribute('data-category') || 'all';
            filterCategory(category);
        });
    });
}

function filterCategory(category) {
    const serviceCards = document.querySelectorAll('.service-card.detailed');
    
    serviceCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        
        if (category === 'all' || cardCategory === category) {
            card.style.display = 'block';
            
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 100);
        } else {
            card.style.display = 'none';
        }
    });
}

// FORM VALIDATION
function initFormValidation() {
    const today = new Date().toISOString().split('T')[0];
    const dateInput = document.getElementById('preferredDate');
    if (dateInput) {
        dateInput.setAttribute('min', today);
        dateInput.value = today;
    }
}

function validateContactForm(event) {
    event.preventDefault();
    
    const name = document.getElementById('contactName').value.trim();
    const email = document.getElementById('contactEmail').value.trim();
    const message = document.getElementById('contactMessage').value.trim();
    const errorDiv = document.getElementById('contactError');
    const successDiv = document.getElementById('contactSuccess');
    
    errorDiv.style.display = 'none';
    successDiv.style.display = 'none';
    
    // Validation
    if (!name || !email || !message) {
        showError('Please fill in all required fields', errorDiv);
        return false;
    }
    
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        showError('Please enter a valid email address', errorDiv);
        return false;
    }
    
    // Save to localStorage
    const formData = {
        name,
        email,
        phone: document.getElementById('contactPhone').value.trim(),
        subject: document.getElementById('contactSubject').value,
        message,
        date: new Date().toLocaleString()
    };
    
    let contacts = JSON.parse(localStorage.getItem('contactForms')) || [];
    contacts.push(formData);
    localStorage.setItem('contactForms', JSON.stringify(contacts));
    
    showSuccess('Thank you for your message! We will get back to you soon.', successDiv);
    
    document.getElementById('contactForm').reset();
    
    return false;
}

function validateBookingForm(event) {
    event.preventDefault();
    
    const serviceType = document.getElementById('serviceType').value;
    const fullName = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const address = document.getElementById('address').value.trim();
    const date = document.getElementById('preferredDate').value;
    const time = document.getElementById('preferredTime').value;
    const description = document.getElementById('serviceDescription').value.trim();
    const terms = document.getElementById('terms').checked;
    
    const errorDiv = document.getElementById('errorMessage');
    const successDiv = document.getElementById('successMessage');
    
    errorDiv.style.display = 'none';
    successDiv.style.display = 'none';
    
    if (!serviceType || !fullName || !email || !phone || !address || !date || !time || !description) {
        showError('Please fill in all required fields', errorDiv);
        return false;
    }
    
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        showError('Please enter a valid email address', errorDiv);
        return false;
    }
    
    const phonePattern = /^[0-9+\s\-()]{10,}$/;
    if (!phonePattern.test(phone)) {
        showError('Please enter a valid phone number', errorDiv);
        return false;
    }
    
    if (!terms) {
        showError('Please agree to the terms and conditions', errorDiv);
        return false;
    }
    
    // Save booking to localStorage
    const bookingData = {
        serviceType,
        fullName,
        email,
        phone,
        address,
        date,
        time,
        description,
        emergency: document.getElementById('emergency').checked,
        timestamp: new Date().toLocaleString()
    };
    
    let bookings = JSON.parse(localStorage.getItem('bookings')) || [];
    bookings.push(bookingData);
    localStorage.setItem('bookings', JSON.stringify(bookings));
    
    showSuccess('Booking request submitted successfully! We will contact you within 2 hours to confirm your appointment.', successDiv);
    
    return false;
}

function showError(message, element) {
    element.textContent = message;
    element.style.display = 'block';
}

function showSuccess(message, element) {
    element.textContent = message;
    element.style.display = 'block';
}

// TESTIMONIAL SLIDER
let currentTestimonial = 0;
const testimonials = document.querySelectorAll('.testimonial-card');

function initTestimonialSlider() {
    if (testimonials.length === 0) return;
    
    testimonials[0].classList.add('active');
    
    setInterval(() => {
        changeTestimonial(1);
    }, 5000);
}

function changeTestimonial(direction) {
    testimonials[currentTestimonial].classList.remove('active');
    
    currentTestimonial = (currentTestimonial + direction + testimonials.length) % testimonials.length;

    testimonials[currentTestimonial].classList.add('active');
}

// SERVICE SUMMARY - UPDATED WITH INDIAN RUPEES & PRICING PAGE VALUES
function updateServiceDetails() {
    const serviceType = document.getElementById('serviceType').value;
    const summaryService = document.getElementById('summaryService');
    const summaryPrice = document.getElementById('summaryPrice');
    const summaryDuration = document.getElementById('summaryDuration');
    
    if (!serviceType) {
        summaryService.textContent = '-';
        summaryPrice.textContent = '-';
        summaryDuration.textContent = '-';
        return;
    }
    
    // UPDATED: All prices converted to Indian Rupees (₹) matching pricing page
    const serviceInfo = {
        plumbing: { 
            name: 'Plumbing Services', 
            price: '₹6,999', 
            duration: '1-hour minimum' 
        },
        electrical: { 
            name: 'Electrical Work', 
            price: '₹8,999', 
            duration: '2-hour minimum' 
        },
        ac: { 
            name: 'AC Repair & Maintenance', 
            price: '₹9,999', 
            duration: '2-hour minimum' 
        },
        cleaning: { 
            name: 'Home Cleaning', 
            price: '₹4,999', 
            duration: '3-hour minimum' 
        },
        security: { 
            name: 'Home Security', 
            price: '₹14,999', 
            duration: '4-hour minimum' 
        },
        automation: { 
            name: 'Home Automation', 
            price: '₹19,999', 
            duration: '5-hour minimum' 
        }
    };
    
    const info = serviceInfo[serviceType];
    summaryService.textContent = info.name;
    summaryPrice.textContent = info.price;  // Now shows Indian Rupees
    summaryDuration.textContent = info.duration;
}

function toggleEmergency() {
    const emergency = document.getElementById('emergency');
    const summaryArrival = document.getElementById('summaryArrival');
    
    if (emergency.checked) {
        summaryArrival.textContent = 'Within 2 hours';
    } else {
        summaryArrival.textContent = 'Within 24 hours';
    }
}

// FAQ TOGGLE 
function initFAQToggle() {
    const faqItems = document.querySelectorAll('.faq-item h3');
    
    faqItems.forEach(item => {
        item.addEventListener('click', function() {
            const content = this.nextElementSibling;
            const isOpen = content.style.display === 'block';
            
            document.querySelectorAll('.faq-item p').forEach(p => {
                p.style.display = 'none';
            });
            
            if (!isOpen) {
                content.style.display = 'block';
            }
        });
    });
}

// SMOOTH SCROLL TO SECTION 
function scrollToSection(targetId) {
    const targetElement = document.querySelector(targetId);
    
    if (targetElement) {
        const navLinks = document.querySelector('.nav-links');
        navLinks.classList.remove('show');
        
        targetElement.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
        
        targetElement.style.boxShadow = '0 0 30px rgba(59, 130, 246, 0.5)';
        
        setTimeout(() => {
            targetElement.style.boxShadow = '';
        }, 2000);
    }
}

// CATEGORY FILTER WITH SCROLL
function filterCategory(category) {
    const serviceCards = document.querySelectorAll('.service-card.detailed');
    const categoryBtns = document.querySelectorAll('.category-btn');
    
    categoryBtns.forEach(btn => btn.classList.remove('active'));
    
    event.target.classList.add('active');
    
    serviceCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        
        if (category === 'all' || cardCategory === category) {
            card.style.display = 'block';
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 100);
        } else {
            card.style.display = 'none';
        }
    });
    
    // Scroll to section if specific category selected
    if (category !== 'all') {
        const targetSection = document.getElementById(category);
        if (targetSection) {
            setTimeout(() => {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                targetSection.style.boxShadow = '0 0 30px rgba(59, 130, 246, 0.5)';
                setTimeout(() => {
                    targetSection.style.boxShadow = '';
                }, 2000);
            }, 300);
        }
    }
}

// NAVIGATION LINKS CLICK HANDLER 
document.addEventListener('DOMContentLoaded', function() {
    const categoryBtns = document.querySelectorAll('.category-btn');
    
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            const targetId = this.getAttribute('data-target');
            
            if (targetId) {
                const category = this.getAttribute('onclick').match(/'([^']+)'/)[1];
                filterCategory(category);
                
                setTimeout(() => {
                    scrollToSection(targetId);
                }, 400);
            } else {
                filterCategory('all');
            }
        });
    });
    
    const serviceLinks = document.querySelectorAll('.card-link');
    serviceLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const href = this.getAttribute('href');
            const sectionId = href.split('#')[1];
            
            if (sectionId) {
                scrollToSection('#' + sectionId);
            }
        });
    });
});

// NAVBAR SCROLL EFFECT
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        if (window.scrollY > 100) {
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.2)';
            navbar.style.background = 'linear-gradient(135deg, #0f172a, #1e293b)';
        } else {
            navbar.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
            navbar.style.background = 'linear-gradient(135deg, #0f172a, #1e293b)';
        }
    }
});

// ANIMATIONS ON SCROLL 
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements with fade-in animation
document.querySelectorAll('.service-card, .feature-item, .team-member, .testimonial-card, .pricing-card, .additional-card, .faq-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ==================== PREVENT LAYOUT SHIFT ON LINK CLICK ====================
document.addEventListener('DOMContentLoaded', function() {
    // Prevent layout shift when clicking on phone/email links
    const contactLinks = document.querySelectorAll('a[href^="tel:"], a[href^="mailto:"]');
    
    contactLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Prevent default behavior that causes layout shift
            e.preventDefault();
            
            // Open the link in a new way
            if (this.href.startsWith('tel:')) {
                window.location.href = this.href;
            } else if (this.href.startsWith('mailto:')) {
                window.location.href = this.href;
            }
        });
    });
    
    // Fix navbar positioning on scroll
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (navbar) {
            navbar.style.position = 'sticky';
            navbar.style.top = '0';
        }
    });
});