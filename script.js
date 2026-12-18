/*
==================================================
 FARHANA WELLBEING FOUNDATION
 WEBSITE JAVASCRIPT
==================================================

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


// ================================================
// 1. SELECT HTML ELEMENTS
// ================================================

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


// ================================================
// 2. AUTOMATIC COPYRIGHT YEAR
// ================================================

/*
This function automatically displays the current year
in the website footer.

There is no need to manually update the year.
*/

function updateCopyrightYear() {

    document.getElementById('year').textContent =
        new Date().getFullYear();

}


// ================================================
// 3. MOBILE NAVIGATION
// ================================================

/*
This function opens and closes the mobile navigation
when a visitor clicks the hamburger menu.
*/

function toggleMobileNavigation() {

    const isOpen = navigation.classList.toggle('open');

    // Update accessibility information
    menuToggle.setAttribute(
        'aria-expanded',
        String(isOpen)
    );

    // Change the button label
    menuToggle.setAttribute(
        'aria-label',
        isOpen ? 'Close navigation' : 'Open navigation'
    );

}


/*
This function closes the mobile navigation
after a visitor clicks any navigation link.
*/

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


// ================================================
// 4. GALLERY FILTERING
// ================================================

/*
This function filters gallery photographs.

For example:
- All moments displays every photograph.
- Tree planting displays planting photographs.
- Community displays community photographs.
- Volunteers displays volunteer photographs.
- Videos scrolls down to the video section.
*/

function filterGallery(selectedFilter) {

    // Remove active class from all filter buttons
    galleryFilters.forEach((filterButton) => {

        filterButton.classList.toggle(
            'active',
            filterButton === selectedFilter
        );

    });

    // Get the category selected by the visitor
    const category = selectedFilter.dataset.filter;

    // Display only photographs matching the category
    galleryCards.forEach((card) => {

        const matchesCategory =
            category === 'all' ||
            card.dataset.category === category;

        card.hidden =
            category === 'videos' || !matchesCategory;

    });

    // Scroll to videos when the Videos filter is selected
    if (category === 'videos') {

        videoHeading.scrollIntoView({
            behavior: 'smooth',
            block: 'center'
        });

    }

}


// ================================================
// 5. IMAGE LIGHTBOX
// ================================================

/*
This function opens a photograph in a large
full-screen view when a visitor clicks it.
*/

function openLightbox(galleryCard) {

    const thumbnail = galleryCard.querySelector('img');

    // Load the full-size photograph
    lightboxImage.src = galleryCard.dataset.full;

    // Use the thumbnail description as image alt text
    lightboxImage.alt = thumbnail.alt;

    // Display the lightbox
    lightbox.classList.add('open');

    lightbox.setAttribute('aria-hidden', 'false');

}


/*
This function closes the full-screen image viewer
and clears the displayed image.
*/

function closeLightbox() {

    lightbox.classList.remove('open');

    lightbox.setAttribute('aria-hidden', 'true');

    lightboxImage.src = '';

}


// ================================================
// 6. VIDEO GALLERY
// ================================================

/*
This function creates video cards automatically.

Instead of manually writing HTML for every video,
we store the video filenames and descriptions in
an array and generate the cards using JavaScript.
*/

function renderVideoGallery() {

    // Video filenames and their descriptions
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


    // Loop through every video
    videoFiles.forEach(([fileName, title], index) => {

        // Create a video card
        const card = document.createElement('article');

        card.className = 'video-card';


        // Create the video element
        const video = document.createElement('video');

        video.controls = true;

        video.preload = 'metadata';

        video.playsInline = true;


        // Add a video poster image
        video.poster =
            `assets/posters/video-${String(index + 1).padStart(2, '0')}.jpg`;


        // Create the video source
        const source = document.createElement('source');

        source.src = `assets/videos/${fileName}`;

        source.type = 'video/mp4';


        // Attach the source to the video element
        video.appendChild(source);


        // Create the video description
        const caption = document.createElement('p');

        caption.textContent = title;


        // Add video and caption to the card
        card.append(video, caption);


        // Add the card to the video gallery
        videoGrid.appendChild(card);

    });

}


// ================================================
// 7. CONTACT FORM
// ================================================

/*
This function validates the contact form.

After successful validation, it prepares an email
using the visitor's information.

IMPORTANT:
Add the foundation's official email address
before publishing the website.
*/

function handleContactFormSubmit(event) {

    // Stop the browser from refreshing the page
    event.preventDefault();


    // Check whether all required fields are completed
    if (!contactForm.reportValidity()) {

        return;

    }


    // Insert the foundation's official email here
    const foundationEmail = '';

    // Example:
    // const foundationEmail = 'hello@example.org';


    // Collect the visitor's information
    const formData = new FormData(contactForm);


    // Prepare the email subject
    const subject = encodeURIComponent(
        `Website enquiry: ${formData.get('reason')}`
    );


    // Prepare the email message
    const message = encodeURIComponent(

        `Name: ${formData.get('name')}\n` +

        `Email: ${formData.get('email')}\n` +

        `Enquiry: ${formData.get('reason')}\n\n` +

        `${formData.get('message')}`

    );


    // Get the form status element
    const statusMessage =
        contactForm.querySelector('.form-status');


    // Check whether an official email has been provided
    if (!foundationEmail) {

        statusMessage.textContent =
            'Your details are valid. Add the foundation’s official email in script.js to enable message delivery.';

        return;

    }


    // Open the visitor's default email application
    window.location.href =
        `mailto:${foundationEmail}?subject=${subject}&body=${message}`;


    // Inform the visitor
    statusMessage.textContent =
        'Opening your email application…';

}


// ================================================
// 8. INITIALISE WEBSITE
// ================================================

/*
This function connects all JavaScript functions
to their corresponding HTML elements.

It runs once the HTML document has loaded.
*/

function initialiseWebsite() {


    // Update the copyright year
    updateCopyrightYear();


    // Mobile navigation event
    menuToggle.addEventListener(
        'click',
        toggleMobileNavigation
    );


    // Close mobile menu after clicking a navigation link
    navigation.querySelectorAll('a').forEach((link) => {

        link.addEventListener(
            'click',
            closeMobileNavigation
        );

    });


    // Connect gallery filter buttons
    galleryFilters.forEach((filterButton) => {

        filterButton.addEventListener(
            'click',
            () => filterGallery(filterButton)
        );

    });


    // Open photographs when clicked
    galleryCards.forEach((card) => {

        card.addEventListener(
            'click',
            () => openLightbox(card)
        );

    });


    // Close lightbox using its close button
    lightbox
        .querySelector('.lightbox-close')
        .addEventListener('click', closeLightbox);


    // Close lightbox when clicking outside the photograph
    lightbox.addEventListener('click', (event) => {

        if (event.target === lightbox) {

            closeLightbox();

        }

    });


    // Close lightbox using the Escape key
    document.addEventListener('keydown', (event) => {

        if (event.key === 'Escape') {

            closeLightbox();

        }

    });


    // Generate the video gallery
    renderVideoGallery();


    // Connect contact form submission
    contactForm.addEventListener(
        'submit',
        handleContactFormSubmit
    );

}


// ================================================
// 9. START THE WEBSITE
// ================================================

/*
Wait until the HTML document is ready before
running the website's interactive functions.
*/

document.addEventListener(
    'DOMContentLoaded',
    initialiseWebsite
);