const header = document.querySelector('.header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;
  
  if (currentScroll <= 0) {
    header.classList.remove('scroll-up');
    return;
  }
  
  if (currentScroll > lastScroll && !header.classList.contains('scroll-down')) {
    header.classList.remove('scroll-up');
    header.classList.add('scroll-down');
  } else if (currentScroll < lastScroll && header.classList.contains('scroll-down')) {
    header.classList.remove('scroll-down');
    header.classList.add('scroll-up');
  }
  lastScroll = currentScroll;
});

// Office Hours Toggle Function (must be global for onclick to work)
function toggleOfficeHours() {
  const details = document.getElementById('officeHoursDetails');
  const toggle = document.getElementById('officeHoursToggle');
  
  if (details.style.display === 'block') {
    details.style.display = 'none';
    toggle.textContent = '▼';
  } else {
    details.style.display = 'block';
    toggle.textContent = '▲';
  }
}

document.addEventListener('DOMContentLoaded', function() {
  const cards = document.querySelectorAll('.property-card');
  let currentIndex = 0;
  
  // Define the card classes for each position
  const positions = ['card-1', 'card-2', 'card-3'];
  
  function rotateCards() {
    // Remove all position classes from all cards
    cards.forEach(card => {
      card.classList.remove('card-1', 'card-2', 'card-3');
    });
    
    // Assign new position classes based on current index
    cards.forEach((card, index) => {
      // Calculate the position for each card
      const positionIndex = (index - currentIndex + 3) % 3;
      card.classList.add(positions[positionIndex]);
    });
    
    // Increment current index for next rotation
    currentIndex = (currentIndex + 1) % 3;
  }
  
  // Start the slideshow - rotate every 3 seconds
  if (cards.length > 0) {
    setInterval(rotateCards, 3000);
  }

  // Hero left and right animation
  const hero = document.querySelector(".hero");
  const heroLeft = document.querySelector(".hero-left");
  const heroRight = document.querySelector(".hero-right");

  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;
    const triggerPoint = hero.offsetHeight * 0.3;

    if (scrollY > triggerPoint) {
      heroLeft.classList.add("hide-left");
      heroRight.classList.add("hide-right");
    } else {
      heroLeft.classList.remove("hide-left");
      heroRight.classList.remove("hide-right");
    }
  });

  // Parallax About Section
  const aboutSection = document.querySelector(".about-parallax");
  const leftImg = document.querySelector(".parallax-left");
  const rightImg = document.querySelector(".parallax-right");
  const aboutContent = document.querySelector(".parallax-content");

  window.addEventListener("scroll", () => {
    const rect = aboutSection.getBoundingClientRect();
    const inView = rect.top < window.innerHeight && rect.bottom > 0;

    if (inView) {
      aboutSection.classList.add("show");
    }

    const scrollY = window.scrollY;
    leftImg.style.transform = `translateY(${scrollY * 0.08}px)`;
    rightImg.style.transform = `translateY(${scrollY * -0.08}px)`;
  });

  // Fade out About Section when next section appears
  const nextSection = document.querySelector(".get-it-sold-section");

  window.addEventListener("scroll", () => {
    const aboutRect = aboutSection.getBoundingClientRect();
    const nextRect = nextSection.getBoundingClientRect();

    if (nextRect.top < window.innerHeight * 0.45) {
      aboutSection.classList.add("fade-out");
    } else {
      aboutSection.classList.remove("fade-out");
    }
  });

  // Parallax Effect
window.addEventListener("scroll", () => {
  document.querySelectorAll(".parallax-img").forEach(img => {
    let speed = 0.25;
    let offset = window.pageYOffset * speed;
    img.style.transform = `translateY(${offset}px)`;
  });
});


});