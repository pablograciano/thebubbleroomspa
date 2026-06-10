// Shared nav HTML — included via script tag on each page
document.addEventListener('DOMContentLoaded', () => {
  const navHTML = `
  <div class="bubbles-bg"></div>
  <nav>
    <div class="nav-inner">
      <a href="./index.html" class="nav-logo">The Bubble<span>Room</span></a>
      <div class="nav-links">
        <a href="./index.html">Home</a>
        <a href="./services.html">Services</a>
        <a href="./treatments.html">Treatments</a>
        <a href="./pricing.html">Pricing</a>
        <a href="./tips.html">Skin Tips</a>
        <a href="./contact.html">Contact</a>
        <a href="./contact.html" class="nav-cta">Book Now</a>
      </div>
      <div class="hamburger" aria-label="Menu">
        <span></span><span></span><span></span>
      </div>
    </div>
  </nav>`;
  document.body.insertAdjacentHTML('afterbegin', navHTML);
});
