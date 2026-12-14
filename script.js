/* =================================
   SHAIKH SHAYAN - JAVASCRIPT
================================= */


// 1. FOOTER YEAR

const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}


// 2. ANIMATED TYPING EFFECT

const typingText = document.getElementById("typingText");

const roles = [
  "Developer",
  "AI Enthusiast",
  "Creative Thinker",
  "Future Innovator",
  "Technology Explorer"
];

let roleIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeEffect() {
  if (!typingText) return;

  const currentRole = roles[roleIndex];

  if (!deleting) {
    typingText.textContent =
      currentRole.substring(0, characterIndex + 1);

    characterIndex++;

    if (characterIndex === currentRole.length) {
      deleting = true;
      setTimeout(typeEffect, 1400);
      return;
    }

  } else {
    typingText.textContent =
      currentRole.substring(0, characterIndex - 1);

    characterIndex--;

    if (characterIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }

  setTimeout(typeEffect, deleting ? 45 : 90);
}

typeEffect();


// 3. SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries, observerInstance) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observerInstance.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach(element => observer.observe(element));

} else {
  revealElements.forEach(element =>
    element.classList.add("visible")
  );
}


// 4. MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}


// 5. DARK / LIGHT THEME

const themeToggle = document.getElementById("themeToggle");

const savedTheme = localStorage.getItem("shayan-theme");

if (savedTheme === "light") {
  document.body.classList.add("light-theme");

  if (themeToggle) themeToggle.textContent = "☾";
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");

    const isLight =
      document.body.classList.contains("light-theme");

    themeToggle.textContent = isLight ? "☾" : "☼";

    localStorage.setItem(
      "shayan-theme",
      isLight ? "light" : "dark"
    );
  });
}


// 6. SCROLL PROGRESS BAR

const scrollProgress =
  document.getElementById("scrollProgress");

function updateScrollProgress() {
  if (!scrollProgress) return;

  const scrollableHeight =
    document.documentElement.scrollHeight - window.innerHeight;

  const progress = scrollableHeight > 0
    ? (window.scrollY / scrollableHeight) * 100
    : 0;

  scrollProgress.style.width = progress + "%";
}

window.addEventListener("scroll", updateScrollProgress, {
  passive: true
});


// 7. BACK TO TOP

const backToTop = document.getElementById("backToTop");

if (backToTop) {
  window.addEventListener("scroll", () => {
    backToTop.classList.toggle(
      "visible",
      window.scrollY > 500
    );
  }, { passive: true });

  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}


// 8. MUMBAI LIVE CLOCK

const heroLocation = document.querySelector(".hero-location");

if (heroLocation) {
  const clock = document.createElement("div");

  clock.className = "hero-location";
  clock.style.marginTop = "12px";

  heroLocation.insertAdjacentElement("afterend", clock);

  function updateMumbaiClock() {
    clock.textContent =
      "◷ " +
      new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true
      }).format(new Date()) +
      " IST";
  }

  updateMumbaiClock();
  setInterval(updateMumbaiClock, 1000);
}


// 9. SUPABASE - UNIQUE VISITOR COUNTER

const SUPABASE_URL =
  "https://ajqlydjyryjmbktgimzb.supabase.co";

const SUPABASE_ANON_KEY =
  "sb_publishable_IvvBn4N0YB-DD1Ewe31qGg_YUkzyxRM";

const visitorDisplay =
  document.getElementById("visitorCount");

async function updateVisitorCounter() {

  if (!visitorDisplay) return;

  try {

    if (!window.supabase) {
      throw new Error("Supabase library not loaded.");
    }

    const supabaseClient =
      window.supabase.createClient(
        SUPABASE_URL,
        SUPABASE_ANON_KEY
      );

    // Get browser visitor ID
    let visitorId = localStorage.getItem(
      "shayan-unique-visitor-id"
    );

    if (!visitorId) {

      visitorId = crypto.randomUUID();

      localStorage.setItem(
        "shayan-unique-visitor-id",
        visitorId
      );
    }

    // Register visitor only once
    const { error: insertError } =
      await supabaseClient
        .from("unique_visitors")
        .upsert(
          {
            visitor_id: visitorId
          },
          {
            onConflict: "visitor_id",
            ignoreDuplicates: true
          }
        );

    if (insertError) throw insertError;

    // Get total unique visitors
    const { count, error: countError } =
      await supabaseClient
        .from("unique_visitors")
        .select("*", {
          count: "exact",
          head: true
        });

    if (countError) throw countError;

    visitorDisplay.textContent =
      Number(count).toLocaleString("en-IN");

  } catch (error) {

    console.error("Unique visitor error:", error);

    visitorDisplay.textContent = "Unavailable";
  }
}

updateVisitorCounter();