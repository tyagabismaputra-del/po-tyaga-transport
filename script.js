const header = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const mobileMenu = document.getElementById("mobileMenu");
const yearElement = document.getElementById("year");
const whatsappNumber = "6281234567890";

function whatsappUrl(message) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

document.querySelectorAll("[data-wa]").forEach((link) => {
  link.href = whatsappUrl(link.dataset.wa);
  link.target = "_blank";
  link.rel = "noopener noreferrer";
});

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

function setMenu(open) {
  if (!menuToggle || !mobileMenu) return;
  mobileMenu.classList.toggle("is-open", open);
  menuToggle.classList.toggle("is-active", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Tutup menu navigasi" : "Buka menu navigasi");
}

if (menuToggle && mobileMenu) {
  menuToggle.addEventListener("click", () => {
    setMenu(!mobileMenu.classList.contains("is-open"));
  });

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setMenu(false);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 960) setMenu(false);
  });
}

if (header) {
  let scrollTicking = false;

  const updateHeader = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 8);
    scrollTicking = false;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (scrollTicking) return;
      scrollTicking = true;
      window.requestAnimationFrame(updateHeader);
    },
    { passive: true },
  );

  updateHeader();
}

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
  );

  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

const revealIfVisible = () => {
  const viewportHeight = window.innerHeight || document.documentElement.clientHeight;

  revealElements.forEach((element) => {
    if (element.classList.contains("is-visible")) return;
    const rect = element.getBoundingClientRect();
    if (rect.top < viewportHeight) {
      element.classList.add("is-visible");
    }
  });
};

window.addEventListener(
  "scroll",
  () => {
    requestAnimationFrame(revealIfVisible);
  },
  { passive: true },
);

window.addEventListener("resize", revealIfVisible);
revealIfVisible();

const navLinks = document.querySelectorAll(".desktop-nav .nav-link");
const sections = document.querySelectorAll("main section[id]");

if ("IntersectionObserver" in window && navLinks.length && sections.length) {
  const navMap = new Map();

  navLinks.forEach((link) => {
    const id = link.getAttribute("href")?.slice(1);
    if (id) navMap.set(id, link);
  });

  const spyObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => link.classList.remove("is-active"));
        const activeLink = navMap.get(entry.target.id);
        if (activeLink) activeLink.classList.add("is-active");
      });
    },
    { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
  );

  sections.forEach((section) => spyObserver.observe(section));
}

const SUPABASE_URL = "https://uuugtrwczdxwopeuxedn.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_GKGEaCJB6p81DASmBcyjwA_cHbEAHv9";
const SUPABASE_TABLE = "pesanan";

const supabaseClient =
  window.supabase &&
  !SUPABASE_URL.includes("YOUR-PROJECT") &&
  !SUPABASE_PUBLISHABLE_KEY.includes("YOUR-PUBLISHABLE-KEY")
    ? window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY)
    : null;

const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {
  const bookingStatus = document.getElementById("bookingStatus");
  const bookingSubmit = document.getElementById("bookingSubmit");
  const namaInput = document.getElementById("bookingNama");
  const phoneInput = document.getElementById("bookingPhone");
  const layananInput = document.getElementById("bookingLayanan");
  const tanggalInput = document.getElementById("bookingTanggal");
  const jumlahInput = document.getElementById("bookingJumlah");
  const inputs = [namaInput, phoneInput, layananInput, tanggalInput, jumlahInput];

  const toISODate = (date) =>
    new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().split("T")[0];

  tanggalInput.min = toISODate(new Date());

  const validators = {
    bookingNama: (value) => {
      const name = value.trim();
      if (name.length < 2) return "Nama minimal 2 karakter.";
      if (name.length > 100) return "Nama maksimal 100 karakter.";
      return "";
    },
    bookingPhone: (value) => {
      const trimmed = value.trim();
      if (!trimmed) return "Nomor WhatsApp wajib diisi.";
      if (!/^\+?[\d\s-()]+$/.test(trimmed)) {
        return "Gunakan angka, spasi, tanda hubung, atau tanda plus.";
      }
      const digits = trimmed.replace(/\D/g, "");
      if (digits.length < 10 || digits.length > 15) {
        return "Masukkan nomor WhatsApp dengan 10–15 digit.";
      }
      return "";
    },
    bookingLayanan: (value) => (value ? "" : "Pilih layanan."),
    bookingTanggal: (value) => {
      if (!value) return "Pilih tanggal perjalanan.";
      const selected = new Date(`${value}T00:00:00`);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (Number.isNaN(selected.getTime())) return "Pilih tanggal yang valid.";
      if (selected < today) return "Tanggal tidak boleh di masa lalu.";
      return "";
    },
    bookingJumlah: (value) => {
      if (!value.trim()) return "Jumlah penumpang wajib diisi.";
      const count = Number(value);
      if (!Number.isInteger(count)) return "Jumlah penumpang harus bilangan bulat.";
      if (count < 1) return "Jumlah penumpang minimal 1.";
      if (count > 100) return "Jumlah penumpang maksimal 100.";
      return "";
    },
  };

  const setStatus = (message, type) => {
    bookingStatus.textContent = message;
    bookingStatus.classList.toggle("is-success", type === "success");
    bookingStatus.classList.toggle("is-error", type === "error");
  };

  const validateField = (input) => {
    const validator = validators[input.id];
    const message = validator ? validator(input.value) : "";
    const error = document.getElementById(`${input.id}Error`);
    if (error) error.textContent = message;
    input.setAttribute("aria-invalid", message ? "true" : "false");
    return !message;
  };

  const clearErrors = () => {
    inputs.forEach((input) => {
      input.removeAttribute("aria-invalid");
      const error = document.getElementById(`${input.id}Error`);
      if (error) error.textContent = "";
    });
  };

  inputs.forEach((input) => {
    input.addEventListener("blur", () => validateField(input));
    input.addEventListener("input", () => {
      if (input.getAttribute("aria-invalid") === "true") validateField(input);
    });
  });

  let isSubmitting = false;

  bookingForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (isSubmitting) return;

    setStatus("", "");

    let firstInvalid = null;
    inputs.forEach((input) => {
      if (!validateField(input) && !firstInvalid) firstInvalid = input;
    });

    if (firstInvalid) {
      firstInvalid.focus();
      setStatus("Mohon periksa data yang ditandai.", "error");
      return;
    }

    if (!window.supabase) {
      setStatus("Klien Supabase tidak dimuat. Periksa koneksi internet dan muat ulang halaman.", "error");
      return;
    }

    if (!supabaseClient) {
      setStatus("Konfigurasi Supabase belum diisi. Isi URL dan publishable key di script.js.", "error");
      return;
    }

    isSubmitting = true;
    bookingSubmit.disabled = true;
    bookingSubmit.textContent = "Mengirim...";
    bookingForm.setAttribute("aria-busy", "true");

    try {
      const { error } = await supabaseClient.from(SUPABASE_TABLE).insert([
        {
          nama: namaInput.value.trim(),
          nomor_hp: phoneInput.value.replace(/\D/g, ""),
          layanan: layananInput.value,
          tanggal: tanggalInput.value,
          jumlah_penumpang: Number(jumlahInput.value),
        },
      ]);

      if (error) {
        console.error("Supabase insert error:", error);
        setStatus("Pemesanan gagal dikirim. Coba lagi atau hubungi kami via WhatsApp.", "error");
        return;
      }

      bookingForm.reset();
      clearErrors();
      tanggalInput.min = toISODate(new Date());
      setStatus("Pemesanan berhasil dikirim. Tim kami akan mengonfirmasi melalui WhatsApp.", "success");
    } catch (error) {
      console.error("Supabase insert error:", error);
      setStatus("Pemesanan gagal dikirim. Coba lagi atau hubungi kami via WhatsApp.", "error");
    } finally {
      isSubmitting = false;
      bookingSubmit.disabled = false;
      bookingSubmit.textContent = "Kirim pemesanan";
      bookingForm.removeAttribute("aria-busy");
    }
  });
}
