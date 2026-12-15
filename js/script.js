/* Pengaturan kontak dan tautan disimpan di satu tempat agar mudah diganti. */
const siteConfig = {
  whatsapp: "6281214388843",
  instagram: "https://www.instagram.com/libra_photograph/"
};

document.addEventListener("DOMContentLoaded", () => {
  // Terapkan nomor dan akun utama pada seluruh tautan sosial dari konfigurasi di atas.
  document.querySelectorAll('a[href^="https://wa.me/"]').forEach((link) => {
    link.href = `https://wa.me/${siteConfig.whatsapp}`;
  });
  document.querySelectorAll('a[href*="instagram.com/libra_photograph"]').forEach((link) => {
    link.href = siteConfig.instagram;
  });

  const menuToggle = document.querySelector(".menu-toggle");
  const siteNav = document.querySelector(".site-nav");

  // Menu mobile bisa ditutup dengan tautan, Escape, atau klik di luar menu.
  const closeMenu = () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Buka menu navigasi");
    siteNav.classList.remove("is-open");
    document.body.classList.remove("no-scroll");
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") !== "true";
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Tutup menu navigasi" : "Buka menu navigasi");
    siteNav.classList.toggle("is-open", isOpen);
    document.body.classList.toggle("no-scroll", isOpen);
  });
  siteNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
  document.addEventListener("click", (event) => {
    if (siteNav.classList.contains("is-open") && !siteNav.contains(event.target) && !menuToggle.contains(event.target)) closeMenu();
  });

  // Filter kategori galeri tanpa memuat pustaka tambahan.
  const filterButtons = document.querySelectorAll(".filter-button");
  const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      filterButtons.forEach((item) => {
        const selected = item === button;
        item.classList.toggle("active", selected);
        item.setAttribute("aria-pressed", String(selected));
      });
      galleryItems.forEach((item) => {
        item.hidden = filter !== "all" && item.dataset.category !== filter;
      });
    });
  });

  // Lightbox dialog dengan navigasi foto dan keyboard.
  const lightbox = document.querySelector("#lightbox");
  const lightboxImage = lightbox.querySelector(".lightbox-image");
  const lightboxCaption = lightbox.querySelector(".lightbox-caption");
  let activeImageIndex = 0;
  const visibleGalleryItems = () => galleryItems.filter((item) => !item.hidden);
  const showLightboxImage = (index) => {
    const items = visibleGalleryItems();
    activeImageIndex = (index + items.length) % items.length;
    const item = items[activeImageIndex];
    const image = item.querySelector("img");
    lightboxImage.src = item.dataset.full;
    lightboxImage.alt = image.alt;
    lightboxCaption.textContent = item.querySelector(".gallery-label").textContent.replace("↗", "").trim();
  };
  galleryItems.forEach((item) => {
    item.addEventListener("click", () => {
      const index = visibleGalleryItems().indexOf(item);
      showLightboxImage(index);
      lightbox.showModal();
    });
  });
  lightbox.querySelector(".lightbox-close").addEventListener("click", () => lightbox.close());
  lightbox.querySelector(".lightbox-prev").addEventListener("click", () => showLightboxImage(activeImageIndex - 1));
  lightbox.querySelector(".lightbox-next").addEventListener("click", () => showLightboxImage(activeImageIndex + 1));
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) lightbox.close();
  });
  lightbox.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") showLightboxImage(activeImageIndex - 1);
    if (event.key === "ArrowRight") showLightboxImage(activeImageIndex + 1);
  });

  // Counter pencapaian dimulai saat statistik terlihat di layar.
  const counters = document.querySelectorAll("[data-count]");
  const animateCounter = (counter) => {
    const target = Number(counter.dataset.count);
    const duration = 1300;
    const started = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - started) / duration, 1);
      counter.textContent = String(Math.floor(target * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) window.requestAnimationFrame(tick);
    };
    window.requestAnimationFrame(tick);
  };
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      if (entry.target.hasAttribute("data-count")) animateCounter(entry.target);
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.14 });
  document.querySelectorAll(".reveal, [data-count]").forEach((element) => revealObserver.observe(element));

  // Carousel testimoni yang ringan dan dapat dikontrol dengan tombol maupun titik.
  const testimonials = [
    {
      quote: "“Hasil fotonya bagus banget dan terasa natural. Tim Libra juga sabar membimbing kami yang agak kaku di depan kamera. Setiap lihat fotonya, rasanya ikut bahagia lagi!”",
      name: "Dinda & Fajar",
      event: "Wedding, Bandung",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100&q=80",
      alt: "Potret klien Dinda dan Fajar"
    },
    {
      quote: "“Sesi prewedding-nya terasa seperti jalan-jalan berdua. Arahan fotografernya santai, hasilnya cantik, dan semua momen kecil kami ikut tertangkap.”",
      name: "Nadia & Reza",
      event: "Prewedding, Lembang",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&h=100&q=80",
      alt: "Potret klien Nadia dan Reza"
    },
    {
      quote: "“Foto wisudanya keren dan prosesnya menyenangkan. File dikirim tepat waktu, kualitas editnya rapi, dan keluarga juga suka sekali dengan hasilnya.”",
      name: "Alya Putri",
      event: "Wisuda, Bandung",
      avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=100&h=100&q=80",
      alt: "Potret klien Alya Putri"
    }
  ];
  const dots = Array.from(document.querySelectorAll(".slider-dot"));
  let currentTestimonial = 0;
  const showTestimonial = (index) => {
    currentTestimonial = (index + testimonials.length) % testimonials.length;
    const testimonial = testimonials[currentTestimonial];
    document.querySelector("#testimonial-quote").textContent = testimonial.quote;
    document.querySelector("#testimonial-name").textContent = testimonial.name;
    document.querySelector("#testimonial-event").textContent = testimonial.event;
    const avatar = document.querySelector("#testimonial-avatar");
    avatar.src = testimonial.avatar;
    avatar.alt = testimonial.alt;
    dots.forEach((dot, dotIndex) => {
      const selected = dotIndex === currentTestimonial;
      dot.classList.toggle("active", selected);
      if (selected) dot.setAttribute("aria-current", "true");
      else dot.removeAttribute("aria-current");
    });
  };
  document.querySelector('[data-slide="prev"]').addEventListener("click", () => showTestimonial(currentTestimonial - 1));
  document.querySelector('[data-slide="next"]').addEventListener("click", () => showTestimonial(currentTestimonial + 1));
  dots.forEach((dot) => dot.addEventListener("click", () => showTestimonial(Number(dot.dataset.index))));

  // Form kontak menyusun detail acara menjadi pesan WhatsApp.
  document.querySelector("#contact-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const fields = [
      ["Nama", formData.get("name")],
      ["Email / WhatsApp", formData.get("reply")],
      ["Jenis acara", formData.get("event")],
      ["Tanggal acara", formData.get("date") || "Belum ditentukan"],
      ["Pesan", formData.get("message") || "Saya ingin bertanya tentang layanan fotografi."]
    ];
    const message = `Halo Libra Photograph! Saya ingin bertanya tentang sesi foto.\n\n${fields.map(([label, value]) => `${label}: ${value}`).join("\n")}`;
    window.open(`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  });

  // Tombol paket membuka WhatsApp dengan nama paket yang dipilih.
  document.querySelectorAll("[data-package]").forEach((link) => {
    const message = `Halo Libra Photograph! Saya tertarik dengan paket ${link.dataset.package}. Mohon info lebih lanjut.`;
    link.href = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  });

  // Tombol kembali ke atas muncul setelah halaman digulir.
  const backToTop = document.querySelector(".back-to-top");
  const updateScrollControls = () => backToTop.classList.toggle("visible", window.scrollY > 500);
  window.addEventListener("scroll", updateScrollControls, { passive: true });
  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  document.querySelector("#current-year").textContent = String(new Date().getFullYear());
});
