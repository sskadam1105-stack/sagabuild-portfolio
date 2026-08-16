// ============ Navbar scroll effect ============
const navbar = document.getElementById('navbar');
if (navbar) {
  const onScroll = () => {
    if (window.scrollY > 12) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

// ============ Mobile menu ============
const hamburgerBtn = document.getElementById('hamburgerBtn');
const mobileMenu = document.getElementById('mobileMenu');
if (hamburgerBtn && mobileMenu) {
  hamburgerBtn.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('open');
    hamburgerBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      hamburgerBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

// ============ Scroll reveal ============
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && revealEls.length) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  revealEls.forEach(el => io.observe(el));
} else {
  revealEls.forEach(el => el.classList.add('in'));
}

// ============ Contact form (front-end only placeholder) ============
const inquiryForm = document.getElementById('inquiryForm');
if (inquiryForm) {
  inquiryForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = inquiryForm.querySelector('.form-submit');
    const original = btn.textContent;
    btn.textContent = 'Sent — We\'ll be in touch';
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = original;
      btn.disabled = false;
      inquiryForm.reset();
    }, 3200);
    // NOTE: Connect this form to a real backend endpoint or form service
    // (e.g. Formspree, a Django view, or an email API) to actually receive inquiries.
  });
}


/* =========================================================
   SMARTDESK ERP SCREENSHOT SLIDER
========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    const slider = document.getElementById("screenshotSlider");
    const prevButton = document.getElementById("screenshotPrev");
    const nextButton = document.getElementById("screenshotNext");
    const progressBar = document.getElementById("screenshotProgressBar");

    if (!slider || !prevButton || !nextButton) {
        return;
    }


    /* =====================================================
       GET CARD
    ===================================================== */

    function getCard() {
        return slider.querySelector(".screenshot-card");
    }


    /* =====================================================
       GET SCROLL AMOUNT
    ===================================================== */

    function getScrollAmount() {

        const card = getCard();

        if (!card) {
            return 400;
        }

        const styles = window.getComputedStyle(slider);

        const gap = parseFloat(styles.columnGap) || 24;

        return card.offsetWidth + gap;
    }


    /* =====================================================
       UPDATE BUTTONS + PROGRESS
    ===================================================== */

    function updateSlider() {

        const maxScroll =
            slider.scrollWidth - slider.clientWidth;

        const currentScroll =
            slider.scrollLeft;


        /* Previous */

        if (currentScroll <= 5) {
            prevButton.disabled = true;
        } else {
            prevButton.disabled = false;
        }


        /* Next */

        if (currentScroll >= maxScroll - 5) {
            nextButton.disabled = true;
        } else {
            nextButton.disabled = false;
        }


        /* Progress */

        if (maxScroll <= 0) {

            progressBar.style.width = "100%";

        } else {

            const percentage =
                (currentScroll / maxScroll) * 100;

            progressBar.style.width =
                percentage + "%";
        }
    }


    /* =====================================================
       NEXT BUTTON
    ===================================================== */

    nextButton.addEventListener("click", function () {

        slider.scrollBy({
            left: getScrollAmount(),
            top: 0,
            behavior: "smooth"
        });

    });


    /* =====================================================
       PREVIOUS BUTTON
    ===================================================== */

    prevButton.addEventListener("click", function () {

        slider.scrollBy({
            left: -getScrollAmount(),
            top: 0,
            behavior: "smooth"
        });

    });


    /* =====================================================
       SCROLL
    ===================================================== */

    slider.addEventListener(
        "scroll",
        updateSlider,
        { passive: true }
    );


    /* =====================================================
       RESIZE
    ===================================================== */

    window.addEventListener(
        "resize",
        updateSlider
    );


    /* =====================================================
       MOUSE DRAG
    ===================================================== */

    let isDragging = false;
    let startX = 0;
    let startScroll = 0;


    slider.addEventListener("mousedown", function (event) {

        isDragging = true;

        startX = event.pageX;

        startScroll = slider.scrollLeft;

        slider.style.cursor = "grabbing";

    });


    slider.addEventListener("mousemove", function (event) {

        if (!isDragging) {
            return;
        }

        event.preventDefault();

        const distance =
            event.pageX - startX;

        slider.scrollLeft =
            startScroll - distance;

    });


    function stopDragging() {

        isDragging = false;

        slider.style.cursor = "grab";

    }


    slider.addEventListener(
        "mouseup",
        stopDragging
    );

    slider.addEventListener(
        "mouseleave",
        stopDragging
    );


    /* =====================================================
       TOUCH / MOBILE
       Browser handles native swipe automatically.
    ===================================================== */


    /* =====================================================
       INITIALIZE
    ===================================================== */

    updateSlider();

});
