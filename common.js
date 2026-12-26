document.documentElement.classList.add("js-ready");

document.addEventListener("DOMContentLoaded", () => {
  // 1. Dynamic Footer Year
  const yearEl = document.getElementById("copyright-year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // 2. Active Page Highlight in Navbar & 3-Dot Menu
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("[data-page]").forEach(link => {
    if (link.getAttribute("data-page") === currentPage) {
      link.classList.add("nav-link-active");
    }
  });

  // 3. Mobile Top-Right 3-Dot Menu Toggle
  const menuBtn = document.getElementById("mobile-menu-btn");
  const menuDropdown = document.getElementById("mobile-menu-dropdown");

  function closeMenu() {
    if (!menuDropdown || !menuBtn) return;
    menuDropdown.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  }

  if (menuBtn && menuDropdown) {
    menuBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = menuDropdown.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
    });

    document.addEventListener("click", (e) => {
      if (!menuDropdown.contains(e.target) && !menuBtn.contains(e.target)) {
        closeMenu();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMenu();
    });
  }

  // 4. Safe Scroll Reveal
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
  } else {
    document.querySelectorAll(".reveal").forEach(el => el.classList.add("active"));
  }
    // 5. Clean Button & Pill Tap Ripple (All Pages)
  document.addEventListener("pointerdown", (e) => {
    const btn = e.target.closest("button, .btn-marigold, .btn-aubergine, .social-pill");
    if (!btn) return;
    btn.classList.add("tap-ripple-host");
    const rect = btn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 0.6;
    const ripple = document.createElement("span");
    ripple.className = "tap-ripple";
    ripple.style.width = `${size}px`;
    ripple.style.height = `${size}px`;
    ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
    ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 500);
  });

});
/* =========================================
   SIDE FLOATING FEEDBACK SYSTEM (ALL PAGES)
   ========================================= */
const REVIEWS_WEB_APP_URL = "https://script.google.com/macros/s/AKfycbwwC_RHHcdOzQJRvIBgdVWz830i-QHuaBgz58pUfORcSqPmbohx_WFgi8Fdytdwr5TY/exec";
const GOOGLE_REVIEW_URL = "https://g.page/r/CeFG1J84iD-tEBM/review";

document.addEventListener("DOMContentLoaded", () => {
  const fbWrap = document.createElement("div");
  fbWrap.innerHTML = `
    <button id="fb-side-btn" type="button" aria-label="Give Feedback">★ FEEDBACK</button>
    <div id="fb-backdrop" role="dialog" aria-modal="true" aria-labelledby="fb-title">
      <div class="fb-modal">
        <button id="fb-close" type="button" aria-label="Close" style="position:absolute;top:14px;right:14px;width:32px;height:32px;border-radius:9999px;background:#EEF2F6;color:#3A0F34;font-weight:700;cursor:pointer;">✕</button>
        <div style="font-family:'JetBrains Mono',monospace;font-size:10px;font-weight:700;color:#B86E00;letter-spacing:0.08em;text-transform:uppercase;margin-bottom:4px;">TECH ASTRAA REVIEWS</div>
        <h3 id="fb-title" style="font-family:'Space Grotesk',sans-serif;font-size:20px;font-weight:700;color:#3A0F34;margin-bottom:4px;">Share Your Feedback</h3>
        <p style="font-size:12px;color:#522B4C;margin-bottom:14px;">Your review goes directly to Sarthak &amp; helps improve Tech Astraa.</p>

        <form id="fb-form" style="display:flex;flex-direction:column;gap:10px;">
          <div id="fb-stars" style="display:flex;gap:6px;margin-bottom:2px;" aria-label="Star Rating">
            <span class="fb-star active" data-val="1">★</span>
            <span class="fb-star active" data-val="2">★</span>
            <span class="fb-star active" data-val="3">★</span>
            <span class="fb-star active" data-val="4">★</span>
            <span class="fb-star active" data-val="5">★</span>
          </div>
          <input id="fb-name" type="text" required placeholder="Your Name *" style="padding:10px 14px;border-radius:14px;border:1.5px solid rgba(58,15,52,0.18);font-size:13px;color:#3A0F34;" />
          <input id="fb-biz" type="text" placeholder="Business / Shop Name (optional)" style="padding:10px 14px;border-radius:14px;border:1.5px solid rgba(58,15,52,0.18);font-size:13px;color:#3A0F34;" />
          <textarea id="fb-msg" rows="3" required placeholder="Write a quick review or suggestion... *" style="padding:10px 14px;border-radius:14px;border:1.5px solid rgba(58,15,52,0.18);font-size:13px;color:#3A0F34;resize:none;"></textarea>
          <button id="fb-submit" type="submit" class="btn-marigold" style="padding:12px;border-radius:9999px;font-weight:700;font-size:13px;cursor:pointer;">Submit Review →</button>
          
          <div id="fb-status" style="font-size:12.5px;text-align:center;font-weight:600;line-height:1.45;padding-top:2px;"></div>
          <a id="fb-google-btn" href="#" target="_blank" rel="noopener noreferrer"
             style="display:none;text-align:center;background:#3A0F34;color:#F09C12;border:1.5px solid #D98200;padding:11px;border-radius:9999px;font-weight:700;font-size:13px;text-decoration:none;margin-top:4px;">
             ⭐ Rate us on Google Maps →
          </a>
        </form>
      </div>
    </div>
  `;
  document.body.appendChild(fbWrap);

  const sideBtn = document.getElementById("fb-side-btn");
  const backdrop = document.getElementById("fb-backdrop");
  const closeBtn = document.getElementById("fb-close");
  const form = document.getElementById("fb-form");
  const statusEl = document.getElementById("fb-status");
  const submitBtn = document.getElementById("fb-submit");
  const gBtn = document.getElementById("fb-google-btn");
  let selectedRating = 5;

    const ratingMessages = {
    5: { text: "5★! Dil jeet liya bhai. Ek tap aur — Google par bhi chaap chhod do. 👑", color: "#15803D" },
    4: { text: "4★! Mazaa aa gaya. Ab bas Google par bhi apni mohar laga do. ✨", color: "#15803D" },
    3: { text: "Noted! Agli baar 5★ wala scene banayenge. 🔧", color: "#B86E00" },
    2: { text: "Message seedha Sarthak tak gaya hai. Isse solid fix karenge. 🤝", color: "#B91C1C" },
    1: { text: "Message seedha Sarthak tak gaya hai. Isse solid fix karenge. 🤝", color: "#B91C1C" }
  };


  sideBtn.addEventListener("click", () => {
    statusEl.textContent = "";
    gBtn.style.display = "none";
    backdrop.classList.add("open");
  });
  closeBtn.addEventListener("click", () => backdrop.classList.remove("open"));
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) backdrop.classList.remove("open");
  });

  document.querySelectorAll(".fb-star").forEach(star => {
    star.addEventListener("click", () => {
      selectedRating = Number(star.dataset.val);
      document.querySelectorAll(".fb-star").forEach(s => {
        s.classList.toggle("active", Number(s.dataset.val) <= selectedRating);
      });
    });
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";
    statusEl.textContent = "";
    gBtn.style.display = "none";

    const currentRating = selectedRating;
    const nameVal = document.getElementById("fb-name").value.trim();
    const bizVal = document.getElementById("fb-biz").value.trim();
    const msgVal = document.getElementById("fb-msg").value.trim();

    try {
      await fetch(REVIEWS_WEB_APP_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: nameVal,
          business: bizVal,
          rating: currentRating,
          message: msgVal
        })
      });

      const reply = ratingMessages[currentRating] || ratingMessages[5];
      statusEl.style.color = reply.color;
      statusEl.textContent = reply.text;

           if (currentRating >= 4 && GOOGLE_REVIEW_URL && !GOOGLE_REVIEW_URL.includes("PASTE_YOUR")) {
        if (navigator.clipboard && msgVal) {
          navigator.clipboard.writeText(msgVal).catch(() => {});
        }
        gBtn.href = GOOGLE_REVIEW_URL;
        gBtn.style.display = "block";
        setTimeout(() => {
          window.open(GOOGLE_REVIEW_URL, "_blank", "noopener,noreferrer");
        }, 1200);
      }

      form.reset();
      selectedRating = 5;
      document.querySelectorAll(".fb-star").forEach(s => s.classList.add("active"));
    } catch (err) {
      console.error("Feedback error:", err);
      statusEl.style.color = "#B91C1C";
      statusEl.textContent = "Could not send. Please try again.";
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Submit Review →";
    }
  });
});

 /* =========================================
   AUTO-INJECT TECH ASTRAA PILL FOOTER
   ========================================= */
/* =========================================
   AUTO-INJECT TECH ASTRAA PILL FOOTER (ALL STYLES INLINE)
   ========================================= */
document.addEventListener("DOMContentLoaded", () => {
  const oldFooter = document.querySelector("footer");
  if (oldFooter) oldFooter.remove();

  const footer = document.createElement("footer");
  footer.style.cssText = "width:100%;padding:28px 0 0;margin-top:40px;display:flex;flex-direction:column;align-items:center;gap:20px;font-family:'Space Grotesk',sans-serif;";
  footer.innerHTML = `
    <div style="width:calc(100% - 32px);max-width:960px;display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;padding:14px 22px;border-radius:9999px;background:rgba(255,255,255,0.88);backdrop-filter:blur(10px);border:1.5px solid rgba(58,15,52,0.14);box-shadow:0 10px 30px rgba(58,15,52,0.06);box-sizing:border-box;">
      
      <div style="font-size:15px;font-weight:800;color:#3A0F34;letter-spacing:0.04em;white-space:nowrap;">
        TECH <span style="color:#D98200;">ASTRAA</span>
      </div>

      <div style="display:flex;flex-direction:row;align-items:center;gap:10px;">
        <a href="mailto:sarthakyadav8225@gmail.com" title="Email" aria-label="Email"
           style="width:36px;height:36px;border-radius:9999px;display:inline-flex;align-items:center;justify-content:center;color:#3A0F34;border:1px solid rgba(58,15,52,0.16);background:#FFFFFF;text-decoration:none;">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="2" y="4" width="20" height="16" rx="3"/><path d="m22 7-10 6L2 7"/>
          </svg>
        </a>
        <a href="https://instagram.com/techastraa" target="_blank" rel="noopener noreferrer" title="Instagram" aria-label="Instagram"
           style="width:36px;height:36px;border-radius:9999px;display:inline-flex;align-items:center;justify-content:center;color:#3A0F34;border:1px solid rgba(58,15,52,0.16);background:#FFFFFF;text-decoration:none;">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
          </svg>
        </a>
        <a href="https://t.me/techastraa" target="_blank" rel="noopener noreferrer" title="Telegram" aria-label="Telegram"
           style="width:36px;height:36px;border-radius:9999px;display:inline-flex;align-items:center;justify-content:center;color:#3A0F34;border:1px solid rgba(58,15,52,0.16);background:#FFFFFF;text-decoration:none;">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
            <path d="M21.93 4.62a1.2 1.2 0 0 0-1.22-.22L2.94 11.27a1.15 1.15 0 0 0 .06 2.17l4.53 1.48 1.76 5.47a1 1 0 0 0 1.72.37l2.58-2.66 4.74 3.49a1.2 1.2 0 0 0 1.88-.72l2.9-15.13a1.2 1.2 0 0 0-.18-1.12zM9.2 14.3l8.6-5.43-6.64 6.53-.26 3.04-1.36-4.14z"/>
          </svg>
        </a>
        <a href="https://www.snapchat.com/add/tech.astra" target="_blank" rel="noopener noreferrer" title="Snapchat" aria-label="Snapchat"
           style="width:36px;height:36px;border-radius:9999px;display:inline-flex;align-items:center;justify-content:center;color:#3A0F34;border:1px solid rgba(58,15,52,0.16);background:#FFFFFF;text-decoration:none;">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
            <path d="M12 2.5c-2.9 0-4.9 2.1-4.9 5.3v2.3c-.4.2-1 .1-1.3-.1-.3-.2-.7-.2-.9 0-.3.3-.2.8.2 1 .5.3 1.2.6 1.8.8-.1.9-.6 2.1-2.2 2.8-.4.2-.5.6-.3 1 .2.3.7.5 1.6.7.2 0 .4.2.5.4.1.4.2.8.6.9.5.1 1.1 0 1.7.1.8.1 1.5.7 3.2.7s2.4-.6 3.2-.7c.6-.1 1.2 0 1.7-.1.4-.1.5-.5.6-.9.1-.2.3-.4.5-.4.9-.2 1.4-.4 1.6-.7.2-.4.1-.8-.3-1-1.6-.7-2.1-1.9-2.2-2.8.6-.2 1.3-.5 1.8-.8.4-.2.5-.7.2-1-.2-.2-.6-.2-.9 0-.3.2-.9.3-1.3.1V7.8c0-3.2-2-5.3-4.9-5.3z"/>
          </svg>
        </a>
      </div>

      <a href="https://wa.me/919720328225?text=Hi%20there!%20I%20visited%20Tech%20Astraa."
         target="_blank" rel="noopener noreferrer"
         style="display:inline-flex;align-items:center;gap:8px;padding:9px 18px;border-radius:9999px;background:#3A0F34;color:#F09C12;font-size:13px;font-weight:700;text-decoration:none;white-space:nowrap;">
        <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.07c-.24.68-1.42 1.31-1.95 1.39-.5.07-1.13.1-1.82-.11-.42-.13-.96-.31-1.65-.61-2.91-1.26-4.81-4.21-4.96-4.41-.15-.2-1.18-1.57-1.18-3 0-1.42.75-2.12 1.01-2.41.27-.29.58-.36.77-.36.2 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.83 2.01.9 2.16.07.15.12.32.02.52-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.3-.13.59.17.29.76 1.25 1.63 2.02 1.12 1 2.07 1.31 2.36 1.46.29.15.46.12.63-.07.17-.2.73-.85.92-1.14.2-.29.39-.24.66-.15.27.1 1.71.81 2 .95.29.15.49.22.56.34.07.12.07.7-.17 1.38z"/>
        </svg>
        <span>+91 9720328225</span>
      </a>
    </div>

    <div style="width:100%;background:#111111;color:rgba(255,255,255,0.85);text-align:center;font-size:12px;font-weight:500;letter-spacing:0.03em;padding:12px 16px;box-sizing:border-box;">
      © 2026 Tech Astraa. All rights reserved.
    </div>
  `;
  document.body.appendChild(footer);
});
