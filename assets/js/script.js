document.addEventListener("DOMContentLoaded", () => {
  const html = document.documentElement;

  const themeBtn = document.getElementById("theme-toggle");
  const mobileThemeBtn = document.getElementById("mobile-theme-toggle");

  const moon = document.getElementById("moon-icon");
  const sun = document.getElementById("sun-icon");
  const mobileMoon = document.getElementById("mobile-moon-icon");
  const mobileSun = document.getElementById("mobile-sun-icon");

  function setThemeIcons() {
    const isDark = html.classList.contains("dark");

    moon?.classList.toggle("hidden", isDark);
    sun?.classList.toggle("hidden", !isDark);

    mobileMoon?.classList.toggle("hidden", isDark);
    mobileSun?.classList.toggle("hidden", !isDark);
  }

  function toggleTheme() {
    html.classList.toggle("dark");
    localStorage.setItem(
      "theme",
      html.classList.contains("dark") ? "dark" : "light"
    );
    setThemeIcons();
  }

  if (localStorage.getItem("theme") === "dark") {
    html.classList.add("dark");
  }

  setThemeIcons();

  themeBtn?.addEventListener("click", toggleTheme);
  mobileThemeBtn?.addEventListener("click", toggleTheme);
});


document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("menuBtn");
  const menu = document.getElementById("mobileMenu");
  const icon = document.getElementById("menuIcon");

  btn.addEventListener("click", () => {
    const isClosed = menu.classList.contains("max-h-0");

    if (isClosed) {
      menu.classList.remove("max-h-0");
      menu.classList.add("max-h-[650px]");
      icon.classList.remove("fa-bars");
      icon.classList.add("fa-xmark");
    } else {
      menu.classList.add("max-h-0");
      menu.classList.remove("max-h-[650px]");
      icon.classList.add("fa-bars");
      icon.classList.remove("fa-xmark");
    }
  });
});


const coursesBtn = document.getElementById("coursesBtn");
const coursesMenu = document.getElementById("coursesMenu");
const coursesIcon = document.getElementById("coursesIcon");
const desktopDropdownWrap = document.getElementById("desktopDropdownWrap");

let closeTimer;

function openDesktopDropdown() {
  clearTimeout(closeTimer);

  coursesMenu.classList.remove(
    "invisible",
    "opacity-0",
    "translate-y-3",
    "pointer-events-none"
  );

  coursesMenu.classList.add("opacity-100", "translate-y-0");
  coursesIcon.classList.add("rotate-180");
}

function closeDesktopDropdown() {
  closeTimer = setTimeout(() => {
    coursesMenu.classList.add(
      "invisible",
      "opacity-0",
      "translate-y-3",
      "pointer-events-none"
    );

    coursesMenu.classList.remove("opacity-100", "translate-y-0");
    coursesIcon.classList.remove("rotate-180");
  }, 300);
}

desktopDropdownWrap.addEventListener("mouseenter", openDesktopDropdown);
desktopDropdownWrap.addEventListener("mouseleave", closeDesktopDropdown);

coursesMenu.addEventListener("mouseenter", openDesktopDropdown);
coursesMenu.addEventListener("mouseleave", closeDesktopDropdown);

coursesBtn.addEventListener("click", (e) => {
  e.stopPropagation();

  if (coursesMenu.classList.contains("invisible")) {
    openDesktopDropdown();
  } else {
    closeDesktopDropdown();
  }
});


document.addEventListener("DOMContentLoaded", () => {
  const menuBtn = document.getElementById("menuBtn");
  const menuIcon = document.getElementById("menuIcon");
  const mobileMenu = document.getElementById("mobileMenu");

  const mobileCoursesBtn = document.getElementById("mobileCoursesBtn");
  const mobileCoursesMenu = document.getElementById("mobileCoursesMenu");
  const mobileCoursesIcon = document.getElementById("mobileCoursesIcon");

  menuBtn?.addEventListener("click", () => {
    const isClosed = mobileMenu.classList.contains("max-h-0");

    mobileMenu.classList.toggle("max-h-0", !isClosed);
    mobileMenu.classList.toggle("max-h-[850px]", isClosed);

    menuIcon.classList.toggle("fa-bars", !isClosed);
    menuIcon.classList.toggle("fa-xmark", isClosed);
  });

  mobileCoursesBtn?.addEventListener("click", () => {
    const isClosed = mobileCoursesMenu.classList.contains("max-h-0");

    mobileCoursesMenu.classList.toggle("max-h-0", !isClosed);
    mobileCoursesMenu.classList.toggle("max-h-[420px]", isClosed);

    mobileCoursesIcon.classList.toggle("rotate-180", isClosed);
  });
});

// start animeton 
document.addEventListener("DOMContentLoaded", () => {
  const sr = ScrollReveal({
    distance: '60px',
    duration: 1000,
    easing: 'ease-out',
    reset: false
  });

  sr.reveal('.headline');
});

// end animetion
  
     const menuBtn = document.getElementById('menuBtn');
     const mobileMenu = document.getElementById('mobileMenu');
     const menuIcon = document.getElementById('menuIcon');
     const mobileLinks = document.querySelectorAll('.mobile-link');
     // دالة فتح وإغلاق القائمة
     function toggleMenu() {
       if (mobileMenu.style.maxHeight === '0px' || !mobileMenu.style.maxHeight) {
         // فتح القائمة (استخدام scrollHeight ليعطي تأثير حركي ناعم)
         mobileMenu.style.maxHeight = mobileMenu.scrollHeight + 'px';
         menuIcon.classList.remove('fa-bars');
         menuIcon.classList.add('fa-xmark');
       } else {
         // إغلاق القائمة
         closeMenu();
       }
     }
     function closeMenu() {
       mobileMenu.style.maxHeight = '0px';
       menuIcon.classList.remove('fa-xmark');
       menuIcon.classList.add('fa-bars');
     }
     // عند الضغط على زر القائمة (البرجر)
     menuBtn.addEventListener('click', (e) => {
       e.stopPropagation();
       toggleMenu();
     });
     // عند الضغط على أي رابط داخل قائمة الموبايل يتم إغلاق القائمة فوراً
     mobileLinks.forEach(link => {
       link.addEventListener('click', () => {
         closeMenu();
       });
     });
     // إغلاق القائمة تلقائياً عند الضغط في أي مكان خارجها
     document.addEventListener('click', (e) => {
       if (!mobileMenu.contains(e.target) && !menuBtn.contains(e.target)) {
         closeMenu();
       }
     });
     // --- سكربت تشغيل الـ Dark Mode (الوضع الليلي والنهاري) ---
     const themeToggleBtn = document.getElementById('theme-toggle');
     const mobileThemeToggleBtn = document.getElementById('mobile-theme-toggle');
     
     const moonIcon = document.getElementById('moon-icon');
     const sunIcon = document.getElementById('sun-icon');
     const mobileMoonIcon = document.getElementById('mobile-moon-icon');
     const mobileSunIcon = document.getElementById('mobile-sun-icon');
     function toggleTheme() {
       if (document.documentElement.classList.contains('dark')) {
         document.documentElement.classList.remove('dark');
         localStorage.setItem('theme', 'light');
         updateThemeIcons(false);
       } else {
         document.documentElement.classList.add('dark');
         localStorage.setItem('theme', 'dark');
         updateThemeIcons(true);
       }
     }
     function updateThemeIcons(isDark) {
       if (isDark) {
         moonIcon.classList.add('hidden');
         sunIcon.classList.remove('hidden');
         mobileMoonIcon.classList.add('hidden');
         mobileSunIcon.classList.remove('hidden');
       } else {
         sunIcon.classList.add('hidden');
         moonIcon.classList.remove('hidden');
         mobileSunIcon.classList.add('hidden');
         mobileMoonIcon.classList.remove('hidden');
       }
     }
     // فحص الثيم المحفوظ مسبقاً
     if (localStorage.getItem('theme') === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
       document.documentElement.classList.add('dark');
       updateThemeIcons(true);
     } else {
       document.documentElement.classList.remove('dark');
       updateThemeIcons(false);
     }
     themeToggleBtn.addEventListener('click', toggleTheme);
     mobileThemeToggleBtn.addEventListener('click', toggleTheme);
   