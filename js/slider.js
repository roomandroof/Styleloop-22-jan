// Hero Slider
class HeroSlider {
    constructor() {
        this.currentSlide = 0;
        this.slides = document.querySelectorAll('.slide');
        this.totalSlides = this.slides.length;
        this.autoPlayInterval = null;
        
        if (this.totalSlides > 0) {
            this.init();
        }
    }

    init() {
        this.createDots();
        this.attachEventListeners();
        this.startAutoPlay();
        this.updateCounter();
    }

    createDots() {
        const dotsContainer = document.getElementById('sliderDots');
        if (!dotsContainer) return;

        dotsContainer.innerHTML = '';
        for (let i = 0; i < this.totalSlides; i++) {
            const dot = document.createElement('div');
            dot.className = i === 0 ? 'dot active' : 'dot';
            dot.addEventListener('click', () => this.goToSlide(i));
            dotsContainer.appendChild(dot);
        }
    }

    attachEventListeners() {
        const prevBtn = document.getElementById('sliderPrev');
        const nextBtn = document.getElementById('sliderNext');

        if (prevBtn) {
            prevBtn.addEventListener('click', () => this.prevSlide());
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', () => this.nextSlide());
        }

        // Pause on hover
        const sliderContainer = document.getElementById('heroSlider');
        if (sliderContainer) {
            sliderContainer.addEventListener('mouseenter', () => this.stopAutoPlay());
            sliderContainer.addEventListener('mouseleave', () => this.startAutoPlay());
        }
    }

    goToSlide(index) {
        this.slides[this.currentSlide].classList.remove('active');
        
        const dots = document.querySelectorAll('.dot');
        if (dots[this.currentSlide]) {
            dots[this.currentSlide].classList.remove('active');
        }

        this.currentSlide = index;
        
        this.slides[this.currentSlide].classList.add('active');
        if (dots[this.currentSlide]) {
            dots[this.currentSlide].classList.add('active');
        }

        this.updateCounter();
    }

    nextSlide() {
        const nextIndex = (this.currentSlide + 1) % this.totalSlides;
        this.goToSlide(nextIndex);
    }

    prevSlide() {
        const prevIndex = (this.currentSlide - 1 + this.totalSlides) % this.totalSlides;
        this.goToSlide(prevIndex);
    }

    startAutoPlay() {
        this.stopAutoPlay();
        this.autoPlayInterval = setInterval(() => {
            this.nextSlide();
        }, 5000);
    }

    stopAutoPlay() {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
            this.autoPlayInterval = null;
        }
    }

    updateCounter() {
        const counter = document.getElementById('sliderCounter');
        if (counter) {
            counter.innerHTML = `<span style="font-weight: 700;">${this.currentSlide + 1}</span> / ${this.totalSlides}`;
        }
    }
}

// Initialize slider when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new HeroSlider();
});
