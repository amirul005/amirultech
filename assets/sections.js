const counters=document.querySelectorAll(".counter");let countersAnimated=!1;function animateCounters(){countersAnimated||(counters.forEach(e=>{const t=+e.getAttribute("data-target"),s=performance.now();requestAnimationFrame(function n(r){const i=r-s,o=Math.min(i/1800,1),a=1-Math.pow(1-o,3);e.textContent=Math.floor(a*t),o<1?requestAnimationFrame(n):e.textContent=t})}),countersAnimated=!0)}const statsSection=document.getElementById("stats"),sectionObserver=new IntersectionObserver(e=>{e.forEach(e=>{e.isIntersecting&&"stats"===e.target.id&&animateCounters()})},{threshold:.3});statsSection&&sectionObserver.observe(statsSection);// Portfolio: category filter + Load More (12 projects at a time).
const filterBtns = document.querySelectorAll(".filter-btn");
const portfolioItems = Array.from(document.querySelectorAll(".portfolio-item"));
const moreBtn = document.getElementById("portfolio-more-btn");
const moreCount = document.getElementById("portfolio-more-count");
const PAGE_SIZE = 12;
let currentFilter = "all";
let visibleCount = PAGE_SIZE;
function matchingItems() {
  return portfolioItems.filter(function (item) {
    const cats = item.getAttribute("data-category") || "";
    return currentFilter === "all" || cats.includes(currentFilter);
  });
}
function applyPortfolio() {
  const matched = matchingItems();
  matched.forEach(function (item, i) {
    if (i < visibleCount) {
      item.style.display = "";
      item.style.opacity = "0";
      requestAnimationFrame(function () { item.style.transition = "opacity 0.35s ease"; item.style.opacity = "1"; });
    } else {
      item.style.display = "none";
    }
  });
  portfolioItems.forEach(function (item) {
    if (matched.indexOf(item) === -1) item.style.display = "none";
  });
  if (!moreBtn) return;
  const remaining = matched.length - visibleCount;
  if (matched.length <= PAGE_SIZE) { moreBtn.classList.add("hidden"); return; }
  moreBtn.classList.remove("hidden");
  if (remaining > 0) {
    moreBtn.firstChild.textContent = "Load More Projects ";
    if (moreCount) moreCount.textContent = remaining + " more";
  } else {
    moreBtn.firstChild.textContent = "Show Less ";
    if (moreCount) moreCount.textContent = "";
  }
}
filterBtns.forEach(function (btn) {
  btn.addEventListener("click", function () {
    filterBtns.forEach(function (b) { b.classList.remove("active"); });
    btn.classList.add("active");
    currentFilter = btn.getAttribute("data-filter");
    visibleCount = PAGE_SIZE;
    applyPortfolio();
  });
});
if (moreBtn) {
  moreBtn.addEventListener("click", function () {
    const matched = matchingItems();
    if (visibleCount < matched.length) {
      visibleCount += PAGE_SIZE;
    } else {
      visibleCount = PAGE_SIZE;
      document.getElementById("portfolio-grid").scrollIntoView({ behavior: "smooth", block: "start" });
    }
    applyPortfolio();
  });
}
applyPortfolio();const caseData={havalock:{title:"HavaLock",category:"Service Website",challenge:"The client needed a professional online presence for their locksmith business that builds trust and drives local inquiries.",solution:"Designed and developed a clean, conversion-focused WordPress website with clear service sections, strong CTAs, and mobile-first layout.",features:["Service showcase","Call-to-action buttons","Contact form","Mobile responsive","Fast loading"],tech:"WordPress, Elementor, CSS, JavaScript",result:"A polished service website ready to convert visitors into service requests."},mediq:{title:"Mediq",category:"Medical",challenge:"Create a trustworthy medical service website that communicates professionalism and makes appointment requests easy.",solution:"Built a calm, clean medical website with clear service information and strong trust signals using WordPress and Elementor.",features:["Service pages","Doctor/team section","Appointment CTA","Responsive design"],tech:"WordPress, Elementor",result:"A professional medical presence focused on patient conversion."},jetrans:{title:"JetRans",category:"Logistics",challenge:"Logistics company needed a modern website to showcase services and generate business inquiries.",solution:"Developed a structured logistics website highlighting services, coverage, and easy contact options.",features:["Service overview","Fleet/coverage info","Contact forms","Responsive layout"],tech:"WordPress, Elementor",result:"Clear service presentation that supports business development."},trefix:{title:"Trefix",category:"Electronics",challenge:"Electronics brand required a modern product-focused website with strong visual appeal.",solution:"Created a clean electronics brand site with product presentation and modern UI patterns.",features:["Product showcase","Brand storytelling","Responsive design"],tech:"WordPress, Elementor",result:"A modern brand website suitable for product marketing."},boucherie:{title:"Boucherie",category:"Restaurant",challenge:"Restaurant needed an elegant online presence with menu and reservation focus.",solution:"Designed an elegant restaurant website emphasizing atmosphere, menu, and easy contact.",features:["Menu presentation","Ambience gallery","Reservation CTA","Mobile friendly"],tech:"WordPress, Elementor",result:"An inviting restaurant website that encourages visits and bookings."},furneta:{title:"Furneta",category:"Furniture",challenge:"Furniture brand wanted a catalog-style website with premium feel.",solution:"Built a furniture showcase site with product-focused layouts and clean navigation.",features:["Product catalog","Category pages","Responsive design"],tech:"WordPress, Elementor",result:"A polished furniture brand experience online."},gymrock:{title:"Gymrock",category:"Fitness",challenge:"Fitness business needed an energetic site to promote memberships and classes.",solution:"Developed a high-energy fitness website with clear membership CTAs and class information.",features:["Membership CTAs","Class schedule area","Trainer bios","Mobile optimized"],tech:"WordPress, Elementor",result:"A conversion-oriented fitness website ready for sign-ups."},medisa:{title:"Medisa",category:"Medical Clinic",challenge:"Clinic required a professional website that builds patient confidence and simplifies contact.",solution:"Created a medical clinic website with service clarity, trust elements, and easy inquiry paths.",features:["Services list","Clinic information","Contact/appointment focus","Responsive"],tech:"WordPress, Elementor",result:"A trustworthy clinic website focused on patient acquisition."},orifarm:{title:"Orifarm",category:"Organic Farm",challenge:"Organic farm brand needed to tell their story and present products attractively.",solution:"Built a warm, nature-inspired website highlighting products, values, and brand story.",features:["Product highlights","Brand story","Sustainability messaging","Responsive"],tech:"WordPress, Elementor",result:"An authentic organic brand presence online."},seoaudit:{title:"AI SEO Audit & Ranking Report Automation",category:"AI Automation",challenge:"Checking a website's SEO health by hand every week — keywords, speed scores and broken links — takes time and is easy to skip.",solution:"Built an n8n workflow on a weekly schedule: it fetches the last 7 days of Google Search Console keywords, checks PageSpeed scores and sitemap links for breakage, and an AI agent (GPT-4o) turns the data into a written report.",features:["Runs automatically every Tuesday at 9am","Google Search Console keyword data","PageSpeed and broken-link checks","AI-written weekly report (GPT-4o)","Report saved to Google Sheets and emailed"],tech:"n8n, AI Agent, SEO",result:"The weekly SEO audit and ranking report is produced and delivered automatically, with no manual checking."},telegramai:{title:"Telegram AI Assistant",category:"AI Automation",challenge:"Daily content work and answering questions meant jumping between several different apps.",solution:"Built an AI-powered Telegram assistant with n8n that answers questions and generates images directly inside Telegram.",features:["AI question answering in Telegram","Image generation from chat","Built as an n8n workflow"],tech:"Telegram, n8n, AI Agent",result:"Content work and replies happen right inside Telegram, without opening other apps."},aibusiness:{title:"AI Business Automation",category:"AI Automation",challenge:"Repetitive daily business work — customer replies, sorting data, emails, PDFs and reports — takes hours when done by hand.",solution:"Set up n8n workflows with AI agents that take over those repetitive tasks: replying to customers, sorting data and handling emails, PDFs and reports.",features:["Customer reply automation","Data sorting","Email, PDF and report handling","Runs by itself once set up"],tech:"n8n, AI Agents, Automation",result:"Once a workflow is set up, the repetitive daily work runs on its own."},gmailauto:{title:"Gmail AI Automation",category:"AI Automation",challenge:"A busy inbox means every incoming email has to be read and sorted by hand before anything can be answered.",solution:"Built a Gmail workflow with n8n and OpenAI that classifies each incoming email, saves it by type, drafts replies with AI and logs a row in Google Sheets.",features:["Automatic email classification","Priority, advertisement, inquiry and finance categories","AI-drafted replies","Rows logged to Google Sheets"],tech:"Gmail, n8n, OpenAI",result:"Incoming mail is sorted, drafted and logged automatically — no manual inbox sorting."}},modal=document.getElementById("case-modal"),modalClose=document.getElementById("modal-close");function closeModal(){modal.classList.remove("open"),modal.setAttribute("aria-hidden","true"),document.body.style.overflow=""}document.querySelectorAll(".case-study-btn").forEach(e=>{e.addEventListener("click",()=>{const t=e.getAttribute("data-project"),s=caseData[t];if(!s)return;document.getElementById("modal-title").textContent=s.title,document.getElementById("modal-category").textContent=s.category,document.getElementById("modal-challenge").textContent=s.challenge,document.getElementById("modal-solution").textContent=s.solution,document.getElementById("modal-tech").textContent=s.tech,document.getElementById("modal-result").textContent=s.result;document.getElementById("modal-features").innerHTML=s.features.map(e=>`<li>${e}</li>`).join(""),modal.classList.add("open"),modal.setAttribute("aria-hidden","false"),document.body.style.overflow="hidden",modalClose.focus()})}),modalClose.addEventListener("click",closeModal),modal.addEventListener("click",e=>{e.target===modal&&closeModal()}),document.addEventListener("keydown",e=>{"Escape"===e.key&&modal.classList.contains("open")&&closeModal()}),document.querySelectorAll(".faq-question").forEach(e=>{e.addEventListener("click",()=>{const t=e.closest(".faq-item"),s=t.classList.contains("open");document.querySelectorAll(".faq-item").forEach(e=>{e.classList.remove("open"),e.querySelector(".faq-question").setAttribute("aria-expanded","false")}),s||(t.classList.add("open"),e.setAttribute("aria-expanded","true"))})});const form=document.getElementById("contact-form"),FREE_AUDIT_SUBJECT="Free Audit Request",FREE_AUDIT_MESSAGE="Hi Amirul, I would like a Free Audit of my website / business.\n\nWebsite URL: \nWhat I want checked: speed, SEO, design, and automation opportunities.\n\nPlease check my website and let me know what can be improved. Thank you!";function applyFreeAuditPreset(e){if(!form)return;const t=form.querySelector("#project-type"),s=form.querySelector("#subject"),n=form.querySelector("#message"),r=document.getElementById("free-audit-note");t&&(t.value="Free Audit"),!s||!e&&s.value.trim()||(s.value=FREE_AUDIT_SUBJECT),!n||!e&&n.value.trim()||(n.value=FREE_AUDIT_MESSAGE),r&&r.classList.remove("hidden"),form.setAttribute("data-request-type","free-audit")}if(form){const e=form.querySelector("#project-type");e&&e.addEventListener("change",function(){if("Free Audit"===e.value)applyFreeAuditPreset(!1);else{form.removeAttribute("data-request-type");const e=document.getElementById("free-audit-note");e&&e.classList.add("hidden")}})}form.addEventListener("submit",e=>{let t=!0;const s=form.querySelector("#name"),n=form.querySelector("#email"),r=form.querySelector("#project-type"),i=form.querySelector("#message");if(form.querySelectorAll(".error-msg").forEach(e=>e.classList.add("hidden")),form.querySelectorAll("input, select, textarea").forEach(e=>e.classList.remove("border-red-500")),s.value.trim()||(s.classList.add("border-red-500"),s.nextElementSibling.classList.remove("hidden"),t=!1),n.value.trim()&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(n.value)||(n.classList.add("border-red-500"),n.nextElementSibling.classList.remove("hidden"),t=!1),r.value||(r.classList.add("border-red-500"),r.nextElementSibling.classList.remove("hidden"),t=!1),i.value.trim()||(i.classList.add("border-red-500"),i.nextElementSibling.classList.remove("hidden"),t=!1),e.preventDefault(),!t)return;const o=form.querySelector("#subject"),a=document.getElementById("contact-success"),l=document.getElementById("form-note"),c=form.querySelector('button[type="submit"]'),d=c?c.innerHTML:"";a&&a.classList.add("hidden"),c&&(c.disabled=!0,c.textContent="Sending…"),fetch("/api/contact-form",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({form_type:"contact",name:s.value.trim(),email:n.value.trim(),project_type:r.value,subject:o?o.value.trim():"",message:i.value.trim(),website_hp:(form.querySelector('[name="website_hp"]')||{}).value||""})}).then(function(e){return e.json().catch(function(){return{}}).then(function(d){if(!e.ok||!d.success)throw new Error("Send failed")})}).then(function(){form.reset(),form.removeAttribute("data-request-type");const e=document.getElementById("free-audit-note");e&&e.classList.add("hidden"),a&&a.classList.remove("hidden"),l&&(l.textContent="Your message was sent directly to amirulislamtuhin2005@gmail.com.")}).catch(function(){l&&(l.textContent="Sorry — your message could not be sent. Please try again, or email amirulislamtuhin2005@gmail.com directly or WhatsApp +880 131 3332 061.")}).finally(function(){c&&(c.disabled=!1,c.innerHTML=d)})}), (function () {
  var form = document.getElementById("free-audit-form");
  if (!form) return;
  var serviceSel = form.querySelector("#audit-service");
  document.querySelectorAll(".free-service-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var opt = btn.getAttribute("data-free-option");
      if (serviceSel && opt) serviceSel.value = opt;
      var card = document.getElementById("free-audit-form-card");
      var top = (card || form).getBoundingClientRect().top + window.scrollY - 90;
      window.scrollTo({ top: top, behavior: "smooth" });
      if (card) { card.classList.remove("form-flash"); void card.offsetWidth; card.classList.add("form-flash"); }
      var site = form.querySelector("#audit-website");
      if (site) setTimeout(function () { site.focus({ preventScroll: true }); }, 650);
    });
  });
  // Contact-method toggle: Email (default) or WhatsApp.
  var emailWrap = document.getElementById("audit-email-wrap");
  var waWrap = document.getElementById("audit-whatsapp-wrap");
  var emailInput = form.querySelector("#audit-email");
  var waInput = form.querySelector("#audit-whatsapp");
  var success = document.getElementById("audit-success");
  var note = document.getElementById("audit-form-note");
  function currentMethod() {
    var checked = form.querySelector('input[name="contact_method"]:checked');
    return checked ? checked.value : "email";
  }
  function applyMethod() {
    var useWa = currentMethod() === "whatsapp";
    if (emailWrap) emailWrap.classList.toggle("hidden", useWa);
    if (waWrap) waWrap.classList.toggle("hidden", !useWa);
    if (emailInput) emailInput.required = !useWa;
    if (waInput) waInput.required = useWa;
    if (note) note.textContent = useWa
      ? "Your request opens in WhatsApp — press send to message Amirul directly."
      : "Your request is sent directly to amirulislamtuhin2005@gmail.com — no email app needed.";
  }
  form.querySelectorAll('input[name="contact_method"]').forEach(function (r) {
    r.addEventListener("change", applyMethod);
  });
  applyMethod();
  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var site = form.querySelector("#audit-website");
    var name = form.querySelector("#audit-name");
    var ok = true;
    form.querySelectorAll(".audit-error").forEach(function (el) { el.classList.add("hidden"); });
    form.querySelectorAll("input, select").forEach(function (el) { el.classList.remove("border-red-500"); });
    if (!site.value.trim()) { site.classList.add("border-red-500"); site.nextElementSibling.classList.remove("hidden"); ok = false; }
    if (!name.value.trim()) { name.classList.add("border-red-500"); name.nextElementSibling.classList.remove("hidden"); ok = false; }
    var method = currentMethod();
    if (method === "whatsapp") {
      var digits = waInput.value.replace(/\D/g, "");
      if (digits.length < 7) { waInput.classList.add("border-red-500"); waInput.nextElementSibling.classList.remove("hidden"); ok = false; }
    } else if (!(emailInput.value.trim() && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value))) {
      emailInput.classList.add("border-red-500"); emailInput.nextElementSibling.classList.remove("hidden"); ok = false;
    }
    if (!ok) return;
    var service = serviceSel ? serviceSel.value : "Free Website Audit";
    var btn = form.querySelector('button[type="submit"]');
    var btnHtml = btn ? btn.innerHTML : "";
    if (success) success.classList.add("hidden");
    if (method === "whatsapp") {
      var msg = "Hi Amirul, I would like a Free Audit.\n\nService: " + service +
        "\nWebsite: " + site.value.trim() +
        "\nName: " + name.value.trim() +
        "\nWhatsApp: " + waInput.value.trim();
      // Open WhatsApp first, inside the submit gesture, so popup
      // blockers allow it; the email copy below must never block it.
      window.open("https://wa.me/8801313332061?text=" + encodeURIComponent(msg), "_blank", "noopener");
      // Also email Amirul a copy, so the request is not lost if the
      // visitor never presses send in WhatsApp. Fire-and-forget.
      var hpWa = form.querySelector('[name="website_hp"]');
      var typedEmail = emailInput ? emailInput.value.trim() : "";
      try {
        fetch("/api/contact-form", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            form_type: "free-audit",
            free_option: service,
            website_url: site.value.trim(),
            name: name.value.trim(),
            email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(typedEmail) ? typedEmail : "",
            contact_method: "WhatsApp",
            whatsapp: waInput.value.trim(),
            website_hp: hpWa ? hpWa.value : ""
          }),
          keepalive: true
        }).catch(function () { /* WhatsApp path already opened */ });
      } catch (e) { /* never break the WhatsApp opening */ }
      form.reset(); applyMethod();
      if (success) { success.textContent = "Thank you! WhatsApp is now open — press send and Amirul will reply soon."; success.classList.remove("hidden"); }
      if (note) note.textContent = "Your request opens in WhatsApp — press send to message Amirul directly.";
      return;
    }
    if (btn) { btn.disabled = true; btn.textContent = "Sending…"; }
    var hp = form.querySelector('[name="website_hp"]');
    fetch("/api/contact-form", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ form_type: "free-audit", free_option: service, website_url: site.value.trim(), name: name.value.trim(), email: emailInput.value.trim(), contact_method: "Email", website_hp: hp ? hp.value : "" })
    }).then(function (r) { return r.json().catch(function () { return {}; }).then(function (d) { if (!r.ok || !d.success) throw new Error("Send failed"); }); })
      .then(function () {
        form.reset(); applyMethod();
        if (success) { success.textContent = "Thank you! Your message has been sent — Amirul will reply soon."; success.classList.remove("hidden"); }
        if (note) note.textContent = "Your request was sent directly to amirulislamtuhin2005@gmail.com.";
      })
      .catch(function () { if (note) note.textContent = "Sorry — your request could not be sent. Please try again, or email amirulislamtuhin2005@gmail.com directly or WhatsApp +880 131 3332 061."; })
      .finally(function () { if (btn) { btn.disabled = false; btn.innerHTML = btnHtml; } });
  });
})();

// Client reviews: load all reviews from the Google Sheet (Apps Script)
// and submit new reviews (saved to the sheet + emailed to Amirul).
// Every submitted review shows on the site right away; Amirul removes
// one by deleting its row in the sheet.
(function () {
  var API = "https://script.google.com/macros/s/AKfycbwBJpZ5h9iSyD0Pk-ZDGPzEbnqHfh5oF4WczxsbIolaiAxJsbHN_b6DMOE0Z9aVPA-V/exec";
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function stars(n) { var s = ""; for (var i = 1; i <= 5; i++) s += i <= n ? "★" : "☆"; return s; }
  var grid = document.getElementById("reviews-grid");
  var loading = document.getElementById("reviews-loading");
  var empty = document.getElementById("reviews-empty");
  function loadReviews() {
    if (!grid) return;
    fetch(API).then(function (r) { return r.json(); }).then(function (d) {
      var list = (d && d.reviews) || [];
      if (loading) loading.classList.add("hidden");
      if (!list.length) { if (empty) empty.classList.remove("hidden"); grid.innerHTML = ""; return; }
      if (empty) empty.classList.add("hidden");
      grid.innerHTML = list.map(function (rv) {
        var init = (rv.name || "?").trim().charAt(0).toUpperCase();
        var meta = [rv.service, rv.date].filter(Boolean).join(" · ");
        return '<article class="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-6 shadow-sm"><div class="flex items-center gap-3 mb-3"><span class="flex items-center justify-center w-11 h-11 rounded-full bg-cyan-500/15 text-cyan-600 dark:text-cyan-400 font-bold text-lg">' + esc(init) + '</span><div><h3 class="font-bold text-dark dark:text-white leading-tight">' + esc(rv.name) + '</h3>' + (meta ? '<p class="text-xs text-slate-500 dark:text-slate-400">' + esc(meta) + '</p>' : '') + '</div></div><p class="text-yellow-400 text-lg leading-none mb-3" aria-label="' + (rv.rating || 5) + ' out of 5 stars">' + stars(rv.rating || 5) + '</p><p class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">' + esc(rv.review) + '</p></article>';
      }).join("");
    }).catch(function () { if (loading) loading.textContent = "Reviews could not be loaded right now — please try again later."; });
  }
  loadReviews();
  var starWrap = document.getElementById("review-stars");
  var ratingInput = document.getElementById("review-rating");
  function paintStars(n) {
    if (!starWrap) return;
    starWrap.querySelectorAll(".review-star").forEach(function (b) {
      var v = parseInt(b.getAttribute("data-rating"), 10);
      b.classList.toggle("text-yellow-400", v <= n);
      b.classList.toggle("text-slate-300", v > n);
      b.classList.toggle("dark:text-slate-600", v > n);
    });
  }
  if (starWrap) {
    starWrap.querySelectorAll(".review-star").forEach(function (b) {
      b.addEventListener("click", function () {
        var v = parseInt(b.getAttribute("data-rating"), 10);
        if (ratingInput) ratingInput.value = String(v);
        paintStars(v);
      });
    });
    paintStars(5);
  }
  var form = document.getElementById("review-form");
  if (form) {
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var name = form.querySelector("#review-name");
      var service = form.querySelector("#review-service");
      var text = form.querySelector("#review-text");
      var success = document.getElementById("review-success");
      var note = document.getElementById("review-note");
      var ok = true;
      form.querySelectorAll(".review-error").forEach(function (el) { el.classList.add("hidden"); });
      form.querySelectorAll("input, select, textarea").forEach(function (el) { el.classList.remove("border-red-500"); });
      if (!name.value.trim()) { name.classList.add("border-red-500"); name.nextElementSibling.classList.remove("hidden"); ok = false; }
      if (!text.value.trim()) { text.classList.add("border-red-500"); text.nextElementSibling.classList.remove("hidden"); ok = false; }
      if (!ok) return;
      var btn = form.querySelector('button[type="submit"]');
      var btnHtml = btn ? btn.innerHTML : "";
      if (success) success.classList.add("hidden");
      if (btn) { btn.disabled = true; btn.textContent = "Sending…"; }
      fetch(API, { method: "POST", headers: { "Content-Type": "text/plain" }, body: JSON.stringify({ name: name.value.trim(), service: service ? service.value : "", rating: ratingInput ? parseInt(ratingInput.value, 10) : 5, review: text.value.trim() }) })
        .then(function (r) { return r.json(); }).then(function (d) {
          if (!d.ok) throw new Error(d.error || "Send failed");
          form.reset(); if (ratingInput) ratingInput.value = "5"; paintStars(5);
          if (success) { success.textContent = "Thank you! Your review is now live on the website."; success.classList.remove("hidden"); }
          loadReviews();
        })
        .catch(function () { if (note) note.textContent = "Sorry — your review could not be sent. Please try again."; })
        .finally(function () { if (btn) { btn.disabled = false; btn.innerHTML = btnHtml; } });
    });
  }
})();

// Honeypot fields for the contact / free-audit forms (spam guard).
(function () {
  ["contact-form", "free-audit-form"].forEach(function (id) {
    var f = document.getElementById(id);
    if (!f || f.querySelector('[name="website_hp"]')) return;
    var hp = document.createElement("input");
    hp.type = "text"; hp.name = "website_hp"; hp.tabIndex = -1;
    hp.autocomplete = "off"; hp.setAttribute("aria-hidden", "true");
    hp.style.cssText = "position:absolute;left:-9999px;width:1px;height:1px;opacity:0;";
    f.appendChild(hp);
  });
})();
