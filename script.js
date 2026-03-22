// Theme Toggle
const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light');
    themeToggle.textContent = document.body.classList.contains('light') ? '☀️' : '🌙';
});

// Scroll Animations
const scrollElements = document.querySelectorAll('.glass-card, .rank-card, .region-card, .guild-card, .section-title');
const elementInView = (el, offset = 100) => {
    const rect = el.getBoundingClientRect();
    return rect.top <= (window.innerHeight - offset);
};

const displayScrollElement = (el) => {
    el.classList.add('scroll-visible');
    el.classList.remove('scroll-hidden');
};

const hideScrollElement = (el) => {
    el.classList.remove('scroll-visible');
    el.classList.add('scroll-hidden');
};

const handleScrollAnimation = () => {
    scrollElements.forEach((el) => {
        if (elementInView(el, 100)) {
            displayScrollElement(el);
        } else {
            hideScrollElement(el);
        }
    });
};

scrollElements.forEach((el) => el.classList.add('scroll-hidden'));
window.addEventListener('scroll', handleScrollAnimation);
handleScrollAnimation();

// Swiper Slider
const swiper = new Swiper('.rankSwiper', {
    loop: true,
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
    breakpoints: {
        640: { slidesPerView: 1 },
        768: { slidesPerView: 2 },
        1024: { slidesPerView: 3 },
    },
});

// Guilds Data
const guilds = [
    { name: 'سونارا', leader: 'شادو', emoji: '🔥', status: 'نشط' },
    { name: 'الظل', leader: 'غوجو', emoji: '🌑', status: 'نشط' },
    { name: 'النسور', leader: 'هيلد', emoji: '🦅', status: 'نشط' },
    { name: 'الذئاب', leader: 'روجر', emoji: '🐺', status: 'شاغر' },
    { name: 'العقارب', leader: 'سونغ', emoji: '🦂', status: 'نشط' },
    { name: 'الرماح', leader: 'مافيوي', emoji: '⚔️', status: 'نشط' },
];

const guildsGrid = document.getElementById('guildsGrid');
if (guildsGrid) {
    guilds.forEach(g => {
        const card = document.createElement('div');
        card.className = 'guild-card';
        card.innerHTML = `
            <h3>${g.emoji} ${g.name}</h3>
            <p><strong>القائد:</strong> ${g.leader}</p>
            <p><strong>الحالة:</strong> <span style="color:${g.status === 'نشط' ? '#4caf50' : '#ff9800'}">${g.status}</span></p>
        `;
        guildsGrid.appendChild(card);
    });
}

// Floating Button WhatsApp
const floatingBtn = document.getElementById('floatingBtn');
floatingBtn.addEventListener('click', () => {
    window.open('https://chat.whatsapp.com/E8VBcMOac0h9pJ492BSEGS', '_blank');
});

// Region Modal
const modal = document.getElementById('regionModal');
const modalBody = document.getElementById('modalBody');
const closeModal = document.querySelector('.close');

function openRegionModal(region) {
    if (region === 'araiz') {
        modalBody.innerHTML = `
            <h2>📍 إقليم ارايز 🪶</h2>
            <h3>👑 الرتب الملكية:</h3>
            <ul><li>سونغ (ملك)</li><li>مافيوي (نائب)</li><li>ماكيما (مستشارة)</li></ul>
            <h3>⚜️ الدوقات:</h3>
            <ul><li>اينوماكي</li><li>كيرا</li><li>شانكس</li><li>ناغومو</li><li>استا</li><li>سيمو</li><li>يوجي</li></ul>
            <p><em>أوصاف: نخبة المحاربين في الإقليم</em></p>
        `;
    } else if (region === 'moon') {
        modalBody.innerHTML = `
            <h2>🌙 إقليم القمر</h2>
            <ul><li>دانتيال (ملك)</li><li>يوتا (نائب)</li><li>غان (مستشار)</li><li>اثي (دوقة)</li></ul>
        `;
    }
    modal.style.display = 'flex';
}

closeModal.onclick = () => modal.style.display = 'none';
window.onclick = (e) => { if (e.target === modal) modal.style.display = 'none'; };

window.openRegionModal = openRegionModal;
