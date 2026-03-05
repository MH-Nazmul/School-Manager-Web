// Main JavaScript file for frontend logic

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', async function() {
    // Set current year in footer
    document.getElementById('current-year').textContent = new Date().getFullYear();
    
    // Load all data
    await loadSchoolSettings();
    await loadGalleryImages();
    await loadNotices();
    
    // Setup contact form
    setupContactForm();
    
    // Check for URL parameters (success/error messages)
    checkUrlParameters();
});

// Load school settings and update page
async function loadSchoolSettings() {
    const settings = await fetchSchoolSettings();
    
    if (settings) {
        // Update page title
        const schoolName = settings.school_name || 'Your School Name';
        document.getElementById('page-title').textContent = `${schoolName} - School Management System`;
        
        // Update home section
        document.getElementById('school-name').textContent = schoolName;
        document.getElementById('school-tagline').textContent = settings.tag_line || 'Brief description of the school goes here.';
        
        // Update about section
        document.getElementById('about-text').textContent = settings.about_text || 'Detailed information about the school, its history, mission, and values.';
        
        // Update footer
        document.getElementById('footer-school-name').textContent = schoolName;
        document.getElementById('footer-address').textContent = settings.address || 'Your School Address';
        
        // Update background image
        if (settings.background_image) {
            const bgUrl = getImageUrl(null, 'background', settings.background_image);
            document.body.style.background = `url('${bgUrl}') no-repeat center center fixed`;
            document.body.style.backgroundSize = 'cover';
        }
        
        // Update logo image
        if (settings.logo_image) {
            const logoUrl = getImageUrl(null, 'logo', settings.logo_image);
            document.getElementById('school-logo').src = logoUrl;
        }
    } else {
        // Use default values if settings couldn't be loaded
        console.warn('Could not load school settings, using defaults');
        document.getElementById('school-name').textContent = 'Your School Name';
        document.getElementById('school-tagline').textContent = 'Brief description of the school goes here.';
        document.getElementById('about-text').textContent = 'Detailed information about the school, its history, mission, and values.';
    }
}

// Load and display gallery images
async function loadGalleryImages() {
    const images = await fetchGalleryImages();
    const galleryContainer = document.getElementById('gallery-container');
    
    if (images && images.length > 0) {
        galleryContainer.innerHTML = '';
        images.forEach(image => {
            const img = document.createElement('img');
            // Assuming image has 'image_data' field with URL or base64
            img.src = getImageUrl(image.id, 'gallery', image.image_data || image.image_url);
            img.alt = 'Gallery Image';
            img.onclick = function() { openModal(this.src); };
            galleryContainer.appendChild(img);
        });
    } else {
        galleryContainer.innerHTML = '<p>No images available in the gallery.</p>';
    }
}

// Load and display notices
async function loadNotices() {
    const notices = await fetchNotices();
    const noticesContainer = document.getElementById('notices-container');
    
    if (notices && notices.length > 0) {
        noticesContainer.innerHTML = '';
        notices.forEach(notice => {
            const noticeDiv = document.createElement('div');
            noticeDiv.className = 'notice-item';
            noticeDiv.innerHTML = `
                <h4>${escapeHtml(notice.event_title)}</h4>
                <p>Date: ${escapeHtml(notice.event_date)}</p>
                <p>${escapeHtml(notice.event_description)}</p>
            `;
            noticesContainer.appendChild(noticeDiv);
        });
    } else {
        noticesContainer.innerHTML = '<div class="notice-item"><p>No notices available in the last month.</p></div>';
    }
}

// Setup contact form submission
function setupContactForm() {
    const form = document.getElementById('contact-form');
    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        const name = document.getElementById('name').value;
        const message = document.getElementById('message').value;
        
        // Basic validation
        if (!email || !name || !message) {
            showMessage('error', 'All fields are required.');
            return;
        }
        
        if (!validateEmail(email)) {
            showMessage('error', 'Invalid email address.');
            return;
        }
        
        // Disable submit button
        const submitBtn = form.querySelector('button[type="submit"]');
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
        
        // Submit the complaint
        const result = await submitComplaint(email, name, message);
        
        if (result.success) {
            showMessage('success', 'Thank you for your message! We will get back to you soon.');
            form.reset();
        } else {
            showMessage('error', 'Failed to send message. Please try again later.');
        }
        
        // Re-enable submit button
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send';
    });
}

// Show success or error message
function showMessage(type, message) {
    const messageDiv = document.getElementById('form-message');
    messageDiv.innerHTML = `<center><p class="${type}">${escapeHtml(message)}</p></center>`;
    
    // Auto-hide after 5 seconds
    setTimeout(() => {
        messageDiv.innerHTML = '';
    }, 5000);
}

// Check URL parameters for messages
function checkUrlParameters() {
    const urlParams = new URLSearchParams(window.location.search);
    
    if (urlParams.has('success')) {
        showMessage('success', urlParams.get('success'));
        // Clean URL
        window.history.replaceState({}, document.title, window.location.pathname);
    }
    
    if (urlParams.has('error')) {
        showMessage('error', urlParams.get('error'));
        // Clean URL
        window.history.replaceState({}, document.title, window.location.pathname);
    }
}

// Modal functions for image gallery
function openModal(src) {
    const modal = document.getElementById("imageModal");
    const modalImg = document.getElementById("modalImage");
    modal.style.display = "flex";
    modalImg.src = src;
}

function closeModal() {
    const modal = document.getElementById("imageModal");
    modal.style.display = "none";
}

// Close modal when clicking outside the image
document.getElementById("imageModal").addEventListener('click', function(event) {
    if (event.target === this) {
        closeModal();
    }
});

// Utility functions
function escapeHtml(text) {
    if (!text) return '';
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}
