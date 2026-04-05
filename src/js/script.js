// ================================================================
// COMPLETE STATIC PROFILE WEBSITE - JAVASCRIPT
// ================================================================

document.addEventListener('DOMContentLoaded', function () {
    initNavigation();
    initScrollAnimations();
    initMobileMenu();
    initSmoothScroll();
});

// ================================================================
// NAVIGATION
// ================================================================

function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    // Update active nav link on scroll
    window.addEventListener('scroll', function () {
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.style.color = 'var(--text-secondary)';
            if (link.getAttribute('href').slice(1) === current) {
                link.style.color = 'var(--accent)';
            }
        });
    });
}

// ================================================================
// SCROLL ANIMATIONS
// ================================================================

function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const elementsToAnimate = [
        ...document.querySelectorAll('.cert-card'),
        ...document.querySelectorAll('.skill-group'),
        ...document.querySelectorAll('.project-card'),
        ...document.querySelectorAll('.hobby-card'),
        ...document.querySelectorAll('.contact-method'),
        ...document.querySelectorAll('.stat-card')
    ];

    elementsToAnimate.forEach(el => {
        el.setAttribute('data-animate', '');
        observer.observe(el);
    });
}

// ================================================================
// MOBILE MENU
// ================================================================

function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function () {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });


        navLinks.forEach(link => {
            link.addEventListener('click', function () {
                // Only close menu on mobile
                if (window.innerWidth <= 768) {

                    navMenu.classList.remove('active');
                    hamburger.classList.remove('active');
                }
            });
        });


        document.addEventListener('click', function (event) {
            if (
                window.innerWidth <= 768 &&
                !navMenu.contains(event.target) &&
                !hamburger.contains(event.target)
            ) {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            }
        });
    }
}

// ================================================================
// SMOOTH SCROLL
// ================================================================

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ================================================================
// PDF DOWNLOAD
// ================================================================

function downloadPDF(filename) {
    const link = document.createElement('a');
    link.href = `src/pdfs/${filename}`;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// ================================================================
// PRINT PDF
// ================================================================

function printDocument(element) {
    if (element) {
        const printWindow = window.open('', '', 'width=800,height=600');
        printWindow.document.write(element.innerHTML);
        printWindow.print();
        printWindow.close();
    }
}

// ================================================================
// COPY TO CLIPBOARD
// ================================================================

function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        showNotification('Copied to clipboard!');
    }).catch(err => {
        console.error('Failed to copy:', err);
        showNotification('Failed to copy');
    });
}

// ================================================================
// NOTIFICATIONS
// ================================================================

function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #10b981 0%, #059669 100%);
        color: white;
        padding: 1rem 2rem;
        border-radius: 8px;
        z-index: 10000;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
        animation: slideDown 0.3s ease-out;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideUp 0.3s ease-out forwards';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ================================================================
// KEYBOARD SHORTCUTS
// ================================================================

document.addEventListener('keydown', function (e) {
    // Alt + D to download resume
    if (e.altKey && e.key === 'd') {
        downloadPDF('resume.pdf');
    }

    // Alt + C to copy email
    if (e.altKey && e.key === 'c') {
        copyToClipboard('vivekkumarverma332@gmail.com');
    }

    // Alt + H to go to home
    if (e.altKey && e.key === 'h') {
        document.querySelector('#home').scrollIntoView({ behavior: 'smooth' });
    }
});

// ================================================================
// SCROLL TO TOP BUTTON
// ================================================================

function initScrollToTop() {
    const scrollBtn = document.createElement('button');
    scrollBtn.innerHTML = '↑';
    scrollBtn.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
        color: white;
        border: none;
        border-radius: 8px;
        cursor: pointer;
        font-size: 24px;
        display: none;
        z-index: 1000;
        box-shadow: 0 4px 20px rgba(59, 130, 246, 0.4);
        transition: all 0.3s ease;
    `;

    document.body.appendChild(scrollBtn);

    window.addEventListener('scroll', function () {
        if (pageYOffset > 300) {
            scrollBtn.style.display = 'block';
        } else {
            scrollBtn.style.display = 'none';
        }
    });

    scrollBtn.addEventListener('click', function () {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    scrollBtn.addEventListener('mouseover', function () {
        this.style.transform = 'translateY(-4px)';
    });

    scrollBtn.addEventListener('mouseout', function () {
        this.style.transform = 'translateY(0)';
    });
}

initScrollToTop();

// ================================================================
// PERFORMANCE MONITORING
// ================================================================

if (window.performance && window.performance.timing) {
    window.addEventListener('load', function () {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log('📊 Page load time:', pageLoadTime + 'ms');
        console.log('✅ Profile website loaded successfully!');
    });
}

// ================================================================
// DARK MODE PREFERENCE
// ================================================================

function initDarkModePreference() {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    console.log('🌙 Dark mode preference:', prefersDark ? 'enabled' : 'disabled');
}

initDarkModePreference();

// ================================================================
// ANALYTICS (OPTIONAL)
// ================================================================

function trackPageView() {
    const viewData = {
        timestamp: new Date().toISOString(),
        page: window.location.pathname,
        title: document.title
    };
    console.log('📈 Page view tracked:', viewData);
}

trackPageView();

// ================================================================
// EXPORT PROFILE DATA
// ================================================================

function exportProfileJSON() {
    const profileData = {
        name: 'Vivek Kumar Verma',
        title: 'Software Engineer | Backend Developer | Data Engineer',
        email: 'vivekkumarverma332@gmail.com',
        location: 'Guwahati, Assam, India',
        phone: '+91 9395152712',
        qualifications: {
            'UGC-NET': '97.7 percentile (June 2025)',
            'MCA': '9.06/10 CGPA (Gold Medal)',
            'BCA': '8.49/10 CGPA (Gold Medal)'
        },
        experience: '3+ years',
        technologies: 90,
        repositories: 39,
        links: {
            linkedin: 'https://www.linkedin.com/in/vivek-kumar-verma-534662206/',
            github: 'https://github.com/dev-vivekkumarverma',
            whatsapp: 'https://wa.me/+919395152712',
            portfolio: window.location.href
        },
        exportedAt: new Date().toISOString()
    };

    const dataStr = JSON.stringify(profileData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `vivek-kumar-profile-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

// ================================================================
// LAZY LOADING FOR IMAGES (if any)
// ================================================================

function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');

    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    observer.unobserve(img);
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));
    }
}

initLazyLoading();

// ================================================================
// UTILITY FUNCTIONS
// ================================================================

function getQueryParam(param) {
    const searchParams = new URLSearchParams(window.location.search);
    return searchParams.get(param);
}

function setPageTitle(title) {
    document.title = title + ' | Vivek Kumar Verma';
}

// ================================================================
// INITIALIZATION COMPLETE
// ================================================================

console.log('✅ Complete Static Profile Website Initialized');
console.log('📄 PDFs embedded in src/pdfs directory');
console.log('🎨 Dark theme with responsive design');
console.log('⚡ Fast loading, no external dependencies');
