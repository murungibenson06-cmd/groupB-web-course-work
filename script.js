// gallery css begin
let currentSlide = 0;

function moveSlide(step) {
    const slider = document.querySelector(".slider");
    const totalSlides = slider.children.length;

    currentSlide = (currentSlide + step + totalSlides) % totalSlides;

    slider.style.transform = `translateX(-${currentSlide * 100}%)`;
}

// gallery css end

    // Add 'pop' on pointer enter, remove on pointer leave
    container.addEventListener('pointerenter', (e) => {
      const card = e.target.closest('.card');
      if (!card) return;
      card.classList.add('pop');
      card.setAttribute('aria-pressed', 'true');
    }, { capture: true });

    container.addEventListener('pointerleave', (e) => {
      const card = e.target.closest('.card');
      if (!card) return;
      card.classList.remove('pop');
      card.setAttribute('aria-pressed', 'false');
    }, { capture: true });

// // Scroll to Top
// document.querySelectorAll('backToTop').forEach(btn => {
//   btn.addEventListener('click', () => {
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//   });
// });

// // Smooth scroll
// function scrollToSection(backTopTop) {
//   const section = document.getElementById('backToTop');
//   if(section) section.scrollIntoView({ behavior: 'smooth' });
// }
 document.getElementById("backToTop").onclick = function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
// blog script
 // Use event delegation for efficiency
    const container = document.body;

    // Add 'pop' on pointer enter, remove on pointer leave
    container.addEventListener('pointerenter', (e) => {
      const card = e.target.closest('.post');
      if (!card) return;
      card.classList.add('pop');
      card.setAttribute('aria-pressed', 'true');
    }, { capture: true });

    container.addEventListener('pointerleave', (e) => {
      const card = e.target.closest('.post');
      if (!card) return;
      card.classList.remove('pop');
      card.setAttribute('aria-pressed', 'false');
    }, { capture: true });
