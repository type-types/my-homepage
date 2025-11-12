// 타임라인 항목 데이터
const timelineData = {
    '2013': {
        title: '캐나다 어학연수 2년',
        description: '2013년부터 2년간 캐나다에서 어학연수를 진행했습니다. 현지 문화를 체험하고 영어 실력을 향상시킬 수 있는 소중한 경험이었습니다.',
        images: ['images/캐나다.png']
    },
    '2015': {
        title: '3x3x3 큐브 30초 안에 맞추기',
        description: '루빅스 큐브에 도전하여 30초 안에 맞추는 목표를 달성했습니다. 집중력과 문제 해결 능력을 기를 수 있었습니다.',
        images: ['images/큐브 사진.webp']
    },
    '2017': {
        title: '토익스피킹 레벨 6, 토익 845점',
        description: '영어 실력을 인정받아 토익스피킹 레벨 6을 달성하고, 토익에서 845점을 받았습니다. 지속적인 노력의 결과입니다.',
        images: ['images/토익 사진.jpg']
    }
};

// 모달 요소
const modalOverlay = document.getElementById('modalOverlay');
const modalClose = document.getElementById('modalClose');
const modalTitle = document.getElementById('modalTitle');
const modalDescription = document.getElementById('modalDescription');
const carouselTrack = document.getElementById('carouselTrack');
const carouselPrev = document.getElementById('carouselPrev');
const carouselNext = document.getElementById('carouselNext');
const carouselIndicators = document.getElementById('carouselIndicators');

// 캐러셀 상태
let currentSlideIndex = 0;
let totalSlides = 0;

// 모달 열기
function openModal(year) {
    const data = timelineData[year];
    if (!data) return;

    // 모달 내용 설정
    modalTitle.textContent = data.title;
    modalDescription.textContent = data.description;

    // 이미지 캐러셀 설정
    setupCarousel(data.images);

    // 모달 표시
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// 모달 닫기
function closeModal() {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
    currentSlideIndex = 0;
}

// 캐러셀 설정
function setupCarousel(images) {
    // 기존 내용 제거
    carouselTrack.innerHTML = '';
    carouselIndicators.innerHTML = '';

    totalSlides = images.length;
    currentSlideIndex = 0;

    // 이미지 슬라이드 생성
    images.forEach((imageSrc, index) => {
        const slide = document.createElement('div');
        slide.className = 'carousel-slide';
        const img = document.createElement('img');
        img.src = imageSrc;
        img.alt = `이미지 ${index + 1}`;
        slide.appendChild(img);
        carouselTrack.appendChild(slide);

        // 인디케이터 생성
        const indicator = document.createElement('button');
        indicator.className = 'carousel-indicator';
        if (index === 0) indicator.classList.add('active');
        indicator.setAttribute('data-index', index);
        indicator.addEventListener('click', () => goToSlide(index));
        carouselIndicators.appendChild(indicator);
    });

    // 버튼 상태 업데이트
    updateCarouselButtons();
    updateCarouselPosition();
}

// 특정 슬라이드로 이동
function goToSlide(index) {
    if (index < 0 || index >= totalSlides) return;
    currentSlideIndex = index;
    updateCarouselPosition();
    updateCarouselButtons();
    updateIndicators();
}

// 다음 슬라이드
function nextSlide() {
    if (currentSlideIndex < totalSlides - 1) {
        currentSlideIndex++;
        updateCarouselPosition();
        updateCarouselButtons();
        updateIndicators();
    }
}

// 이전 슬라이드
function prevSlide() {
    if (currentSlideIndex > 0) {
        currentSlideIndex--;
        updateCarouselPosition();
        updateCarouselButtons();
        updateIndicators();
    }
}

// 캐러셀 위치 업데이트
function updateCarouselPosition() {
    const translateX = -currentSlideIndex * 100;
    carouselTrack.style.transform = `translateX(${translateX}%)`;
}

// 캐러셀 버튼 상태 업데이트
function updateCarouselButtons() {
    carouselPrev.disabled = currentSlideIndex === 0;
    carouselNext.disabled = currentSlideIndex === totalSlides - 1;
}

// 인디케이터 업데이트
function updateIndicators() {
    const indicators = carouselIndicators.querySelectorAll('.carousel-indicator');
    indicators.forEach((indicator, index) => {
        if (index === currentSlideIndex) {
            indicator.classList.add('active');
        } else {
            indicator.classList.remove('active');
        }
    });
}

// 키보드 이벤트 (좌우 화살표)
function handleKeyPress(event) {
    if (!modalOverlay.classList.contains('active')) return;

    if (event.key === 'ArrowLeft') {
        prevSlide();
    } else if (event.key === 'ArrowRight') {
        nextSlide();
    } else if (event.key === 'Escape') {
        closeModal();
    }
}

// 이벤트 리스너 설정
document.addEventListener('DOMContentLoaded', () => {
    // 타임라인 항목 클릭 이벤트
    document.querySelectorAll('.timeline-item').forEach(item => {
        const year = item.getAttribute('data-year');
        const content = item.querySelector('.timeline-content');
        
        content.addEventListener('click', (e) => {
            e.stopPropagation();
            openModal(year);
        });
    });

    // 모달 닫기 버튼
    modalClose.addEventListener('click', closeModal);

    // 오버레이 클릭 시 닫기
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) {
            closeModal();
        }
    });

    // 캐러셀 버튼
    carouselPrev.addEventListener('click', prevSlide);
    carouselNext.addEventListener('click', nextSlide);

    // 키보드 이벤트
    document.addEventListener('keydown', handleKeyPress);

    // 터치 이벤트 (모바일 스와이프)
    let touchStartX = 0;
    let touchEndX = 0;

    carouselTrack.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });

    carouselTrack.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });

    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;

        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // 왼쪽으로 스와이프 (다음)
                nextSlide();
            } else {
                // 오른쪽으로 스와이프 (이전)
                prevSlide();
            }
        }
    }
});

