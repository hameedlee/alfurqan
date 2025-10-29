// Language Toggle
const languageToggle = document.getElementById('languageToggle');
const html = document.documentElement;
let currentLanguage = 'en';

languageToggle.addEventListener('click', () => {
    if (currentLanguage === 'en') {
        currentLanguage = 'ar';
        html.setAttribute('dir', 'rtl');
        html.setAttribute('lang', 'ar');
        languageToggle.textContent = 'English';
    } else {
        currentLanguage = 'en';
        html.setAttribute('dir', 'ltr');
        html.setAttribute('lang', 'en');
        languageToggle.textContent = 'العربية';
    }
    
    // Update all elements with data-en and data-ar attributes
    document.querySelectorAll('[data-en]').forEach(element => {
        if (currentLanguage === 'ar') {
            element.textContent = element.getAttribute('data-ar');
        } else {
            element.textContent = element.getAttribute('data-en');
        }
    });
});

// Mobile Menu Toggle
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const mainMenu = document.getElementById('mainMenu');

mobileMenuToggle.addEventListener('click', () => {
    mainMenu.classList.toggle('active');
});

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Testimonial Slider
const testimonials = [
    {
        quote: currentLanguage === 'ar' ? 
            "\"معهد الفرقان حول علاقتي بالقرآن. المعلمون على دراية وصبورون، والبيئة مثالية للتعلم.\"" :
            "\"Al-Furqan Institute has transformed my relationship with the Quran. The teachers are knowledgeable and patient, and the environment is perfect for learning.\"",
        name: currentLanguage === 'ar' ? 'أحمد حسن' : 'Ahmed Hassan',
        role: currentLanguage === 'ar' ? 'طالب حفظ القرآن' : 'Quran Memorization Student',
        image: 'https://picsum.photos/seed/student1/100/100.jpg'
    },
    {
        quote: currentLanguage === 'ar' ? 
            "\"تعلم القراءات العشر كان حلمًا، ومعهد الفرقان جعل هذا الحلم حقيقة. المنهج منظم والمعلمون متخصصون.\"" :
            "\"Learning the ten modes of recitation was a dream, and Al-Furqan Institute made this dream a reality. The curriculum is structured and the teachers are specialists.\"",
        name: currentLanguage === 'ar' ? 'فاطمة محمد' : 'Fatima Muhammad',
        role: currentLanguage === 'ar' ? 'طالبة القراءات العشر' : 'Ten Modes of Recitation Student',
        image: 'https://picsum.photos/seed/student2/100/100.jpg'
    },
    {
        quote: currentLanguage === 'ar' ? 
            "\"أبنائي يحبون الذهاب إلى معهد الفرقان. لقد تعلموا الكثير عن دينهم في بيئة آمنة ومحفزة.\"" :
            "\"My children love going to Al-Furqan Institute. They've learned so much about their religion in a safe and encouraging environment.\"",
        name: currentLanguage === 'ar' ? 'عبدالله أحمد' : 'Abdullah Ahmed',
        role: currentLanguage === 'ar' ? 'ولي أمر' : 'Parent',
        image: 'https://picsum.photos/seed/parent1/100/100.jpg'
    }
];

let currentTestimonial = 0;
const testimonialSlider = document.querySelector('.testimonial-slider');

function updateTestimonial() {
    if (testimonialSlider) {
        const testimonial = testimonials[currentTestimonial];
        testimonialSlider.innerHTML = `
            <div class="testimonial">
                <p>${testimonial.quote}</p>
                <div class="testimonial-author">
                    <img src="${testimonial.image}" alt="${testimonial.name}">
                    <div>
                        <h4>${testimonial.name}</h4>
                        <p>${testimonial.role}</p>
                    </div>
                </div>
            </div>
        `;
    }
}

// Auto-rotate testimonials
if (testimonialSlider) {
    setInterval(() => {
        currentTestimonial = (currentTestimonial + 1) % testimonials.length;
        updateTestimonial();
    }, 5000);
}

// Gallery Lightbox
const galleryItems = document.querySelectorAll('.gallery-item');
galleryItems.forEach(item => {
    item.addEventListener('click', () => {
        const imgSrc = item.querySelector('img').src;
        const lightbox = document.createElement('div');
        lightbox.className = 'lightbox';
        
        const img = document.createElement('img');
        img.src = imgSrc;
        
        const closeBtn = document.createElement('button');
        closeBtn.innerHTML = '&times;';
        closeBtn.className = 'lightbox-close';
        
        lightbox.appendChild(img);
        lightbox.appendChild(closeBtn);
        document.body.appendChild(lightbox);
        
        closeBtn.addEventListener('click', () => {
            document.body.removeChild(lightbox);
        });
        
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                document.body.removeChild(lightbox);
            }
        });
    });
});

// FAQ Accordion
const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
        item.classList.toggle('active');
    });
});

// Blog Filter
const filterBtns = document.querySelectorAll('.filter-btn');
const blogPosts = document.querySelectorAll('.blog-post');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');
        
        // Update active button
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        // Filter posts
        blogPosts.forEach(post => {
            if (filter === 'all' || post.getAttribute('data-category') === filter) {
                post.style.display = 'block';
            } else {
                post.style.display = 'none';
            }
        });
    });
});

// Gallery Filter
const galleryFilterBtns = document.querySelectorAll('.gallery-filters .filter-btn');
const galleryItemsFiltered = document.querySelectorAll('.gallery-item');

galleryFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');
        
        // Update active button
        galleryFilterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        // Filter items
        galleryItemsFiltered.forEach(item => {
            if (filter === 'all' || item.getAttribute('data-category') === filter) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
    });
});

// Contact Form Submission
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        // Simulate form submission
        alert(currentLanguage === 'ar' ? 'تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.' : 'Your message has been sent successfully! We will contact you soon.');
        contactForm.reset();
    });
}

// Newsletter Form Submission
const newsletterForms = document.querySelectorAll('#newsletterForm, #blogNewsletterForm');
newsletterForms.forEach(form => {
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            // Simulate form submission
            alert(currentLanguage === 'ar' ? 'تم الاشتراك في النشرة الإخبارية بنجاح!' : 'Successfully subscribed to the newsletter!');
            form.reset();
        });
    }
});

// Dashboard Sidebar Navigation
const dashboardLinks = document.querySelectorAll('.dashboard-sidebar ul li a');
dashboardLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        if (link.id === 'logoutBtn') {
            e.preventDefault();
            if (confirm(currentLanguage === 'ar' ? 'هل أنت متأكد من تسجيل الخروج؟' : 'Are you sure you want to logout?')) {
                window.location.href = 'index.html';
            }
        } else {
            // Update active link
            dashboardLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        }
    });
});

// Scroll to top button
const scrollToTopBtn = document.createElement('button');
scrollToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
scrollToTopBtn.className = 'scroll-to-top';
document.body.appendChild(scrollToTopBtn);

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollToTopBtn.style.display = 'block';
    } else {
        scrollToTopBtn.style.display = 'none';
    }
});

scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    // Set initial language
    if (currentLanguage === 'ar') {
        html.setAttribute('dir', 'rtl');
        html.setAttribute('lang', 'ar');
    }
    
    // Add animation classes on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.program-card, .blog-post, .gallery-item, .team-member').forEach(el => {
        observer.observe(el);
    });
});