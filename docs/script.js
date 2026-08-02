// 1. SMOOTH SCROLL FOR NAV BUTTONS
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

// 2. TOOL CARD HOVER GLOW EFFECT - PREMIUM TOUCH
const toolCards = document.querySelectorAll('.tool-card');
toolCards.forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.boxShadow = '0 0 30px rgba(0,229,255,0.3)';
  });
  card.addEventListener('mouseleave', () => {
    if(!card.classList.contains('popular')){
      card.style.boxShadow = 'none';
    } else {
      card.style.boxShadow = '0 0 20px rgba(255,0,200,0.2)';
    }
  });
});

// 3. TRACK WHICH TOOL IS CLICKED - FOR ANALYTICS
document.querySelectorAll('.btn-small').forEach(button => {
  button.addEventListener('click', (e) => {
    const toolName = e.target.closest('.tool-card').querySelector('h3').innerText;
    console.log('User clicked:', toolName);
    // You can send this to Google Analytics later
    // gtag('event', 'tool_click', { 'tool_name': toolName });
  });
});

// 4. OPTIONAL: ADD LOADING ANIMATION ON PAGE LOAD
window.addEventListener('load', () => {
  document.body.style.opacity = '1';
});