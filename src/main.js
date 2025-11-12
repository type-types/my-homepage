// CSS import
import './styles.css';

// 스크롤 애니메이션을 위한 Intersection Observer
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// 타임라인 아이템 관찰
document.querySelectorAll('.timeline-item').forEach(item => {
    observer.observe(item);
});

// 모달 기능 import
import './modal.js';

