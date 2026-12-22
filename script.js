/*
 (FARHANA WELLBEING FOUNDATION
 WEBSITE JAVASCRIPT)

 This file controls the interactive features of
 the website.

 Features:
 1. Mobile navigation
 2. Gallery filtering
 3. Image lightbox
 4. Video gallery
 5. Contact form
 6. Automatic copyright year
*/

// 1. SELECT HTML ELEMENTS

// Navigation elements
const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');

// Gallery elements
const galleryCards = [...document.querySelectorAll('.gallery-card')];
const galleryFilters = [...document.querySelectorAll('.filter')];

// Lightbox elements
const lightbox = document.getElementById('lightbox');
const lightboxImage = lightbox.querySelector('img');

// Video gallery elements
const videoGrid = document.getElementById('videoGrid');
const videoHeading = document.querySelector('.video-heading');

// Contact form
const contactForm = document.getElementById('contactForm');

// 2. AUTOMATIC COPYRIGHT YEAR

function updateCopyrightYear() {
    document.getElementById('year').textContent =
        new Date().getFullYear();
}

// 3. MOBILE NAVIGATION

function toggleMobileNavigation() {
    const isOpen = navigation.classList.toggle('open');

    menuToggle.setAttribute(
        'aria-expanded',
        String(isOpen)
    );

    menuToggle.setAttribute(
        'aria-label',
        isOpen ? 'Close navigation' : 'Open navigation'
    );
}

function closeMobileNavigation() {
    navigation.classList.remove('open');

    menuToggle.setAttribute(
        'aria-expanded',
        'false'
    );

    menuToggle.setAttribute(
        'aria-label',
        'Open navigation'
    );
}

// 4. GALLERY FILTERING

function filterGallery(selectedFilter) {
    galleryFilters.forEach((filterButton) => {
        filterButton.classList.toggle(
            'active',
            filterButton === selectedFilter
        );
    });

    const category = selectedFilter.dataset.filter;

    galleryCards.forEach((card) => {
        const matchesCategory =
            category === 'all' ||
            card.dataset.category === category;

        card.hidden =
            category === 'videos' || !matchesCategory;
    });

    if (category === 'videos') {
        videoHeading.scrollIntoView({
            behavior: 'smooth',
            block: 'center'
        });
    }
}

// 5. IMAGE LIGHTBOX

function openLightbox(galleryCard) {
    const thumbnail = galleryCard.querySelector('img');

    lightboxImage.src = galleryCard.dataset.full;
    lightboxImage.alt = thumbnail.alt;

    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
}

function closeLightbox() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');

    lightboxImage.src = '';
}

// 6. VIDEO GALLERY

function renderVideoGallery() {
    const videoFiles = [
        ['community-outreach-01.mp4', 'Community activity highlight'],
        ['community-outreach-02.mp4', 'Volunteer and outreach moments'],
        ['community-outreach-03.mp4', 'Community programme footage'],
        ['community-outreach-04.mp4', 'Environmental activity'],
        ['community-outreach-05.mp4', 'Foundation field activity'],
        ['community-outreach-06.mp4', 'Community engagement'],
        ['community-outreach-07.mp4', 'Outreach in action'],
        ['community-outreach-08.mp4', 'Foundation activity highlight'],
        ['community-outreach-09.mp4', 'Community moments'],
        ['community-outreach-10.mp4', 'Volunteer activity']
    ];

    videoFiles.forEach(([fileName, title], index) => {
        const card = document.createElement('article');

        card.className = 'video-card';

        const video = document.createElement('video');

        video.controls = true;
        video.preload = 'metadata';
        video.playsInline = true;

        video.poster =
            `assets/posters/video-${String(index + 1).padStart(2, '0')}.jpg`;

        const source = document.createElement('source');

        source.src = `assets/videos/${fileName}`;
        source.type = 'video/mp4';

        video.appendChild(source);

        const caption = document.createElement('p');

        caption.textContent = title;

        card.append(video, caption);

        videoGrid.appendChild(card);
    });
}

// 7. CONTACT FORM
// CONTACT FORM EMAIL DELIVERY

async function handleContactFormSubmit(event) {

    event.preventDefault();

    if (!contactForm.reportValidity()) {
        return;
    }

    const formData = new FormData(contactForm);

    const statusMessage =
        contactForm.querySelector('.form-status');

    const submitButton =
        contactForm.querySelector('button[type="submit"]');

    const originalButtonHTML = submitButton.innerHTML;

    // Prevent multiple submissions
    submitButton.disabled = true;
    submitButton.querySelector('.button-text').textContent = 'Sending...';

    statusMessage.textContent = 'Sending your enquiry...';

    const emailData = {

        name: formData.get('name'),

        email: formData.get('email'),

        reason: formData.get('reason'),

        message: formData.get('message'),

        _replyto: formData.get('email'),

        _subject:
            `Website enquiry: ${formData.get('reason')}`,

        _template: 'table',

        _honey: formData.get('_honey')

    };

    try {

        const response = await fetch(
            'https://formsubmit.co/ajax/farhanawellbeingfoundation@gmail.com',
            {
                method: 'POST',

                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },

                body: JSON.stringify(emailData)
            }
        );

        const result = await response.json();

        if (!response.ok || result.success !== true &&
            result.success !== 'true') {

            throw new Error(
                result.message || 'Unable to send your enquiry.'
            );

        }

        statusMessage.textContent =
            'Your message has been sent successfully. Thank you for contacting Farhana Wellbeing Foundation!';

        contactForm.reset();

    } catch (error) {

        console.error('Email submission error:', error);

        statusMessage.textContent =
            'We could not send your message. Please try again or email farhanawellbeingfoundation@gmail.com directly.';

    } finally {

        submitButton.disabled = false;
        submitButton.innerHTML = originalButtonHTML;

    }

}


// 2. ANIMATED IMPACT COUNTERS

function animateImpactCounters() {

    const impactSection = document.querySelector('.impact-numbers');

    if (!impactSection) return;

    const counters = impactSection.querySelectorAll('.impact-number');
    const impactCards = impactSection.querySelectorAll('.impact-item');

    const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches;

    function startCounter(counter) {

        const target = Number(counter.dataset.target);
        const suffix = counter.dataset.suffix || '';

        if (!Number.isFinite(target)) return;

        if (reducedMotion) {
            counter.textContent = target.toLocaleString() + suffix;
            return;
        }

        const duration = 1800;
        const startTime = performance.now();

        function updateCounter(currentTime) {

            const progress = Math.min(
                (currentTime - startTime) / duration,
                1
            );

            // Smooth ease-out animation
            const easedProgress = 1 - Math.pow(1 - progress, 3);

            const currentValue = Math.floor(
                easedProgress * target
            );

            counter.textContent =
                currentValue.toLocaleString() + suffix;

            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent =
                    target.toLocaleString() + suffix;
            }
        }

        requestAnimationFrame(updateCounter);
    }

    // Start numbers from zero before they become visible
    counters.forEach((counter) => {
        counter.textContent = '0' + (counter.dataset.suffix || '');
    });

    function revealImpact() {

        impactCards.forEach((card) => {
            card.classList.add('is-visible');
        });

        counters.forEach(startCounter);
    }

    // Check whether the browser supports IntersectionObserver
    if (!('IntersectionObserver' in window)) {
        revealImpact();
        return;
    }

    const observer = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                revealImpact();

                // Run the animation only once
                observer.disconnect();
            }

        });

    }, {
        threshold: 0.25
    });

    observer.observe(impactSection);
}

// 8. INITIALISE WEBSITE

function initialiseWebsite() {
    updateCopyrightYear();

    // Start animated impact numbers
    animateImpactCounters();


    menuToggle.addEventListener(
        'click',
        toggleMobileNavigation
    );

    navigation.querySelectorAll('a').forEach((link) => {
        link.addEventListener(
            'click',
            closeMobileNavigation
        );
    });

    galleryFilters.forEach((filterButton) => {
        filterButton.addEventListener(
            'click',
            () => filterGallery(filterButton)
        );
    });

    galleryCards.forEach((card) => {
        card.addEventListener(
            'click',
            () => openLightbox(card)
        );
    });

    lightbox
        .querySelector('.lightbox-close')
        .addEventListener('click', closeLightbox);

    lightbox.addEventListener('click', (event) => {
        if (event.target === lightbox) {
            closeLightbox();
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            closeLightbox();
        }
    });

    renderVideoGallery();

    contactForm.addEventListener(
        'submit',
        handleContactFormSubmit
    );
}

// 9. START THE WEBSITE

document.addEventListener(
    'DOMContentLoaded',
    initialiseWebsite
);