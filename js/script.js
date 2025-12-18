// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Hamburger menu toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    
    const spans = hamburger.querySelectorAll('span');
    spans[0].style.transform = navMenu.classList.contains('active') ? 'rotate(45deg) translate(5px, 5px)' : 'none';
    spans[1].style.opacity = navMenu.classList.contains('active') ? '0' : '1';
    spans[2].style.transform = navMenu.classList.contains('active') ? 'rotate(-45deg) translate(7px, -6px)' : 'none';
});

// Close mobile menu when clicking a link
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const spans = hamburger.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    });
});

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#login' || href === '#register') {
            e.preventDefault();
            openModal(href.substring(1));
        } else if (href.startsWith('#')) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// Image slider
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');

function showSlide(n) {
    slides.forEach(slide => slide.classList.remove('active'));
    currentSlide = (n + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
}

function changeSlide(n) {
    showSlide(currentSlide + n);
    showNotification('📸', `Viewing slide ${currentSlide + 1} of ${slides.length}`);
}

// Auto slide
setInterval(() => {
    showSlide(currentSlide + 1);
}, 5000);

// Explore Events Button Action
function exploreEvents() {
    const eventsSection = document.getElementById('events');
    eventsSection.scrollIntoView({ behavior: 'smooth' });
    
    // Highlight events section
    const eventCards = document.querySelectorAll('.event-card');
    eventCards.forEach((card, index) => {
        setTimeout(() => {
            card.style.transform = 'scale(1.05)';
            setTimeout(() => {
                card.style.transform = 'scale(1)';
            }, 300);
        }, index * 150);
    });
    
    showNotification('🎉', 'Explore our amazing upcoming events!');
}

// Show About Details
function showAboutDetails() {
    showNotification('ℹ️', 'ValueX Innovative - Your trusted event partner since 2015!');
    
    const aboutContent = document.querySelector('.about-content p');
    aboutContent.style.transform = 'scale(1.02)';
    aboutContent.style.transition = 'all 0.3s ease';
    setTimeout(() => {
        aboutContent.style.transform = 'scale(1)';
    }, 300);
}

// Service Selection
let selectedServices = [];

function selectService(serviceName) {
    const serviceCards = document.querySelectorAll('.service-card');
    let targetCard = null;
    
    serviceCards.forEach(card => {
        if (card.querySelector('h3').textContent === serviceName) {
            targetCard = card;
        }
    });
    
    if (targetCard) {
        if (targetCard.classList.contains('selected')) {
            targetCard.classList.remove('selected');
            targetCard.querySelector('.service-status').textContent = '';
            selectedServices = selectedServices.filter(s => s !== serviceName);
            showNotification('❌', `${serviceName} removed from selection`);
        } else {
            targetCard.classList.add('selected');
            targetCard.querySelector('.service-status').textContent = 'Selected';
            selectedServices.push(serviceName);
            showNotification('✅', `${serviceName} selected successfully!`);
        }
    }
}

// Event Booking with Actions
let bookedEvents = [];
let currentBookingDetails = null;

function bookEvent(eventName, eventId) {
    const eventCard = document.getElementById(`event-${eventId}`);
    const bookBtn = eventCard.querySelector('.book-btn');
    const cancelBtn = eventCard.querySelector('.cancel-btn');
    
    if (eventCard.classList.contains('booked')) {
        showNotification('⚠️', 'You have already booked this event!');
        return;
    }
    
    // Decrease seat count
    const seatsElement = eventCard.querySelector('.seats-count');
    let currentSeats = parseInt(seatsElement.textContent);
    
    if (currentSeats > 0) {
        currentSeats--;
        seatsElement.textContent = currentSeats;
        
        // Mark as booked
        eventCard.classList.add('booked');
        bookBtn.style.display = 'none';
        cancelBtn.style.display = 'inline-block';
        
        const bookingStatus = eventCard.querySelector('.booking-status');
        bookingStatus.textContent = '✓ Booking Confirmed';
        
        // Generate booking ID and date
        const bookingId = 'VX' + Date.now().toString().slice(-8);
        const bookingDate = new Date().toLocaleDateString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        });
        
        // Store booking
        const bookingDetails = {
            event: eventName,
            id: bookingId,
            eventId: eventId,
            date: bookingDate
        };
        
        bookedEvents.push(bookingDetails);
        currentBookingDetails = bookingDetails;
        
        // Show booking confirmation modal
        showBookingConfirmation(eventName, bookingId, bookingDate);
        
        showNotification('🎫', `${eventName} booked successfully!`);
    } else {
        showNotification('😔', 'Sorry! No seats available for this event.');
    }
}

// Show Booking Confirmation Modal
function showBookingConfirmation(eventName, bookingId, bookingDate) {
    const modal = document.getElementById('bookingModal');
    document.getElementById('bookedEvent').textContent = eventName;
    document.getElementById('bookingId').textContent = bookingId;
    document.getElementById('bookingDate').textContent = bookingDate;
    modal.classList.add('show');
}

// Cancel Booking from Event Card
function cancelBooking(eventName, eventId) {
    const booking = bookedEvents.find(b => b.eventId === eventId);
    
    if (booking) {
        showCancellationConfirmation(booking.event, booking.id);
        performCancellation(eventId);
    }
}

// Cancel Booking from Modal
function cancelBookingFromModal() {
    if (currentBookingDetails) {
        const eventId = currentBookingDetails.eventId;
        showCancellationConfirmation(currentBookingDetails.event, currentBookingDetails.id);
        performCancellation(eventId);
        closeModal('bookingModal');
    }
}

// Perform Cancellation
function performCancellation(eventId) {
    const eventCard = document.getElementById(`event-${eventId}`);
    const bookBtn = eventCard.querySelector('.book-btn');
    const cancelBtn = eventCard.querySelector('.cancel-btn');
    const seatsElement = eventCard.querySelector('.seats-count');
    const bookingStatus = eventCard.querySelector('.booking-status');
    
    // Increase seat count
    let currentSeats = parseInt(seatsElement.textContent);
    currentSeats++;
    seatsElement.textContent = currentSeats;
    
    // Remove booked status
    eventCard.classList.remove('booked');
    bookBtn.style.display = 'inline-block';
    cancelBtn.style.display = 'none';
    bookingStatus.textContent = '';
    
    // Remove from booked events
    bookedEvents = bookedEvents.filter(booking => booking.eventId !== eventId);
    currentBookingDetails = null;
}

// Show Cancellation Confirmation Modal
function showCancellationConfirmation(eventName, bookingId) {
    const modal = document.getElementById('cancellationModal');
    document.getElementById('cancelledEvent').textContent = eventName;
    document.getElementById('cancelledBookingId').textContent = bookingId;
    modal.classList.add('show');
    
    showNotification('✅', `${eventName} booking cancelled successfully!`);
}

// Modal functions
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('show');
        
        // Reset forms and success messages
        const form = modal.querySelector('form');
        const successDiv = modal.querySelector('.login-success, .register-success');
        
        if (form) form.style.display = 'block';
        if (successDiv) successDiv.classList.remove('show');
        
        showNotification('🔐', `Opening ${modalId} form...`);
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('show');
        
        // Reset forms
        const form = modal.querySelector('form');
        if (form) {
            form.reset();
            form.style.display = 'block';
        }
        
        // Hide success messages
        const successDivs = modal.querySelectorAll('.login-success, .register-success');
        successDivs.forEach(div => div.classList.remove('show'));
    }
}

function switchModal(closeId, openId) {
    closeModal(closeId);
    setTimeout(() => openModal(openId), 300);
}

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
        e.target.classList.remove('show');
    }
});

// Handle Login with Action
function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const form = document.getElementById('loginForm');
    const successDiv = document.getElementById('loginSuccess');
    
    // Hide form and show success message
    form.style.display = 'none';
    successDiv.classList.add('show');
    successDiv.querySelector('.user-greeting').textContent = `Welcome back, ${email.split('@')[0]}!`;
    
    showNotification('✅', `Login successful! Welcome back!`);
    
    // Close modal after 2 seconds
    setTimeout(() => {
        closeModal('login');
    }, 2500);
}

// Handle Register with Action
function handleRegister(e) {
    e.preventDefault();
    const name = document.getElementById('registerName').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('registerConfirm').value;
    
    if (password !== confirmPassword) {
        showNotification('❌', 'Passwords do not match!');
        return;
    }
    
    const form = document.getElementById('registerForm');
    const successDiv = document.getElementById('registerSuccess');
    
    // Hide form and show success message
    form.style.display = 'none';
    successDiv.classList.add('show');
    successDiv.querySelector('.welcome-message').textContent = `Welcome to ValueX, ${name}! Your account has been created successfully.`;
    
    showNotification('🎉', `Registration successful! Welcome, ${name}!`);
}

// After Registration Action
function afterRegister() {
    closeModal('register');
    const eventsSection = document.getElementById('events');
    eventsSection.scrollIntoView({ behavior: 'smooth' });
    showNotification('🚀', 'Start exploring our events now!');
}

// Handle Contact Form with Action
function handleSubmit(e) {
    e.preventDefault();
    const name = document.getElementById('contactName').value;
    const email = document.getElementById('contactEmail').value;
    const message = document.getElementById('contactMessage').value;
    
    const form = document.getElementById('contactForm');
    const successDiv = document.getElementById('contactSuccess');
    
    // Hide form and show success message
    form.style.display = 'none';
    successDiv.classList.add('show');
    
    showNotification('📧', `Thank you, ${name}! Your message has been sent successfully!`);
    
    // Reset after 4 seconds
    setTimeout(() => {
        form.reset();
        form.style.display = 'flex';
        successDiv.classList.remove('show');
    }, 4000);
}

// Enhanced Notification System
function showNotification(icon, message) {
    const notification = document.getElementById('notification');
    const iconElement = notification.querySelector('.notification-icon');
    const textElement = notification.querySelector('.notification-text');
    
    iconElement.textContent = icon;
    textElement.textContent = message;
    
    notification.classList.add('show');
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3500);
}

// Active nav link on scroll
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= sectionTop - 100) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe service and event cards
document.querySelectorAll('.service-card, .event-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'all 0.6s ease';
    observer.observe(card);
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    showSlide(0);
    showNotification('🎉', 'Welcome to ValueX Innovative! Book your perfect event today!');
    
    // Add pulse animation to Explore button
    const exploreBtn = document.querySelector('.hero-content .btn-primary');
    setInterval(() => {
        exploreBtn.style.animation = 'none';
        setTimeout(() => {
            exploreBtn.style.animation = 'pulse 1s ease';
        }, 10);
    }, 3000);
});

// Add pulse animation to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.05); }
    }
`;
document.head.appendChild(style);

// Gallery Modal Functions
const galleryImages = [
    {
        src: 'https://images.unsplash.com/photo-1505236858219-8359eb29e329?w=800',
        title: 'Corporate Conference 2024',
        desc: '500+ Attendees - A successful technology conference bringing together industry leaders and innovators.'
    },
    {
        src: 'https://images.unsplash.com/photo-1519167758481-83f29da8c2b3?w=800',
        title: 'Summer Music Festival',
        desc: '2000+ Attendees - An unforgettable music experience with top artists and amazing performances.'
    },
    {
        src: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800',
        title: 'Grand Wedding Ceremony',
        desc: '300+ Guests - A beautiful celebration of love with elegant décor and memorable moments.'
    },
    {
        src: 'https://images.unsplash.com/photo-1556125574-d7f27ec36a06?w=800',
        title: 'Tech Product Launch',
        desc: '400+ Attendees - Successful launch of innovative technology products with live demonstrations.'
    },
    {
        src: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800',
        title: 'Charity Gala Night',
        desc: '250+ Guests - A night of giving back with entertainment, fundraising, and community spirit.'
    },
    {
        src: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800',
        title: 'Annual Award Ceremony',
        desc: '600+ Attendees - Celebrating excellence and achievements across various industries.'
    }
];

let currentGalleryIndex = 0;

function openGalleryModal(index) {
    currentGalleryIndex = index;
    const modal = document.getElementById('galleryModal');
    const image = document.getElementById('galleryModalImage');
    const title = document.getElementById('galleryModalTitle');
    const desc = document.getElementById('galleryModalDesc');
    
    image.src = galleryImages[index].src;
    title.textContent = galleryImages[index].title;
    desc.textContent = galleryImages[index].desc;
    
    modal.classList.add('show');
    showNotification('🖼️', `Viewing: ${galleryImages[index].title}`);
}

function navigateGallery(direction) {
    currentGalleryIndex = (currentGalleryIndex + direction + galleryImages.length) % galleryImages.length;
    
    const image = document.getElementById('galleryModalImage');
    const title = document.getElementById('galleryModalTitle');
    const desc = document.getElementById('galleryModalDesc');
    
    // Add fade effect
    image.style.opacity = '0';
    setTimeout(() => {
        image.src = galleryImages[currentGalleryIndex].src;
        title.textContent = galleryImages[currentGalleryIndex].title;
        desc.textContent = galleryImages[currentGalleryIndex].desc;
        image.style.opacity = '1';
    }, 200);
    
    showNotification('🖼️', `${galleryImages[currentGalleryIndex].title}`);
}

// Social Media Click Handler
function socialClick(platform) {
    showNotification('🌐', `Opening ${platform}... Follow us for updates!`);
}