
function setupSlider(sliderId) {
    const container = document.getElementById(sliderId);
    
    if (!container) return; 
    const slides = container.querySelectorAll('.slide');
    const dots = container.querySelectorAll('.dot');
    let currentIndex = 0;

    function activateSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        slides[index].classList.add('active');
        dots[index].classList.add('active');
        currentIndex = index;
    }

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            activateSlide(index);
        });
    });

    setInterval(() => {
        let nextIndex = currentIndex + 1;
        if (nextIndex >= slides.length) {
            nextIndex = 0;
        }
        activateSlide(nextIndex);
    }, 5000);
}

setupSlider('slider-1');
setupSlider('slider-2');