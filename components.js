(function () {
  const headerMarkup = `
    <header>
      <a href="index.html" aria-label="Zariin home">
        <img src="images/Logo-Zariin-for-Web.webp" alt="Zariin">
      </a>
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="primary-navigation" aria-label="Open navigation">
        <span></span>
        <span></span>
        <span></span>
      </button>
      <nav class="nav-bar" id="primary-navigation" aria-label="Main navigation">
        <ul>
          <li class="mobile-nav-only"><a href="index.html">Home</a></li>
          <li><a href="New.html">NewArrival</a></li>
          <li><a href="gift.html">Gifting</a></li>
          <li><a href="Zodiac.html">Zodiac</a></li>
          <li><a href="wedding.html">Wedding</a></li>
          <li class="mobile-nav-only"><a href="contact.html">Register</a></li>
          <li class="mobile-nav-only"><a href="footer-info.html">More Information</a></li>
        </ul>
      </nav>
    </header>`;

  const footerMarkup = `
    <footer>
      <div class="footer-container">
        <h1><strong># Wear Jewels Every day</strong></h1>
        <div class="footer-content">
          <div class="footer-column">
            <h2>About</h2>
            <a href="footer-info.html#designers-team">Designers &amp; Team</a>
            <a href="footer-info.html#core-values">Zariin Core Values</a>
            <a href="footer-info.html#community">Real Women by Zariin</a>
            <a href="footer-info.html#support">Zariin Supports</a>
            <a href="footer-info.html#press">Celebrities</a>
          </div>
          <div class="footer-column">
            <h2>Shop With Us</h2>
            <a href="footer-info.html#wholesale">Wholesale Information</a>
            <a href="footer-info.html#appointment">Book an Appointment</a>
            <a href="footer-info.html#order-tracking">Track your order</a>
            <a href="footer-info.html#terms">Terms &amp; Conditions</a>
            <a href="footer-info.html#shipping-returns">Shipping &amp; Returns</a>
          </div>
          <div class="footer-column">
            <h2>Information</h2>
            <a href="footer-info.html#privacy-policy">Privacy Policy</a>
            <a href="index.html#shop-categories">Necklace</a>
            <a href="footer-info.html#refund-policy">Refund Policy</a>
            <a href="footer-info.html#contact-us">Contact Us</a>
            <a href="footer-info.html#faq">FAQs</a>
          </div>
          <div class="footer-column">
            <h2>Popular Categories</h2>
            <a href="index.html#shop-categories">Earrings</a>
            <a href="index.html#shop-categories">Rings</a>
            <a href="index.html#shop-categories">Bracelets &amp; Cuffs</a>
            <a href="New.html">Jewellery Sets</a>
          </div>
        </div>
        <div class="footer-bottom">
          <h2>Join Us On Socials</h2>
          <div class="social-icons">
            <a href="https://www.facebook.com/zariinjewelry" aria-label="Facebook">
              <img src="images/facebook.png" alt="">
            </a>
            <a href="https://www.instagram.com/zariinjewelry/" aria-label="Instagram">
              <img src="images/instagram.png" alt="">
            </a>
            <a href="https://in.pinterest.com/zariinjewelry/" aria-label="Pinterest">
              <img src="images/printest.jpg" alt="">
            </a>
          </div>
          <a href="mailto:orders@zariin.com">For Queries: orders@zariin.com</a>
          <a href="tel:+919717761833">+91 9717761833 | MON - SAT | 10 AM - 6 PM (IST)</a>
          <a href="https://maps.google.com/?q=C-18%2C%202nd%20Floor%2C%20Vasant%20Vihar%2C%20Block%20C%2C%20New%20Delhi%20-%20110057">
            C-18, 2nd Floor, Vasant Vihar, Block C, New Delhi - 110057
          </a>
          <p class="rights">All Rights Reserved © 2025</p>
        </div>
      </div>
    </footer>`;

  const existingHeader = document.querySelector("header");
  const existingFooter = document.querySelector("footer");

  if (existingHeader) {
    existingHeader.outerHTML = headerMarkup;
  } else {
    document.body.insertAdjacentHTML("afterbegin", headerMarkup);
  }

  if (existingFooter) {
    existingFooter.outerHTML = footerMarkup;
  } else {
    document.body.insertAdjacentHTML("beforeend", footerMarkup);
  }

  const header = document.querySelector("header");
  const toggle = header.querySelector(".nav-toggle");
  const navigation = header.querySelector(".nav-bar");

  function closeNavigation() {
    header.classList.remove("menu-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open navigation");
  }

  toggle.addEventListener("click", function () {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    header.classList.toggle("menu-open", !isOpen);
    toggle.setAttribute("aria-expanded", String(!isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  });

  navigation.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", closeNavigation);
  });

  document.addEventListener("click", function (event) {
    if (!header.contains(event.target)) closeNavigation();
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeNavigation();
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 768) closeNavigation();
  });
})();
