// ==================== SMOOTH SCROLL ====================
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// ==================== COUNTER ANIMATION ====================
const counters = document.querySelectorAll(".counter");
const speed = 200;

const animateCounter = (counter) => {
  const target = +counter.getAttribute("data-target");
  const increment = target / speed;
  let count = 0;

  const updateCount = () => {
    count += increment;
    if (count < target) {
      counter.innerText = Math.ceil(count).toLocaleString();
      requestAnimationFrame(updateCount);
    } else {
      counter.innerText = target.toLocaleString();
    }
  };
  updateCount();
};

// Intersection Observer for counter
const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && entry.target.innerText === "0") {
        animateCounter(entry.target);
      }
    });
  },
  { threshold: 0.5 },
);

counters.forEach((counter) => {
  counterObserver.observe(counter);
});

// ==================== BACK TO TOP BUTTON ====================
const backToTopButton = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  if (window.pageYOffset > 300) {
    backToTopButton.classList.add("show");
  } else {
    backToTopButton.classList.remove("show");
  }
});

if (backToTopButton) {
  backToTopButton.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}

// ==================== NAVBAR SCROLL EFFECT ====================
const navbar = document.querySelector(".navbar");
let lastScroll = 0;

window.addEventListener("scroll", () => {
  const currentScroll = window.pageYOffset;

  if (currentScroll > 100) {
    navbar.style.boxShadow = "0 4px 20px rgba(0, 0, 0, 0.1)";
  } else {
    navbar.style.boxShadow = "0 1px 3px rgba(0, 0, 0, 0.05)";
  }

  lastScroll = currentScroll;
});

// ==================== ANIMATION ON SCROLL ====================
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

// Observe all cards and sections
document.addEventListener("DOMContentLoaded", () => {
  const animatedElements = document.querySelectorAll(
    ".doc-card, .feature-card, .category-card, .testimonial-card, .step-card",
  );

  animatedElements.forEach((el, index) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "all 0.6s ease";
    el.style.transitionDelay = `${index * 0.1}s`;
    observer.observe(el);
  });
});

// ==================== SEARCH BAR FUNCTIONALITY ====================
const searchInput = document.querySelector(
  ".search-bar-hero input, .search-bar-container input",
);
const searchButton = document.querySelector(
  ".search-bar-hero button, .search-bar-container button",
);

if (searchButton) {
  searchButton.addEventListener("click", () => {
    const query = searchInput.value.trim();
    if (query) {
      // Redirect to search page with query
      window.location.href = `digital-docs.html?search=${encodeURIComponent(query)}`;
    }
  });
}

if (searchInput) {
  searchInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      searchButton.click();
    }
  });
}

// ==================== CART FUNCTIONALITY ====================
let cart = JSON.parse(localStorage.getItem("smartdocs_cart")) || [];

function updateCartBadge() {
  const badge = document.querySelector(".cart-badge");
  if (badge) {
    const totalItems = cart.reduce(
      (sum, item) => sum + (item.quantity || 1),
      0,
    );
    badge.textContent = totalItems;
    badge.style.display = totalItems > 0 ? "flex" : "none";
  }
}

function addToCart(product) {
  const existingItem = cart.find((item) => item.id === product.id);

  if (existingItem) {
    existingItem.quantity = (existingItem.quantity || 1) + 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  localStorage.setItem("smartdocs_cart", JSON.stringify(cart));
  updateCartBadge();
  showNotification("Đã thêm vào giỏ hàng!", "success");
}

// Add to cart button handlers
document.addEventListener("click", (e) => {
  if (e.target.closest(".btn-primary.btn-sm")) {
    const card = e.target.closest(".doc-card");
    if (card) {
      const product = {
        id: Math.random().toString(36).substr(2, 9),
        title: card.querySelector(".doc-title").textContent,
        price: card.querySelector(".doc-price").textContent,
        image: card.querySelector("img").src,
        type: card.querySelector(".badge-type").textContent,
      };
      addToCart(product);
    }
  }
});

// Initialize cart badge on page load
updateCartBadge();

// ==================== NOTIFICATION SYSTEM ====================
function showNotification(message, type = "info") {
  const notification = document.createElement("div");
  notification.className = `notification notification-${type}`;
  notification.innerHTML = `
        <i class="fa-solid fa-check-circle"></i>
        <span>${message}</span>
    `;

  notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 30px;
        background: ${type === "success" ? "#10b981" : "#3b82f6"};
        color: white;
        padding: 16px 24px;
        border-radius: 12px;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
        z-index: 9999;
        display: flex;
        align-items: center;
        gap: 12px;
        font-weight: 600;
        animation: slideInRight 0.4s ease, slideOutRight 0.4s ease 2.6s;
    `;

  document.body.appendChild(notification);

  setTimeout(() => {
    notification.remove();
  }, 3000);
}

// Add notification animations
const style = document.createElement("style");
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ==================== LAZY LOADING IMAGES ====================
if ("IntersectionObserver" in window) {
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target;
        if (img.dataset.src) {
          img.src = img.dataset.src;
          img.removeAttribute("data-src");
        }
        observer.unobserve(img);
      }
    });
  });

  document.querySelectorAll("img[data-src]").forEach((img) => {
    imageObserver.observe(img);
  });
}

// ==================== MOBILE MENU ====================
const navbarToggler = document.querySelector(".navbar-toggler");
const navbarCollapse = document.querySelector(".navbar-collapse");

if (navbarToggler) {
  navbarToggler.addEventListener("click", () => {
    setTimeout(() => {
      if (navbarCollapse.classList.contains("show")) {
        document.body.style.overflow = "hidden";
      } else {
        document.body.style.overflow = "";
      }
    }, 350);
  });
}

// Close mobile menu when clicking outside
document.addEventListener("click", (e) => {
  if (navbarCollapse && navbarCollapse.classList.contains("show")) {
    if (!e.target.closest(".navbar")) {
      const bsCollapse = new bootstrap.Collapse(navbarCollapse, {
        toggle: true,
      });
      document.body.style.overflow = "";
    }
  }
});

// ==================== FORM VALIDATION ====================
function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

// Newsletter subscription
const newsletterForm = document.querySelector(".footer .input-group");
if (newsletterForm) {
  const input = newsletterForm.querySelector('input[type="email"]');
  const button = newsletterForm.querySelector("button");

  button.addEventListener("click", (e) => {
    e.preventDefault();
    const email = input.value.trim();

    if (!email) {
      showNotification("Vui lòng nhập email!", "error");
      return;
    }

    if (!validateEmail(email)) {
      showNotification("Email không hợp lệ!", "error");
      return;
    }

    // Simulate API call
    button.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i>';
    button.disabled = true;

    setTimeout(() => {
      showNotification(
        "Đăng ký thành công! Cảm ơn bạn đã quan tâm.",
        "success",
      );
      input.value = "";
      button.innerHTML = '<i class="fa-solid fa-paper-plane"></i>';
      button.disabled = false;
    }, 1000);
  });
}

// ==================== FILTER & SORT (for listing pages) ====================
function filterDocuments(category) {
  const cards = document.querySelectorAll(".doc-card");
  cards.forEach((card) => {
    const cardCategory = card.dataset.category;
    if (category === "all" || cardCategory === category) {
      card.style.display = "block";
      setTimeout(() => {
        card.style.opacity = "1";
        card.style.transform = "translateY(0)";
      }, 10);
    } else {
      card.style.opacity = "0";
      card.style.transform = "translateY(20px)";
      setTimeout(() => {
        card.style.display = "none";
      }, 300);
    }
  });
}

function sortDocuments(sortBy) {
  const container = document.querySelector(".row.g-4");
  if (!container) return;

  const cards = Array.from(
    container
      .querySelectorAll(".doc-card")
      .map((card) => card.closest(".col-lg-3, .col-md-4, .col-sm-6")),
  );

  cards.sort((a, b) => {
    const cardA = a.querySelector(".doc-card");
    const cardB = b.querySelector(".doc-card");

    if (sortBy === "price-low") {
      return parsePrice(cardA) - parsePrice(cardB);
    } else if (sortBy === "price-high") {
      return parsePrice(cardB) - parsePrice(cardA);
    } else if (sortBy === "rating") {
      return parseRating(cardB) - parseRating(cardA);
    } else if (sortBy === "downloads") {
      return parseDownloads(cardB) - parseDownloads(cardA);
    }
    return 0;
  });

  cards.forEach((card) => container.appendChild(card));
}

function parsePrice(card) {
  const priceText = card.querySelector(".doc-price").textContent;
  return parseInt(priceText.replace(/\D/g, "")) || 0;
}

function parseRating(card) {
  const ratingText = card.querySelector(".doc-stats .fa-star").parentElement
    .textContent;
  return parseFloat(ratingText) || 0;
}

function parseDownloads(card) {
  const downloadText = card.querySelector(".doc-stats .fa-download")
    ?.parentElement.textContent;
  return parseInt(downloadText?.replace(/\D/g, "")) || 0;
}

// ==================== LOADING ANIMATION ====================
window.addEventListener("load", () => {
  document.body.classList.add("loaded");
});

// ==================== CONSOLE BRANDING ====================
console.log(
  "%c🎓 SMART-DOCS",
  "font-size: 24px; font-weight: bold; color: #2563eb;",
);
console.log(
  "%cNền tảng trao đổi tài liệu sinh viên",
  "font-size: 14px; color: #6b7280;",
);
console.log(
  "%cPhát triển bởi: Sinh viên năm 2026",
  "font-size: 12px; color: #9ca3af;",
);
