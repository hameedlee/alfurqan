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
    mainMenu.classList.toggle('hidden');
    mainMenu.classList.toggle('flex');
    mainMenu.classList.toggle('flex-col');
    mainMenu.classList.toggle('absolute');
    mainMenu.classList.toggle('top-full');
    mainMenu.classList.toggle('left-0');
    mainMenu.classList.toggle('w-full');
    mainMenu.classList.toggle('bg-primary');
    mainMenu.classList.toggle('p-4');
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
            "\"معهد الهداية حول علاقتي بالقرآن. المعلمون على دراية وصبورون، والبيئة مثالية للتعلم.\"" :
            "\"Al-Hidaya Institute has transformed my relationship with the Quran. The teachers are knowledgeable and patient, and the environment is perfect for learning.\"",
        name: currentLanguage === 'ar' ? 'أحمد حسن' : 'Ahmed Hassan',
        role: currentLanguage === 'ar' ? 'طالب حفظ القرآن' : 'Quran Memorization Student',
        image: 'https://picsum.photos/seed/student1/100/100.jpg'
    },
    {
        quote: currentLanguage === 'ar' ? 
            "\"تعلم القراءات العشر كان حلمًا، ومعهد الهداية جعل هذا الحلم حقيقة. المنهج منظم والمعلمون متخصصون.\"" :
            "\"Learning the ten modes of recitation was a dream, and Al-Hidaya Institute made this dream a reality. The curriculum is structured and the teachers are specialists.\"",
        name: currentLanguage === 'ar' ? 'فاطمة محمد' : 'Fatima Muhammad',
        role: currentLanguage === 'ar' ? 'طالبة القراءات العشر' : 'Ten Modes of Recitation Student',
        image: 'https://picsum.photos/seed/student2/100/100.jpg'
    },
    {
        quote: currentLanguage === 'ar' ? 
            "\"أبنائي يحبون الذهاب إلى معهد الهداية. لقد تعلموا الكثير عن دينهم في بيئة آمنة ومحفزة.\"" :
            "\"My children love going to Al-Hidaya Institute. They've learned so much about their religion in a safe and encouraging environment.\"",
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
            <div class="bg-white p-8 rounded-xl shadow-md">
                <p class="text-lg italic mb-6">${testimonial.quote}</p>
                <div class="flex items-center justify-center">
                    <img src="${testimonial.image}" alt="${testimonial.name}" class="w-16 h-16 rounded-full mr-4">
                    <div>
                        <h4 class="text-lg">${testimonial.name}</h4>
                        <p class="text-gray-600">${testimonial.role}</p>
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
        lightbox.className = 'fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center';
        
        const img = document.createElement('img');
        img.src = imgSrc;
        img.className = 'max-w-90vw max-h-90vh rounded-xl';
        
        const closeBtn = document.createElement('button');
        closeBtn.innerHTML = '&times;';
        closeBtn.className = 'absolute top-5 right-5 bg-none border-none text-white text-4xl cursor-pointer hover:text-red-500';
        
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
    const answer = item.querySelector('.faq-answer');
    const icon = question.querySelector('i');
    
    question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        
        // Close all other items
        faqItems.forEach(otherItem => {
            if (otherItem !== item) {
                otherItem.classList.remove('active');
                otherItem.querySelector('.faq-answer').style.maxHeight = '0';
                otherItem.querySelector('.faq-answer').style.padding = '0 24px';
                otherItem.querySelector('i').style.transform = 'rotate(0deg)';
            }
        });
        
        // Toggle current item
        if (!isActive) {
            item.classList.add('active');
            answer.style.maxHeight = answer.scrollHeight + 'px';
            answer.style.padding = '0 24px 24px';
            icon.style.transform = 'rotate(180deg)';
        } else {
            item.classList.remove('active');
            answer.style.maxHeight = '0';
            answer.style.padding = '0 24px';
            icon.style.transform = 'rotate(0deg)';
        }
    });
});

// Blog Filter
const filterBtns = document.querySelectorAll('.filter-btn');
const blogPosts = document.querySelectorAll('.blog-post');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');
        
        // Update active button
        filterBtns.forEach(b => {
            b.classList.remove('active', 'bg-primary', 'text-white');
            b.classList.add('bg-white', 'text-primary');
        });
        btn.classList.add('active', 'bg-primary', 'text-white');
        btn.classList.remove('bg-white', 'text-primary');
        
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
        galleryFilterBtns.forEach(b => {
            b.classList.remove('active', 'bg-primary', 'text-white');
            b.classList.add('bg-white', 'text-primary');
        });
        btn.classList.add('active', 'bg-primary', 'text-white');
        btn.classList.remove('bg-white', 'text-primary');
        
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
            dashboardLinks.forEach(l => {
                l.classList.remove('active', 'bg-primary', 'text-white');
                l.classList.add('text-gray-700');
            });
            link.classList.add('active', 'bg-primary', 'text-white');
            link.classList.remove('text-gray-700');
        }
    });
});

// Scroll to top button
const scrollToTopBtn = document.createElement('button');
scrollToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
scrollToTopBtn.className = 'fixed bottom-5 right-5 w-12 h-12 bg-primary text-white rounded-full cursor-pointer hover:bg-accent transition-all shadow-lg z-40 hidden';
document.body.appendChild(scrollToTopBtn);

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollToTopBtn.classList.remove('hidden');
    } else {
        scrollToTopBtn.classList.add('hidden');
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
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.program-card, .blog-post, .gallery-item, .team-member').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });
});