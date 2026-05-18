// Global Variables
const coursesData = [
    {
        id: 1,
        title: 'Fullstack Web Development Pro',
        category: 'web',
        image: 'fa-code',
        rating: 4.9,
        price: 'Rp 299.000',
        originalPrice: 'Rp 599.000',
        desc: 'HTML, CSS, JavaScript, React, Node.js, MongoDB. Buat 5+ proyek real!',
        instructor: 'Budi Santoso',
        duration: '28 jam',
        level: 'All Level'
    },
    {
        id: 2,
        title: 'Digital Marketing Mastery',
        category: 'business',
        image: 'fa-chart-line',
        rating: 4.8,
        price: 'Rp 249.000',
        originalPrice: 'Rp 499.000',
        desc: 'SEO, Google Ads, FB Ads, Instagram, TikTok. Tingkatkan penjualan 300%!',
        instructor: 'Sari Rahayu',
        duration: '22 jam',
        level: 'Beginner'
    },
    {
        id: 3,
        title: 'UI/UX Design dengan Figma',
        category: 'design',
        image: 'fa-paint-brush',
        rating: 4.9,
        price: 'Rp 349.000',
        originalPrice: 'Rp 699.000',
        desc: 'Figma, Adobe XD, Design Thinking, Prototyping. Portfolio siap kerja!',
        instructor: 'Rina Wijaya',
        duration: '35 jam',
        level: 'Beginner'
    },
    {
        id: 4,
        title: 'Python Data Science Complete',
        category: 'data',
        image: 'fa-database',
        rating: 4.7,
        price: 'Rp 399.000',
        originalPrice: 'Rp 799.000',
        desc: 'Python, Pandas, ML, AI, Tableau. Analisis data profesional!',
        instructor: 'Ahmad Fauzi',
        duration: '42 jam',
        level: 'Intermediate'
    },
    {
        id: 5,
        title: 'Flutter Mobile App Dev',
        category: 'web',
        image: 'fa-mobile-alt',
        rating: 4.8,
        price: 'Rp 279.000',
        originalPrice: 'Rp 559.000',
        desc: 'Android + iOS apps dengan Flutter. Publish ke Play Store!',
        instructor: 'Dina Permata',
        duration: '30 jam',
        level: 'Intermediate'
    }
];

const categoriesData = [
    { icon: 'fa-laptop-code', title: 'Programming', count: '150+', color: '#667eea' },
    { icon: 'fa-chart-bar', title: 'Business', count: '120+', color: '#f093fb' },
    { icon: 'fa-paint-brush', title: 'Design', count: '95+', color: '#4facfe' },
    { icon: 'fa-database', title: 'Data Science', count: '80+', color: '#43e97b' },
    { icon: 'fa-language', title: 'Language', count: '65+', color: '#fa709a' },
    { icon: 'fa-music', title: 'Creative', count: '50+', color: '#feca57' }
];

const testimonialsData = [
    {
        text: 'Setelah ikut Fullstack Web Dev, saya dapat kerja di startup unicorn dengan gaji 15 juta/bulan!',
        author: 'Andi Rahman',
        role: 'Frontend Developer',
        avatar: 'AR'
    },
    {
        text: 'Digital Marketing course ini bener-bener praktis. Omzet toko online saya naik 5x lipat!',
        author: 'Sari Lestari',
        role: 'Online Seller',
        avatar: 'SL'
    },
    {
        text: 'Figma course-nya lengkap banget. Sekarang saya freelance UI/UX dengan income 20 juta/bulan!',
        author: 'Budi Nugroho',
        role: 'UI/UX Designer',
        avatar: 'BN'
    }
];

// DOM Elements
const navLinks = document.getElementById('navLinks');
const hamburger = document.getElementById('hamburger');
const coursesGrid = document.getElementById('coursesGrid');
const categoriesGrid = document.getElementById('categoriesGrid');
const testimonialsSlider = document.getElementById('testimonialsSlider');
const preloader = document.getElementById('preloader');
const typingEffect = document.getElementById('typingEffect');
const heroCTA = document.getElementById('heroCTA');
const courseModal = document.getElementById('courseModal');
const modalTitle = document.getElementById('modalTitle');
const modalBody = document.getElementById('modalBody');
const modalPrice = document.getElementById('modalPrice');

// Initialize App
document.addEventListener('DOMContentLoaded', function() {
    initPreloader();
    createParticles();
    initTypingEffect();
    generateCourses();
    generateCategories();
    initTestimonials();
    initScrollAnimations();
    initFilters();
    initModal();
    initNavbar();
});

// Preloader
function initPreloader() {
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 500);
        }, 1500);
    });
}

// Particles
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    for (let i = 0; i < 60; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.width = Math.random() * 8 + 3 + 'px';
        particle.style.height = particle.style.width;
        particle.style.animationDelay = Math.random() * 8 + 's';
        particle.style.animationDuration = (Math.random() * 4 + 6) + 's';
        particlesContainer.appendChild(particle);
    }
}

// Typing Effect
function initTypingEffect() {
    const texts = ['Baru!', 'Tren 2026', '💎 Premium', 'Dari Expert'];
    let index = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeWriter() {
        const currentText = texts[index];
        
        if (isDeleting) {
            typingEffect.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingEffect.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
        }
        
        let speed = isDeleting ? 80 : 150;
        
        if (!isDeleting && charIndex === currentText.length) {
            speed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            index = (index + 1) % texts.length;
            speed = 500;
        }
        
        setTimeout(typeWriter, speed);
    }
    
    typeWriter();
}

// Generate Courses
function generateCourses() {
    coursesGrid.innerHTML = coursesData.map(course => `
        <div class="course-card filter-item" data-category="${course.category}">
            <div class="course-image">
                <i class="fas ${course.image}"></i>
            </div>
            <div class="course-content">
                <h3 class="course-title">${course.title}</h3>
                <div class="course-meta">
                    <div class="rating">
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star${course.rating < 4.9 ? '-half-alt' : ''}"></i>
                        <span>${course.rating}</span>
                    </div>
                    <div class="price">${course.price}</div>
                </div>
                <p class="course-desc">${course.desc}</p>
                <div style="margin-top: 1rem; font-size: 0.9rem; color: #666;">
                    <i class="fas fa-user"></i> ${course.instructor}
                </div>
            </div>
        </div>
    `).join('');
    
    // Add click events
    document.querySelectorAll('.course-card').forEach((card, index) => {
        card.addEventListener('click', () => openCourseModal(coursesData[index]));
    });
}

// Generate Categories
function generateCategories() {
    categoriesGrid.innerHTML = categoriesData.map(cat => `
        <div class="category-card">
            <div class="category-icon">
                <i class="fas ${cat.icon}"></i>
            </div>
            <h3 class="category-title">${cat.title}</h3>
            <div class="category-count">${cat.count} kursus</div>
        </div>
    `).join('');
}

// Testimonials Slider
function initTestimonials() {
    let currentSlide = 0;
    
    function showSlide(index) {
        testimonialsSlider.style.transform = `translateX(-${index * 100}%)`;
    }
    
    setInterval(() => {
        currentSlide = (currentSlide + 1) % testimonialsData.length;
        showSlide(currentSlide);
    }, 5000);
    
    testimonialsSlider.innerHTML = testimonialsData.map(testimonial => `
        <div class="testimonial-card">
            <p class="testimonial-text">"${testimonial.text}"</p>
            <div class="testimonial-author">
                <div class="author-avatar">${testimonial.avatar}</div>
                <div class="author-info">
                    <h4>${testimonial.author}</h4>
                    <p>${testimonial.role}</p>
                </div>
            </div>
        </div>
    `).join('');
}

// Course Filters
function initFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filter = btn.dataset.filter;
            const items = document.querySelectorAll('.filter-item');
            
            items.forEach(item => {
                if (filter === 'all' || item.dataset.category === filter) {
                    item.style.opacity = '1';
                    item.style.transform = 'translateY(0)';
                    item.style.pointerEvents = 'auto';
                } else {
                    item.style.opacity = '0.5';
                    item.style.transform = 'translateY(20px)';
                    item.style.pointerEvents = 'none';
                }
            });
        });
    });
}

// Modal
function initModal() {
    const modalClose = document.getElementById('modalClose');
    const modalCloseBtn = document.getElementById('modalCloseBtn');
    
    modalClose.addEventListener('click', closeModal);
    modalCloseBtn.addEventListener('click', closeModal);
    
    document.getElementById('buyBtn').addEventListener('click', () => {
        // Simulate purchase
        alert('🎉 Pembelian berhasil! Check email untuk akses kursus.');
        closeModal();
    });
}

function openCourseModal(course) {
    modalTitle.textContent = course.title;
    modalBody.innerHTML = `
        <div style="display: flex; gap: 2rem; margin-bottom: 2rem;">
            <div style="flex: 1;">
                <img src="https://via.placeholder.com/400x250/667eea/ffffff?text=${course.title}" 
                     style="width: 100%; border-radius: 15px;">
            </div>
            <div style="flex: 1;">
                <div style="display: flex; align-items: center; gap: 1rem; margin-bottom: 1rem;">
                    <i class="fas fa-star" style="color: #f59e0b;"></i>
                    <span style="font-size: 1.5rem; font-weight: 700;">${course.rating}</span>
                </div>
                <div style="font-size: 2rem; font-weight: 800; color: #10b981; margin-bottom: 1rem;">
                    ${course.price} <span style="text-decoration: line-through; font-size: 1.2rem; opacity: 0.7;">${course.originalPrice}</span>
                </div>
                <div style="margin-bottom: 1rem;">
                    <strong>Instruktur:</strong> ${course.instructor}
                </div>
                <div style="margin-bottom: 1rem;">
                    <strong>Durasi:</strong> ${course.duration} • <strong>Level:</strong> ${course.level}
                </div>
                <p style="line-height: 1.7; color: #4a5568;">${course.desc}</p>
            </div>
        </div>
    `;
    modalPrice.textContent = course.price;
    courseModal.style.display = 'flex';
}

function closeModal() {
    courseModal.style.display = 'none';
}

// Navbar
function initNavbar() {
    hamburger.addEventListener('click', toggleMobileMenu);
    
    window.addEventListener('scroll', () => {
        const header = document.querySelector('header');
        if (window.scrollY > 100) {
            header.style.background = 'rgba(255,255,255,0.98)';
        } else {
            header.style.background = 'rgba(255,255,255,0.95)';
        }
    });
}

function toggleMobileMenu() {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('active');
    
    const spans = hamburger.querySelectorAll('span');
    spans.forEach((span, index) => {
        if (navLinks.classList.contains('active')) {
            span.style.transform = `rotate(${45 + index * 90}deg) translate(${index === 1 ? '8px, 8px' : '0'})`;
        } else {
            span.style.transform = 'none';
        }
    });
}

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        target.scrollIntoView({ behavior: 'smooth' });
        toggleMobileMenu(); // Close mobile menu
    });
});

// Scroll Animations
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    document.querySelectorAll('.course-card, .category-card, .stat-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(50px)';
        el.style.transition = 'all 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
        observer.observe(el);
    });
    
    // Counter Animation
    const counters = document.querySelectorAll('.stat-counter, .stat-number');
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
            }
        });
    });
    
    counters.forEach(counter => counterObserver.observe(counter));
}

function animateCounter(element) {
    const target = parseFloat(element.getAttribute('data-target'));
    const increment = target / 100;
    let current = 0;
    
    const updateCounter = () => {
        if (current < target) {
            current += increment;
            element.textContent = Math.floor(current).toLocaleString();
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target.toLocaleString();
        }
    };
    
    updateCounter();
}

// Scroll Progress
window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.body.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    document.querySelector('.scroll-progress').style.width = scrollPercent + '%';
});

// Close modal on outside click
window.addEventListener('click', (e) => {
    if (e.target === courseModal) {
        closeModal();
    }
});

// Keyboard support
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && courseModal.style.display === 'flex') {
        closeModal();
    }
});

// CTA Button Effects
heroCTA.addEventListener('click', function(e) {
    e.preventDefault();
    this.style.transform = 'scale(0.95)';
    setTimeout(() => {
        this.style.transform = '';
        document.querySelector('#courses').scrollIntoView({ behavior: 'smooth' });
    }, 150);
});

// Mouse cursor trail (bonus)
const cursorTrail = [];
for (let i = 0; i < 10; i++) {
    const trail = document.createElement('div');
    trail.style.cssText = `
        position: fixed;
        width: 8px;
        height: 8px;
        background: var(--accent);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        opacity: 0;
    `;
    document.body.appendChild(trail);
    cursorTrail.push(trail);
}

document.addEventListener('mousemove', (e) => {
    cursorTrail.forEach((trail, index) => {
        setTimeout(() => {
            trail.style.left = e.clientX + (index * 5 - 25) + 'px';
            trail.style.top = e.clientY + (index * 5 - 25) + 'px';
            trail.style.opacity = 1 - (index / 10);
        }, index * 20);
    });
});

console.log('🚀 KelasOnline.id fully loaded! Ready for production! 🎓');
// ==================== AUTH SYSTEM ====================

let currentUser = null;

// Simulated user database (in-memory)
const usersDB = [
    { name: 'Demo User', email: 'demo@kelasonline.id', password: 'demo1234' }
];

function openAuthModal(tab = 'login') {
    const authModal = document.getElementById('authModal');
    authModal.style.display = 'flex';
    switchAuthTab(tab);
    // Reset all forms
    document.getElementById('authSuccess').style.display = 'none';
}

function closeAuthModal() {
    document.getElementById('authModal').style.display = 'none';
}

function switchAuthTab(tab) {
    document.getElementById('formLogin').style.display = tab === 'login' ? 'block' : 'none';
    document.getElementById('formRegister').style.display = tab === 'register' ? 'block' : 'none';
    document.getElementById('formForgot').style.display = 'none';
    document.getElementById('authSuccess').style.display = 'none';

    document.getElementById('tabLogin').classList.toggle('active', tab === 'login');
    document.getElementById('tabRegister').classList.toggle('active', tab === 'register');

    // Show tabs on tab switch
    document.querySelector('.auth-tabs').style.display = 'flex';
    clearAllErrors();
}

function showForgotPassword() {
    document.getElementById('formLogin').style.display = 'none';
    document.getElementById('formForgot').style.display = 'block';
    document.querySelector('.auth-tabs').style.display = 'none';
}

function clearAllErrors() {
    document.querySelectorAll('.field-error').forEach(el => el.textContent = '');
    document.querySelectorAll('.form-input').forEach(el => {
        el.classList.remove('error', 'success');
    });
}

function setFieldError(fieldId, errorId, message) {
    const field = document.getElementById(fieldId);
    const error = document.getElementById(errorId);
    if (field) field.classList.add('error');
    if (error) error.textContent = message;
}

function setFieldSuccess(fieldId) {
    const field = document.getElementById(fieldId);
    if (field) { field.classList.remove('error'); field.classList.add('success'); }
}

function togglePwd(inputId, btn) {
    const input = document.getElementById(inputId);
    const icon = btn.querySelector('i');
    if (input.type === 'password') {
        input.type = 'text';
        icon.className = 'fas fa-eye-slash';
    } else {
        input.type = 'password';
        icon.className = 'fas fa-eye';
    }
}

function setButtonLoading(btnId, loading) {
    const btn = document.getElementById(btnId);
    if (!btn) return;
    const text = btn.querySelector('.btn-text');
    const loader = btn.querySelector('.btn-loader');
    if (loading) {
        if (text) text.style.display = 'none';
        if (loader) loader.style.display = 'flex';
        btn.disabled = true;
    } else {
        if (text) text.style.display = 'flex';
        if (loader) loader.style.display = 'none';
        btn.disabled = false;
    }
}

function showAuthSuccess(title, message) {
    document.getElementById('formLogin').style.display = 'none';
    document.getElementById('formRegister').style.display = 'none';
    document.getElementById('formForgot').style.display = 'none';
    document.querySelector('.auth-tabs').style.display = 'none';
    document.getElementById('successTitle').textContent = title;
    document.getElementById('successMessage').textContent = message;
    document.getElementById('authSuccess').style.display = 'block';
}

function handleLogin() {
    clearAllErrors();
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    let valid = true;

    if (!email || !/\S+@\S+\.\S+/.test(email)) {
        setFieldError('loginEmail', 'loginEmailError', 'Masukkan email yang valid.');
        valid = false;
    } else { setFieldSuccess('loginEmail'); }

    if (!password || password.length < 6) {
        setFieldError('loginPassword', 'loginPasswordError', 'Password minimal 6 karakter.');
        valid = false;
    } else { setFieldSuccess('loginPassword'); }

    if (!valid) return;

    setButtonLoading('btnSubmitLogin', true);

    setTimeout(() => {
        const user = usersDB.find(u => u.email === email && u.password === password);
        setButtonLoading('btnSubmitLogin', false);

        if (user) {
            loginUser(user);
            showAuthSuccess('Berhasil Masuk! 🎉', `Halo ${user.name}, selamat datang kembali!`);
        } else {
            setFieldError('loginEmail', 'loginEmailError', 'Email atau password salah.');
            setFieldError('loginPassword', 'loginPasswordError', 'Email atau password salah.');
        }
    }, 1200);
}

function handleRegister() {
    clearAllErrors();
    const name = document.getElementById('regName').value.trim();
    const email = document.getElementById('regEmail').value.trim();
    const password = document.getElementById('regPassword').value;
    const confirm = document.getElementById('regConfirm').value;
    const agreed = document.getElementById('agreeTerms').checked;
    let valid = true;

    if (!name || name.length < 2) {
        setFieldError('regName', 'regNameError', 'Masukkan nama lengkap (min. 2 karakter).');
        valid = false;
    } else { setFieldSuccess('regName'); }

    if (!email || !/\S+@\S+\.\S+/.test(email)) {
        setFieldError('regEmail', 'regEmailError', 'Masukkan email yang valid.');
        valid = false;
    } else if (usersDB.find(u => u.email === email)) {
        setFieldError('regEmail', 'regEmailError', 'Email sudah terdaftar.');
        valid = false;
    } else { setFieldSuccess('regEmail'); }

    if (!password || password.length < 8) {
        setFieldError('regPassword', 'regPasswordError', 'Password minimal 8 karakter.');
        valid = false;
    } else { setFieldSuccess('regPassword'); }

    if (password !== confirm) {
        setFieldError('regConfirm', 'regConfirmError', 'Password tidak cocok.');
        valid = false;
    } else if (confirm) { setFieldSuccess('regConfirm'); }

    if (!agreed) {
        document.getElementById('agreeTermsError').textContent = 'Harap setujui syarat & ketentuan.';
        valid = false;
    }

    if (!valid) return;

    setButtonLoading('btnSubmitRegister', true);

    setTimeout(() => {
        const newUser = { name, email, password };
        usersDB.push(newUser);
        loginUser(newUser);
        setButtonLoading('btnSubmitRegister', false);
        showAuthSuccess('Akun Berhasil Dibuat! 🎉', `Selamat bergabung, ${name}! Yuk mulai belajar.`);
    }, 1500);
}

function handleForgotPassword() {
    const email = document.getElementById('forgotEmail').value.trim();
    document.getElementById('forgotEmailError').textContent = '';

    if (!email || !/\S+@\S+\.\S+/.test(email)) {
        document.getElementById('forgotEmailError').textContent = 'Masukkan email yang valid.';
        return;
    }

    setTimeout(() => {
        showAuthSuccess('Email Terkirim! 📧', `Link reset password dikirim ke ${email}. Cek inbox kamu!`);
    }, 800);
}

function socialLogin(provider) {
    setTimeout(() => {
        const mockUser = { name: `${provider} User`, email: `user@${provider.toLowerCase()}.com` };
        loginUser(mockUser);
        showAuthSuccess(`Login ${provider} Berhasil! 🎉`, `Selamat datang, ${mockUser.name}!`);
    }, 800);
}

function loginUser(user) {
    currentUser = user;
    updateNavForUser(user);
}

function updateNavForUser(user) {
    document.getElementById('btnLogin').style.display = 'none';
    document.getElementById('btnRegister').style.display = 'none';
    document.getElementById('userProfile').style.display = 'block';

    const initial = user.name.charAt(0).toUpperCase();
    document.getElementById('avatarInitial').textContent = initial;
    document.getElementById('profileAvatarLg').textContent = initial;
    document.getElementById('profileName').textContent = user.name;
    document.getElementById('profileEmail').textContent = user.email;
}

function logoutUser() {
    currentUser = null;
    document.getElementById('btnLogin').style.display = '';
    document.getElementById('btnRegister').style.display = '';
    document.getElementById('userProfile').style.display = 'none';
    document.getElementById('profileDropdown').classList.remove('open');
}

// Password strength checker
document.addEventListener('DOMContentLoaded', function() {
    const regPassword = document.getElementById('regPassword');
    if (regPassword) {
        regPassword.addEventListener('input', function() {
            checkPasswordStrength(this.value);
        });
    }

    // Avatar dropdown toggle
    const avatarBtn = document.getElementById('avatarBtn');
    if (avatarBtn) {
        avatarBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            document.getElementById('profileDropdown').classList.toggle('open');
        });
    }

    // Logout
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            logoutUser();
        });
    }

    // Auth modal close
    document.getElementById('authModalClose').addEventListener('click', closeAuthModal);
    document.getElementById('authModal').addEventListener('click', function(e) {
        if (e.target === this) closeAuthModal();
    });

    // Close dropdown on outside click
    document.addEventListener('click', function() {
        const dd = document.getElementById('profileDropdown');
        if (dd) dd.classList.remove('open');
    });
});

function checkPasswordStrength(password) {
    const bars = [document.getElementById('bar1'), document.getElementById('bar2'),
                  document.getElementById('bar3'), document.getElementById('bar4')];
    const label = document.getElementById('strengthLabel');
    
    bars.forEach(b => { b.className = 'bar'; });

    if (!password) { label.textContent = 'Masukkan password'; return; }

    let score = 0;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    const levels = ['', 'weak', 'fair', 'good', 'strong'];
    const labels = ['', 'Lemah', 'Sedang', 'Kuat', 'Sangat Kuat'];
    const colors = ['', '#e53e3e', '#ed8936', '#ecc94b', '#38a169'];

    for (let i = 0; i < score; i++) bars[i].className = `bar ${levels[score]}`;
    label.textContent = labels[score] || 'Masukkan password';
    label.style.color = colors[score] || '#718096';
}