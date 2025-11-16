// عرض واجهة الافتتاح
document.addEventListener('DOMContentLoaded', function() {
    const splashScreen = document.getElementById('splashScreen');
    const loadingProgress = document.getElementById('loadingProgress');
    
    // محاكاة شريط التحميل
    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.random() * 15;
        if (progress >= 100) {
            progress = 100;
            clearInterval(interval);
            
            // إخفاء واجهة الافتتاح بعد اكتمال التحميل
            setTimeout(() => {
                splashScreen.classList.add('hidden');
                // إضافة أنيميشن الظهور التدريجي للعناصر
                document.querySelectorAll('.performance-optimized').forEach(el => {
                    el.classList.add('animate-fadeInUp');
                });
            }, 500);
        }
        loadingProgress.style.width = progress + '%';
    }, 200);
});

// تهيئة نظام الصوت
let isSoundEnabled = true;
let audioContext = null;

// وظائف الصوت
function playClickSound() {
    if (!isSoundEnabled) return;
    
    try {
        if (!audioContext) {
            audioContext = new (window.AudioContext || window.webkitAudioContext)();
        }
        
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.value = 800;
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.1);
    } catch(e) {
        console.log("خطأ في تشغيل الصوت: ", e);
    }
}

function playHoverSound() {
    if (!isSoundEnabled) return;
    
    try {
        if (!audioContext) {
            audioContext = new (window.AudioContext || window.webkitAudioContext)();
        }
        
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.value = 600;
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0.05, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.05);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.05);
    } catch(e) {
        console.log("خطأ في تشغيل الصوت: ", e);
    }
}

function playSuccessSound() {
    if (!isSoundEnabled) return;
    
    try {
        if (!audioContext) {
            audioContext = new (window.AudioContext || window.webkitAudioContext)();
        }
        
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(523.25, audioContext.currentTime);
        oscillator.frequency.setValueAtTime(659.25, audioContext.currentTime + 0.1);
        oscillator.frequency.setValueAtTime(783.99, audioContext.currentTime + 0.2);
        
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.3);
    } catch(e) {
        console.log("خطأ في تشغيل الصوت: ", e);
    }
}

// التحكم بالصوت
const soundToggle = document.getElementById('soundToggle');
soundToggle.addEventListener('click', function() {
    isSoundEnabled = !isSoundEnabled;
    
    if (isSoundEnabled) {
        this.innerHTML = '<i class="fas fa-volume-up"></i>';
        this.classList.remove('muted');
        playSuccessSound();
    } else {
        this.innerHTML = '<i class="fas fa-volume-mute"></i>';
        this.classList.add('muted');
    }
});

// تأثير التمرير على الهيدر
let scrollTimeout;
window.addEventListener('scroll', function() {
    // إلغاء المؤقت السابق
    if (scrollTimeout) {
        clearTimeout(scrollTimeout);
    }
    
    // استخدام requestAnimationFrame لتحسين الأداء
    scrollTimeout = setTimeout(function() {
        const header = document.getElementById('header');
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }, 10);
}, { passive: true });

// فلتر البحث
let searchTimeout;
document.getElementById('searchInput').addEventListener('input', function() {
    // إلغاء المؤقت السابق
    if (searchTimeout) {
        clearTimeout(searchTimeout);
    }
    
    // استخدام debounce لتحسين الأداء
    searchTimeout = setTimeout(() => {
        const searchTerm = this.value.toLowerCase();
        const pdfCards = document.querySelectorAll('.pdf-card');
        
        pdfCards.forEach(card => {
            const title = card.getAttribute('data-title').toLowerCase();
            if (title.includes(searchTerm)) {
                card.style.display = 'block';
                // إضافة أنيميشن عند الظهور
                card.classList.add('animate-expand');
            } else {
                card.style.display = 'none';
            }
        });
        
        playClickSound();
    }, 150);
});

// تأثيرات عند التمرير
document.addEventListener('DOMContentLoaded', function() {
    // إضافة تأثيرات للبطاقات عند الظهور
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                // إضافة أنيميشن اهتزاز خفيف عند الظهور
                entry.target.classList.add('animate-shake');
                setTimeout(() => {
                    entry.target.classList.remove('animate-shake');
                }, 500);
            }
        });
    }, observerOptions);

    // تطبيق التأثير على البطاقات
    const cards = document.querySelectorAll('.pdf-card, .feature-card');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(card);
    });
});

// تنعيم التمرير للروابط الداخلية
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
            playClickSound();
        }
    });
});

// تأثيرات للزر عند التحويم
const ctaButton = document.querySelector('.cta-button');
if (ctaButton) {
    ctaButton.addEventListener('mouseenter', function() {
        this.style.animation = 'none';
        setTimeout(() => {
            this.style.animation = 'floating 3s ease-in-out infinite';
        }, 10);
        playHoverSound();
    });
}

// إضافة تأثير صوتي عند فتح الصفحة
window.addEventListener('load', function() {
    setTimeout(() => {
        playSuccessSound();
    }, 500);
});

// تأثيرات صوتية للروابط والأزرار
const buttons = document.querySelectorAll('.cta-button, .pdf-link, .social-links a');
buttons.forEach(button => {
    button.addEventListener('click', function() {
        playClickSound();
        // إضافة أنيميشن اهتزاز عند النقر
        this.classList.add('animate-shake');
        setTimeout(() => {
            this.classList.remove('animate-shake');
        }, 500);
    });
    
    button.addEventListener('mouseenter', function() {
        playHoverSound();
        // إضافة أنيميشن موجة عند التحويم
        this.classList.add('animate-wave');
    });
    
    button.addEventListener('mouseleave', function() {
        this.classList.remove('animate-wave');
    });
});

// إضافة تأثيرات صوتية للبطاقات
const cards = document.querySelectorAll('.pdf-card, .feature-card');
cards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        playHoverSound();
    });
});

// منع الأخطاء في الروابط
document.querySelectorAll('a[href="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        playClickSound();
        alert('سيتم إضافة رابط التحميل قريباً');
    });
});

// تحسينات إضافية للأداء
// إيقاف الصوت عند مغادرة الصفحة
window.addEventListener('beforeunload', function() {
    if (audioContext) {
        audioContext.close();
    }
});

// استخدام requestAnimationFrame للرسوم المتحركة
function animate() {
    // يمكن إضافة أي رسوم متحركة إضافية هنا
    requestAnimationFrame(animate);
}
animate();

// إضافة أنيميشن تدوير ثلاثي الأبعاد للشعار
const logoImg = document.querySelector('.logo-img');
if (logoImg) {
    logoImg.addEventListener('mouseenter', function() {
        this.classList.add('animate-rotate3d');
    });
    
    logoImg.addEventListener('mouseleave', function() {
        this.classList.remove('animate-rotate3d');
    });
}

// أنيميشن خاص لشعار الافتتاح
const splashLogo = document.querySelector('.splash-logo');
if (splashLogo) {
    splashLogo.addEventListener('animationend', function() {
        this.classList.add('animate-rotate3d');
    });
}