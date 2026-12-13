"use strict";

const root = document.documentElement;
const themeButton = document.querySelector(".theme-toggle");
const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function setTheme(theme, save = true) {
  root.dataset.theme = theme;
  themeButton.setAttribute("aria-label", `Switch to ${theme === "dark" ? "light" : "dark"} mode`);
  document.querySelector('meta[name="theme-color"]').content = theme === "dark" ? "#0a0e1a" : "#f5f8ff";
  if (save) {
    try {
      localStorage.setItem("jannel-theme", theme);
    } catch {
      // Theme switching still works when browser storage is unavailable.
    }
  }
}

setTheme(root.dataset.theme || "dark", false);
themeButton.addEventListener("click", () => {
  setTheme(root.dataset.theme === "dark" ? "light" : "dark");
});

const profileFigure = document.querySelector(".hero-profile");
const profilePhoto = document.querySelector(".profile-photo");
const showProfilePhoto = () => {
  profileFigure.classList.add("has-photo");
  profilePhoto.classList.add("is-loaded");
};
if (profilePhoto.complete) {
  if (profilePhoto.naturalWidth > 0) showProfilePhoto();
  else profilePhoto.remove();
} else {
  profilePhoto.addEventListener("load", showProfilePhoto, { once: true });
  profilePhoto.addEventListener("error", () => profilePhoto.remove(), { once: true });
}

const closeMenu = () => {
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open navigation menu");
  navLinks.classList.remove("is-open");
};

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
  navLinks.classList.toggle("is-open", !isOpen);
});

navLinks.addEventListener("click", (event) => {
  if (event.target.closest("a")) closeMenu();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

const loader = document.querySelector("#page-loader");
window.addEventListener("load", () => {
  window.setTimeout(() => loader.classList.add("is-hidden"), reducedMotion ? 0 : 280);
});
window.setTimeout(() => loader.classList.add("is-hidden"), 2500);

const roleElement = document.querySelector(".typing-text");
const roles = ["Aspiring Front-End Developer", "UI/UX Enthusiast", "Business Analytics Student"];
if (reducedMotion) {
  roleElement.textContent = roles[0];
} else {
  let roleIndex = 0;
  let characterIndex = roles[0].length;
  let deleting = true;
  const typeRole = () => {
    const currentRole = roles[roleIndex];
    if (deleting) {
      characterIndex -= 1;
      roleElement.textContent = currentRole.slice(0, characterIndex);
      if (characterIndex <= 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        window.setTimeout(typeRole, 400);
        return;
      }
      window.setTimeout(typeRole, 38);
      return;
    }
    characterIndex += 1;
    roleElement.textContent = roles[roleIndex].slice(0, characterIndex);
    if (characterIndex >= roles[roleIndex].length) {
      deleting = true;
      window.setTimeout(typeRole, 1750);
      return;
    }
    window.setTimeout(typeRole, 70);
  };
  window.setTimeout(typeRole, 2100);
}

const revealElements = document.querySelectorAll(".reveal");
const skillGroups = document.querySelectorAll(".skill-group");
document.querySelectorAll(".skill-fill").forEach((bar) => {
  const level = Number(bar.dataset.level);
  if (Number.isFinite(level)) bar.style.setProperty("--skill-level", `${Math.min(100, Math.max(0, level))}%`);
});

if ("IntersectionObserver" in window && !reducedMotion) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealElements.forEach((element) => revealObserver.observe(element));

  const skillsObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });
  skillGroups.forEach((group) => skillsObserver.observe(group));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
  skillGroups.forEach((group) => group.classList.add("is-visible"));
}

const sections = document.querySelectorAll("main section[id]");
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    document.querySelectorAll(".nav-link").forEach((link) => {
      const active = link.getAttribute("href") === `#${entry.target.id}`;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  });
}, { rootMargin: "-30% 0px -60% 0px", threshold: 0 });
sections.forEach((section) => sectionObserver.observe(section));

const projectFilters = document.querySelectorAll(".project-filter");
const projectCards = document.querySelectorAll(".project-card");
projectFilters.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    projectFilters.forEach((filterButton) => {
      const selected = filterButton === button;
      filterButton.classList.toggle("is-active", selected);
      filterButton.setAttribute("aria-pressed", String(selected));
    });
    projectCards.forEach((card) => {
      card.hidden = filter !== "all" && card.dataset.category !== filter;
    });
  });
});

const progressBar = document.querySelector("#scroll-progress-bar");
let scrollTicking = false;
window.addEventListener("scroll", () => {
  if (scrollTicking) return;
  scrollTicking = true;
  window.requestAnimationFrame(() => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    progressBar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
    scrollTicking = false;
  });
}, { passive: true });

document.querySelector("#current-year").textContent = String(new Date().getFullYear());

const floatingBook = document.querySelector("#floating-book");
const floatingBookToggle = document.querySelector(".floating-book-toggle");
const floatingTop = document.querySelector(".floating-top");
const heroSection = document.querySelector("#home");
const footerSection = document.querySelector(".site-footer");
function updateFloatingActions() {
  const pastHero = heroSection.getBoundingClientRect().bottom < 76;
  const footerInView = footerSection.getBoundingClientRect().top < window.innerHeight;
  if (pastHero && !footerInView) {
    floatingBook.hidden = false;
    requestAnimationFrame(() => floatingBook.classList.add("is-visible"));
  } else {
    floatingBook.classList.remove("is-visible");
    floatingBook.hidden = true;
  }
  floatingTop.classList.toggle("is-visible", window.scrollY > 420);
}
floatingBookToggle.addEventListener("click", () => {
  const minimized = floatingBook.classList.toggle("is-minimized");
  floatingBookToggle.textContent = minimized ? "+" : "−";
  floatingBookToggle.setAttribute("aria-label", minimized ? "Show booking button" : "Minimize booking button");
  floatingBookToggle.title = minimized ? "Show booking button" : "Minimize booking button";
  floatingBookToggle.setAttribute("aria-expanded", String(!minimized));
});
window.addEventListener("scroll", updateFloatingActions, { passive: true });
updateFloatingActions();

const namePattern = /^(?=.*[\p{L}\p{M}])[\p{L}\p{M} .'-]+$/u;
const capitalizeName = (value) => value.replace(/(^|[\s.'-])([\p{L}\p{M}])/gu, (_, separator, letter) => separator + letter.toLocaleUpperCase());
const tidyName = (value) => capitalizeName(value.trim().replace(/\s+/g, " ").toLocaleLowerCase());
const isNameValid = (value) => namePattern.test(value.trim());

function makeField(form, id, message, validate) {
  return { input: form.elements.namedItem(id), error: document.querySelector(`#${id}-error`), message, validate };
}

function validateField(field) {
  const valid = field.validate(field.input.value);
  field.input.setAttribute("aria-invalid", String(!valid));
  field.error.textContent = valid ? "" : field.message;
  return valid;
}

function wireFields(fields, onChange, nameKeys = []) {
  Object.entries(fields).forEach(([key, field]) => {
    if (nameKeys.includes(key)) {
      field.input.addEventListener("input", () => {
        const cursor = field.input.selectionStart;
        const formatted = capitalizeName(field.input.value);
        if (formatted !== field.input.value) {
          field.input.value = formatted;
          field.input.setSelectionRange(cursor, cursor);
        }
      });
      field.input.addEventListener("blur", () => {
        field.input.value = tidyName(field.input.value);
        if (field.input.value) validateField(field);
      });
    } else {
      field.input.addEventListener("blur", () => {
        if (field.input.value.trim()) validateField(field);
      });
    }
    ["input", "change"].forEach((eventName) => {
      field.input.addEventListener(eventName, () => {
        if (field.input.hasAttribute("aria-invalid")) validateField(field);
        onChange();
      });
    });
  });
}

function fullNameFrom(form) {
  return ["firstName", "middleName", "lastName", "suffix"]
    .map((key) => String(form.elements.namedItem(key)?.value || "").trim())
    .filter(Boolean)
    .join(" ");
}

const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");
const formSummary = document.querySelector("#form-summary");
const formNote = document.querySelector("#form-note");
const submitButton = document.querySelector("#form-submit");
const messageFieldset = document.querySelector("#message-fields");
const bookingFieldset = document.querySelector("#booking-fields");
const bookingService = document.querySelector("#booking-service");
const bookingDate = document.querySelector("#booking-date");
const experienceField = document.querySelector("#booking-level-field");
const experienceSelect = document.querySelector("#booking-level");
const formEmail = "jannelpondoyo09@gmail.com"; // EDIT HERE: Change the destination email address.
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const localDateValue = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};
bookingDate.min = localDateValue(new Date());
const sharedFields = {
  firstName: makeField(contactForm, "first-name", "Please enter your first name.", isNameValid),
  middleName: makeField(contactForm, "middle-name", "Please enter a valid middle name.", (value) => !value.trim() || isNameValid(value)),
  lastName: makeField(contactForm, "last-name", "Please enter your last name.", isNameValid),
  email: makeField(contactForm, "email", "Please enter a valid email address.", (value) => emailPattern.test(value.trim())),
  phone: makeField(contactForm, "phone", "Enter a valid phone number, including its country code if needed.", (value) => {
    const phone = value.trim();
    if (!phone) return true;
    const digits = phone.replace(/\D/g, "");
    return digits.length >= 7 && digits.length <= 15 && /^\+?[\d\s().-]+$/.test(phone);
  })
};

const messageFields = {
  subject: makeField(contactForm, "subject", "Please add a subject (at least 3 characters).", (value) => value.trim().length >= 3),
  message: makeField(contactForm, "message", "Please write a message of at least 10 characters.", (value) => value.trim().length >= 10)
};

const bookingFields = {
  service: makeField(contactForm, "booking-service", "Please choose a service.", (value) => value !== ""),
  date: makeField(contactForm, "booking-date", "Please choose today or a future date.", (value) => value !== "" && value >= localDateValue(new Date())),
  time: makeField(contactForm, "booking-time", "Please choose a preferred time.", (value) => value !== ""),
  people: makeField(contactForm, "booking-people", "Enter at least one person.", (value) => Number.isInteger(Number(value)) && Number(value) >= 1),
  level: makeField(contactForm, "booking-level", "Please choose your experience level.", (value) => value !== "")
};

let activeMode = contactForm.querySelector('input[name="inquiryMode"]:checked').value;
const modeTimers = new Map();

function clearFieldErrors(fieldset) {
  fieldset.querySelectorAll("[aria-invalid]").forEach((input) => input.removeAttribute("aria-invalid"));
  fieldset.querySelectorAll(".field-error").forEach((error) => { error.textContent = ""; });
}

function setFieldsetVisibility(fieldset, visible) {
  window.clearTimeout(modeTimers.get(fieldset));
  fieldset.classList.remove("is-hiding", "is-entering");
  if (visible) {
    fieldset.hidden = false;
    fieldset.disabled = false;
    fieldset.removeAttribute("aria-hidden");
    if (!reducedMotion) {
      fieldset.classList.add("is-entering");
      window.requestAnimationFrame(() => window.requestAnimationFrame(() => fieldset.classList.remove("is-entering")));
    }
    return;
  }

  fieldset.disabled = true;
  fieldset.setAttribute("aria-hidden", "true");
  if (reducedMotion) {
    fieldset.hidden = true;
    return;
  }
  fieldset.classList.add("is-hiding");
  const timer = window.setTimeout(() => {
    fieldset.hidden = true;
    fieldset.classList.remove("is-hiding");
    modeTimers.delete(fieldset);
  }, 220);
  modeTimers.set(fieldset, timer);
}

function updateExperienceField() {
  const isTour = bookingService.value === "tour";
  experienceField.hidden = isTour;
  experienceSelect.disabled = isTour;
  experienceSelect.required = !isTour;
  if (isTour) clearFieldErrors(experienceField);
}

function clearFormOutcome() {
  formStatus.textContent = "";
  formStatus.classList.remove("is-success", "is-error");
  formSummary.hidden = true;
}

function setInquiryMode(mode, service = "") {
  const changedMode = mode !== activeMode;
  activeMode = mode;
  contactForm.querySelectorAll('input[name="inquiryMode"]').forEach((radio) => {
    radio.checked = radio.value === mode;
  });
  setFieldsetVisibility(messageFieldset, mode === "message");
  setFieldsetVisibility(bookingFieldset, mode === "booking");
  if (changedMode) clearFieldErrors(mode === "message" ? bookingFieldset : messageFieldset);
  if (service) {
    bookingService.value = service;
    if (bookingFields.service.input.hasAttribute("aria-invalid")) validateField(bookingFields.service);
  }
  updateExperienceField();
  clearFormOutcome();
  submitButton.innerHTML = mode === "booking"
    ? 'Request Appointment <span aria-hidden="true">↗</span>'
    : 'Submit Email <span aria-hidden="true">↗</span>';
  formNote.textContent = mode === "booking"
    ? "This prepares an email draft. Open it and press Send in your email app. Booking requests are not confirmed until I reply."
    : "This form opens your email app. Your message isn't sent or stored on this website.";
}

contactForm.querySelectorAll('input[name="inquiryMode"]').forEach((radio) => {
  radio.addEventListener("change", () => setInquiryMode(radio.value));
});

bookingService.addEventListener("change", () => {
  updateExperienceField();
  if (bookingFields.service.input.hasAttribute("aria-invalid")) validateField(bookingFields.service);
});

const clearOutcomeOnEdit = () => clearFormOutcome();
wireFields(sharedFields, clearOutcomeOnEdit, ["firstName", "middleName", "lastName"]);
wireFields(messageFields, clearOutcomeOnEdit);
wireFields(bookingFields, clearOutcomeOnEdit);
contactForm.elements.namedItem("suffix").addEventListener("change", clearOutcomeOnEdit);
contactForm.elements.namedItem("bookingMessage").addEventListener("input", clearOutcomeOnEdit);

function activeFields() {
  const currentModeFields = activeMode === "message" ? messageFields : bookingFields;
  return [...Object.values(sharedFields), ...Object.values(currentModeFields)]
    .filter((field) => !field.input.disabled);
}

function buildSummary(title, details, subject, body) {
  const mailto = `mailto:${formEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const summaryText = document.createElement("p");
  summaryText.className = "summary-details";
  summaryText.textContent = details.join("\n");

  const emailLink = document.createElement("a");
  emailLink.className = "button button-ghost booking-email-link";
  emailLink.href = mailto;
  emailLink.textContent = "Open email draft";

  const actions = document.createElement("div");
  actions.className = "summary-actions";
  const editButton = document.createElement("button");
  editButton.className = "button button-ghost";
  editButton.type = "button";
  editButton.textContent = "Edit";
  editButton.addEventListener("click", () => {
    formSummary.hidden = true;
    formStatus.textContent = "You can edit your details in the form.";
    formStatus.classList.add("is-success");
    (activeMode === "message" ? messageFields.subject.input : bookingService).focus({ preventScroll: true });
  });

  const copyButton = document.createElement("button");
  copyButton.className = "button button-ghost";
  copyButton.type = "button";
  copyButton.textContent = "Copy details";
  const copyStatus = document.createElement("span");
  copyStatus.className = "copy-status";
  copyStatus.setAttribute("role", "status");
  copyStatus.setAttribute("aria-live", "polite");
  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(`${subject}\n\n${body}`);
      copyStatus.textContent = "Details copied.";
    } catch {
      copyStatus.textContent = "Clipboard access is unavailable. Select the summary above and copy it manually.";
    }
  });
  actions.append(editButton, copyButton, copyStatus);

  formSummary.replaceChildren();
  const heading = document.createElement("strong");
  heading.textContent = title;
  formSummary.append(heading, summaryText, emailLink, actions);
  formSummary.hidden = false;
  return mailto;
}

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  ["firstName", "middleName", "lastName"].forEach((key) => {
    sharedFields[key].input.value = tidyName(sharedFields[key].input.value);
  });

  const fields = activeFields();
  const valid = fields.map(validateField).every(Boolean);
  if (!valid) {
    formStatus.textContent = "Please fix the highlighted fields before continuing.";
    formStatus.classList.add("is-error");
    formStatus.classList.remove("is-success");
    fields.find((field) => field.input.getAttribute("aria-invalid") === "true")?.input.focus();
    return;
  }

  const request = new FormData(contactForm);
  const fullName = fullNameFrom(contactForm);
  const email = String(request.get("email") || "").trim();
  const phone = String(request.get("phone") || "").trim();
  const details = [`Name: ${fullName}`, `Email: ${email}`];
  if (phone) details.push(`Phone: ${phone}`);

  let subject;
  let body;
  let panelTitle;
  if (activeMode === "booking") {
    const serviceName = bookingService.selectedOptions[0].textContent;
    const dateText = new Intl.DateTimeFormat(undefined, { dateStyle: "long" })
      .format(new Date(`${request.get("date")}T00:00:00`));
    const level = experienceSelect.disabled ? "" : String(request.get("level") || "");
    const specialRequests = String(request.get("bookingMessage") || "").trim();
    details.push(
      `Service: ${serviceName}`,
      `Preferred date: ${dateText}`,
      `Preferred time: ${request.get("time")}`,
      `Number of people: ${request.get("people")}`
    );
    if (level) details.push(`Experience level: ${level}`);
    if (specialRequests) details.push(`Special requests: ${specialRequests}`);
    subject = `${serviceName} Request – ${fullName}`;
    body = `${details.join("\n")}\n\nBooking requests are not confirmed until I reply.`;
    panelTitle = "Appointment request prepared";
  } else {
    const messageSubject = String(request.get("subject") || "").trim();
    const message = String(request.get("message") || "").trim();
    subject = `${messageSubject} — ${fullName}`;
    details.push("", `Subject: ${messageSubject}`, "", `Message: ${message}`);
    body = details.join("\n");
    panelTitle = "Message prepared";
  }

  // EDIT HERE: Replace this mailto draft with a Formspree or EmailJS request if you configure a provider.
  const mailto = buildSummary(panelTitle, details, subject, body);
  formStatus.classList.remove("is-error");
  formStatus.classList.add("is-success");
  formStatus.textContent = activeMode === "booking"
    ? "Your request is ready. If your email app doesn't open, use the email draft or copy the details below."
    : "Your message is ready. If your email app doesn't open, use the email draft or copy the details below.";
  window.open(mailto, "_blank", "noopener");
});

document.querySelectorAll('[data-inquiry-mode="booking"]').forEach((link) => {
  link.addEventListener("click", () => {
    setInquiryMode("booking", link.dataset.bookService || "");
  });
});

document.querySelectorAll(".lesson-book").forEach((button) => {
  button.addEventListener("click", () => {
    setInquiryMode("booking", button.dataset.service || "");
    document.querySelector("#contact").scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
  });
});

document.querySelectorAll(".gallery-trigger img").forEach((image) => {
  image.addEventListener("error", () => {
    const fallback = image.dataset.fallback;
    if (fallback && image.getAttribute("src") !== fallback) image.src = fallback;
  }, { once: true });
});

const galleryLightbox = document.querySelector("#gallery-lightbox");
const lightboxImage = galleryLightbox.querySelector(".lightbox-image");
const lightboxCaption = galleryLightbox.querySelector(".lightbox-caption");
document.querySelectorAll(".gallery-trigger").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const image = trigger.querySelector("img");
    lightboxImage.src = image.currentSrc || image.src;
    lightboxImage.alt = image.alt;
    lightboxCaption.textContent = trigger.closest(".gallery-card").querySelector("figcaption").textContent;
    galleryLightbox.showModal();
  });
});
galleryLightbox.querySelector(".lightbox-close").addEventListener("click", () => galleryLightbox.close());
galleryLightbox.addEventListener("click", (event) => {
  if (event.target === galleryLightbox) galleryLightbox.close();
});
