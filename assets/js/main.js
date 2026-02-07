const header = document.getElementById("myHeader");

window.addEventListener("scroll", () => {
  const scrollY = window.scrollY;

  // تعیین آستانه بر اساس عرض صفحه
  const isMobile = window.innerWidth <= 768;
  const scrollThreshold = isMobile ? 300 : 700;

  if (scrollY > scrollThreshold) {
    header.classList.add("hidden");
  } else {
    header.classList.remove("hidden");
  }
});
  
    function toggleMenu() {
    const menu = document.getElementById("mobileMenu");
    menu.classList.toggle("show");
  };
  AOS.init({
    duration: 800, // مدت زمان انیمیشن (ms)
    once: false    // فقط یکبار انیمیشن اجرا شود
  });
  const menuItems = document.querySelectorAll(".menu-row");
const previewImage = document.getElementById("menu-preview");

menuItems.forEach((item) => {
  item.addEventListener("mouseenter", () => {
    const imgSrc = item.getAttribute("data-image");
    previewImage.src = imgSrc;
    previewImage.style.display = "block";
  });

  item.addEventListener("mouseleave", () => {
    previewImage.style.display = "none";
    previewImage.src = "";
  });
});
gsap.registerPlugin(ScrollTrigger);

// فقط کلاس .desktop انیمیشن دارد، بدون توجه به اندازه‌ی صفحه
gsap.registerPlugin(ScrollTrigger);

let targets = [".desktop1", ".desktop2", ".desktop3"];

let tl = gsap.timeline({
  scrollTrigger: {
    trigger: ".gray",
    scrub: 1,
    end: "200%",
    pin: true
  }
});

// انیمیشن چرخش و بزرگ‌نمایی هم‌زمان روی همه‌ی المان‌ها
tl.to(targets, { scale: 2, rotation: 360 })
  .to(targets, { scale: 1 });

// تغییر رنگ هم‌زمان برای همه‌ی المان‌ها
gsap.to(targets, {
  backgroundColor: "#785D32",
  duration: 0.8,
  ease: "none",
  repeat: -1,
  yoyo: true
});
 function scrollCards(containerId, direction) {
    const container = document.getElementById(containerId);
    const card = container.querySelector('.card');
    const cardWidth = card.offsetWidth + 65; // عرض کارت + gap تقریبی
    container.scrollBy({ left: direction * cardWidth, behavior: 'smooth' });
  }
