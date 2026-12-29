"use client";

import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { SIZE_INCREMENT, quoteDisclaimer, startingPriceFor, vehicleById } from "@/data/site";

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function prefillQuote() {
  const form = document.querySelector<HTMLFormElement>("[data-quote-form]");
  if (!form) return;
  const params = new URLSearchParams(location.search);
  if (params.get("sent") === "1") {
    form.hidden = true;
    document.querySelector("[data-form-success]")?.removeAttribute("hidden");
    return;
  }
  const services = params.getAll("services").flatMap((value) => value.split(",")).filter(Boolean);
  const addons = params.getAll("addons").flatMap((value) => value.split(",")).filter(Boolean);
  form.querySelectorAll<HTMLInputElement>("[data-service]").forEach((input) => {
    input.checked = services.includes(input.dataset.service || "");
  });
  form.querySelectorAll<HTMLInputElement>("[data-addon]").forEach((input) => {
    input.checked = addons.includes(input.dataset.addon || "");
  });
  const vehicle = params.get("vehicle");
  const select = form.querySelector<HTMLSelectElement>("#vehicle-type");
  if (select && vehicle) {
    const match = [...select.options].find((option) => option.dataset.id === vehicle);
    if (match) select.value = match.value;
  }
  const names = [
    ...form.querySelectorAll<HTMLInputElement>("[data-service]:checked"),
    ...form.querySelectorAll<HTMLInputElement>("[data-addon]:checked"),
  ].map((input) => input.value);
  const context = form.querySelector<HTMLElement>("[data-quote-context]");
  const hidden = form.querySelector<HTMLInputElement>("[data-estimate-context]");
  if (names.length && context && hidden) {
    const text = `Estimator selections: ${names.join(", ")}. ${quoteDisclaimer}`;
    context.hidden = false;
    context.textContent = text;
    hidden.value = text;
  }
}

function revealVisible() {
  document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.bottom > 40 && rect.top < window.innerHeight - 24) {
      el.classList.add("is-visible");
    }
  });
}

function initReveal(signal: AbortSignal) {
  const els = document.querySelectorAll<HTMLElement>("[data-reveal]");
  if (!els.length || prefersReducedMotion()) {
    els.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.01, rootMargin: "80px 0px 80px 0px" },
  );
  els.forEach((el) => observer.observe(el));
  revealVisible();
  window.addEventListener("scroll", revealVisible, { passive: true, signal });
  window.addEventListener("resize", revealVisible, { signal });
  signal.addEventListener("abort", () => observer.disconnect());
}

function prepareVideo(video: HTMLVideoElement) {
  video.muted = true;
  video.defaultMuted = true;
  video.playsInline = true;
  video.setAttribute("muted", "");
  video.setAttribute("playsinline", "");
  video.setAttribute("webkit-playsinline", "");
  if (!video.getAttribute("src") && video.dataset.src) {
    video.src = video.dataset.src;
    video.load();
  }
}

function playVideo(video: HTMLVideoElement) {
  prepareVideo(video);
  return video.play().catch(() => {});
}

function initHeroVideo() {
  const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
  document.querySelectorAll<HTMLVideoElement>("video[data-src], video[data-autoplay-video], video[autoplay], .hero__video, .page-hero video").forEach((video) => {
    prepareVideo(video);
    if (prefersReducedMotion() || saveData) {
      video.pause();
      return;
    }
    void playVideo(video);
  });
}

function initInviewVideos(signal: AbortSignal) {
  const videos = [...document.querySelectorAll<HTMLVideoElement>("video[data-inview-play]")];
  if (!videos.length) return;
  videos.forEach(prepareVideo);
  if (prefersReducedMotion()) return;
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const video = entry.target as HTMLVideoElement;
        if (entry.isIntersecting) void playVideo(video);
        else video.pause();
      });
    },
    { threshold: 0.35 },
  );
  videos.forEach((video) => observer.observe(video));
  signal.addEventListener("abort", () => {
    observer.disconnect();
    videos.forEach((video) => video.pause());
  });
}

function updateParallax() {
  if (prefersReducedMotion() || window.matchMedia("(max-width: 800px)").matches) return;
  document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((band) => {
    const bg = band.querySelector<HTMLElement>("[data-parallax-bg]");
    if (!bg) return;
    bg.style.transform = `translateY(${band.getBoundingClientRect().top * 0.18}px)`;
  });
}

function initCompareSliders(signal: AbortSignal) {
  document.querySelectorAll<HTMLElement>("[data-ba]").forEach((root) => {
    const clip = root.querySelector<HTMLElement>("[data-ba-clip]");
    const image = clip?.querySelector<HTMLImageElement>("img");
    const range = root.querySelector<HTMLInputElement>("[data-ba-range]");
    if (!clip || !image || !range) return;
    const size = () => {
      image.style.width = `${root.clientWidth}px`;
    };
    size();
    window.addEventListener("resize", size, { signal });
    range.addEventListener("input", () => {
      clip.style.width = `${range.value}%`;
    }, { signal });
  });
}

function initEstimator(signal: AbortSignal) {
  const form = document.querySelector<HTMLFormElement>("[data-estimator]");
  if (!form) return;
  const render = () => {
    const data = JSON.parse(form.dataset.prices || "{}") as Record<string, number | null>;
    const names = JSON.parse(form.dataset.names || "{}") as Record<string, string>;
    const vehicle = form.querySelector<HTMLInputElement>('input[name="vehicle"]:checked');
    const service = form.querySelector<HTMLInputElement>('input[name="services"]:checked');
    const addons = [...form.querySelectorAll<HTMLInputElement>('input[name="addons"]:checked')];
    const priceEl = form.querySelector<HTMLElement>("[data-estimate-price]");
    const detailEl = form.querySelector<HTMLElement>("[data-estimate-detail]");
    if (!priceEl || !detailEl) return;
    if (!service) {
      priceEl.textContent = "Select a service";
      detailEl.textContent = "Starting prices use the published package rates. Sedan, coupe, and hatchback keep that price. Each larger vehicle-size category adds $20.";
      return;
    }
    const price = data[service.value];
    const vehicleLabel = vehicle?.dataset.label || "your vehicle";
    const addonText = addons.length
      ? ` ${addons.map((item) => names[item.value] || item.value).join(" and ")} ${addons.length > 1 ? "are" : "is"} quoted separately and ${addons.length > 1 ? "are" : "is"} not included in this number.`
      : "";
    if (price == null) {
      priceEl.textContent = "Inspection required";
      detailEl.textContent = `${names[service.value] || "This service"} for a ${vehicleLabel} needs a personalized inspection before a price can be given.${addonText}`;
      return;
    }
    if (!vehicle) {
      priceEl.textContent = `From $${price}`;
      detailEl.textContent = `Select a vehicle to see the starting price for ${names[service.value] || "this package"}. Each larger size category adds $${SIZE_INCREMENT}.${addonText}`;
      return;
    }
    const adjusted = startingPriceFor(price, vehicle.value);
    const step = vehicleById(vehicle.value)?.sizeStep ?? 0;
    priceEl.textContent = `$${adjusted}`;
    detailEl.textContent = step
      ? `Estimated starting price for ${names[service.value] || "this package"} on a ${vehicleLabel}. The published package price is $${price}, plus $${step * SIZE_INCREMENT} for this vehicle-size category.${addonText}`
      : `Estimated starting price for ${names[service.value] || "this package"} on a ${vehicleLabel}. Sedan, coupe, and hatchback use the published package price.${addonText}`;
  };
  form.addEventListener("change", render, { signal });
  render();
}

function validateField(input: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement) {
  const kind = input.dataset.validate;
  const value = input.value.trim();
  let message = "";
  if (kind === "name" && value.length < 2) message = "Enter your full name.";
  if (kind === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) message = "Enter a valid email address.";
  if (kind === "phone") {
    const digits = value.replace(/\D/g, "");
    const local = digits.length === 11 && digits.startsWith("1") ? digits.slice(1) : digits;
    if (local.length !== 10) message = "Enter a 10-digit phone number.";
  }
  if (kind === "year") {
    const year = Number(value);
    const max = new Date().getFullYear() + 1;
    if (!/^\d{4}$/.test(value) || year < 1980 || year > max) message = `Enter a year between 1980 and ${max}.`;
  }
  if (kind === "text" && value.length < 2) message = "This field is required.";
  if (kind === "city" && value.length < 2) message = "Enter your city.";
  input.setAttribute("aria-invalid", message ? "true" : "false");
  const error = input.parentElement?.querySelector<HTMLElement>(".field__error");
  if (error) error.textContent = message;
  return !message;
}

function validateForm(form: HTMLFormElement) {
  let ok = true;
  form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("[data-validate]").forEach((input) => {
    if (!validateField(input)) ok = false;
  });
  const services = form.querySelectorAll<HTMLInputElement>('input[name="Service Interested In"]:checked');
  const serviceError = form.querySelector<HTMLElement>('[data-error-for="services"]');
  if (!services.length) {
    ok = false;
    if (serviceError) serviceError.textContent = "Select at least one service.";
  } else if (serviceError) serviceError.textContent = "";
  return ok;
}

async function submitQuote(form: HTMLFormElement) {
  const status = form.querySelector<HTMLElement>("[data-form-status]");
  if (!validateForm(form)) {
    if (status) status.textContent = "Check the highlighted fields and try again.";
    form.querySelector<HTMLElement>("[aria-invalid='true']")?.focus();
    return;
  }
  const honey = form.querySelector<HTMLInputElement>('input[name="_honey"]');
  if (honey?.value) {
    form.hidden = true;
    document.querySelector("[data-form-success]")?.removeAttribute("hidden");
    return;
  }
  form.classList.add("is-sending");
  if (status) status.textContent = "";
  const data = new FormData(form);
  const payload: Record<string, string> = {};
  data.forEach((value, key) => {
    if (key === "_honey" || typeof value !== "string") return;
    payload[key] = payload[key] ? `${payload[key]}, ${value}` : value;
  });
  payload._replyto = payload["Email Address"] || "";
  payload._autoresponse = "AJ Car Detailing received your quote request. This confirms we have your inquiry. It is not a final quote and nothing has been booked. We will follow up by phone or email.";
  try {
    const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent("ajcardetailz@gmail.com")}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
    });
    if (!response.ok) throw new Error("Request failed");
    form.hidden = true;
    document.querySelector("[data-form-success]")?.removeAttribute("hidden");
  } catch {
    form.classList.remove("is-sending");
    if (status) {
      status.textContent = "The form could not be sent. Call or email and the request will still get through.";
    }
  }
}

let lightboxItems: HTMLElement[] = [];
let lightboxIndex = 0;

function renderLightbox() {
  let box = document.querySelector<HTMLElement>("[data-lightbox-root]");
  if (!box) {
    box = document.createElement("div");
    box.className = "lightbox";
    box.setAttribute("data-lightbox-root", "");
    box.innerHTML = `<button type="button" class="lightbox__nav lightbox__nav--prev" data-lightbox-prev aria-label="Previous">‹</button><figure><div data-lightbox-stage></div><figcaption data-lightbox-caption></figcaption></figure><button type="button" class="lightbox__nav lightbox__nav--next" data-lightbox-next aria-label="Next">›</button><button type="button" class="lightbox__close" data-lightbox-close aria-label="Close">×</button>`;
    document.body.appendChild(box);
  }
  const item = lightboxItems[lightboxIndex];
  if (!item) return;
  const stage = box.querySelector<HTMLElement>("[data-lightbox-stage]");
  const caption = box.querySelector<HTMLElement>("[data-lightbox-caption]");
  if (!stage || !caption) return;
  const video = item.dataset.video;
  const image = item.dataset.image || "";
  const alt = item.dataset.alt || "";
  stage.replaceChildren();
  if (video) {
    const el = document.createElement("video");
    el.src = video;
    el.poster = image;
    el.controls = true;
    el.autoplay = true;
    el.muted = true;
    el.playsInline = true;
    el.setAttribute("playsinline", "");
    el.setAttribute("webkit-playsinline", "");
    stage.appendChild(el);
  } else {
    const img = document.createElement("img");
    img.src = image;
    img.alt = alt;
    stage.appendChild(img);
  }
  caption.textContent = item.dataset.caption || alt;
  box.hidden = false;
  document.body.style.overflow = "hidden";
}

function openLightbox(index: number) {
  lightboxItems = [...document.querySelectorAll<HTMLElement>("[data-lightbox]")].filter((item) => !item.classList.contains("is-hidden"));
  lightboxIndex = index;
  renderLightbox();
}

function closeLightbox() {
  const box = document.querySelector<HTMLElement>("[data-lightbox-root]");
  if (!box) return;
  box.hidden = true;
  const stage = box.querySelector("[data-lightbox-stage]");
  if (stage) stage.replaceChildren();
  document.body.style.overflow = "";
}

function onClick(event: Event) {
  const target = event.target as HTMLElement | null;
  if (!target) return;

  const filter = target.closest<HTMLButtonElement>("[data-filter]");
  if (filter) {
    const value = filter.dataset.filter || "all";
    document.querySelectorAll<HTMLButtonElement>("[data-filter]").forEach((button) => {
      const on = button === filter;
      button.classList.toggle("is-active", on);
      button.setAttribute("aria-pressed", String(on));
    });
    let shown = 0;
    document.querySelectorAll<HTMLElement>("[data-categories]").forEach((card) => {
      const cats = (card.dataset.categories || "").split(",");
      const hide = value !== "all" && !cats.includes(value);
      card.classList.toggle("is-hidden", hide);
      if (!hide) shown += 1;
    });
    const empty = document.querySelector<HTMLElement>("[data-gallery-empty]");
    if (empty) empty.hidden = shown !== 0;
    return;
  }

  const clip = target.closest<HTMLElement>("[data-video-toggle]");
  if (clip) {
    const video = clip.querySelector("video");
    if (video) {
      if (video.paused) void playVideo(video);
      else video.pause();
    }
    return;
  }

  const card = target.closest<HTMLElement>("[data-lightbox]");
  if (card && !target.closest("a")) {
    const cards = [...document.querySelectorAll<HTMLElement>("[data-lightbox]")].filter((item) => !item.classList.contains("is-hidden"));
    openLightbox(cards.indexOf(card));
    return;
  }
  if (target.closest("[data-lightbox-close]")) closeLightbox();
  if (target.closest("[data-lightbox-prev]")) {
    lightboxIndex = (lightboxIndex - 1 + lightboxItems.length) % lightboxItems.length;
    renderLightbox();
  }
  if (target.closest("[data-lightbox-next]")) {
    lightboxIndex = (lightboxIndex + 1) % lightboxItems.length;
    renderLightbox();
  }

  const tab = target.closest<HTMLButtonElement>("[data-compare-tab]");
  if (tab) {
    const id = tab.dataset.compareTab;
    document.querySelectorAll<HTMLButtonElement>("[data-compare-tab]").forEach((button) => {
      const on = button === tab;
      button.classList.toggle("is-active", on);
      button.setAttribute("aria-selected", String(on));
    });
    document.querySelectorAll<HTMLElement>("[data-compare-panel]").forEach((panel) => {
      panel.classList.toggle("is-active", panel.dataset.comparePanel === id);
    });
  }

  const town = target.closest<HTMLButtonElement>("[data-town]");
  if (town) {
    document.querySelectorAll<HTMLButtonElement>("[data-town]").forEach((button) => button.classList.toggle("is-active", button === town));
    const frame = document.querySelector<HTMLIFrameElement>("[data-map]");
    if (frame && town.dataset.query) frame.src = town.dataset.query;
  }

  const spot = target.closest<HTMLButtonElement>("[data-spot]");
  if (spot) {
    document.querySelectorAll<HTMLButtonElement>("[data-spot]").forEach((button) => {
      const on = button === spot;
      button.classList.toggle("is-active", on);
      button.setAttribute("aria-pressed", String(on));
    });
    const photo = document.querySelector<HTMLImageElement>("[data-spot-photo]");
    if (photo && spot.dataset.image) {
      photo.src = spot.dataset.image;
      photo.alt = spot.dataset.alt || "";
      if (spot.dataset.focus) photo.style.objectPosition = spot.dataset.focus;
    }
  }
}

function onKey(event: KeyboardEvent) {
  if (event.key === "Escape") closeLightbox();
}

function onSubmit(event: Event) {
  const form = (event.target as HTMLElement | null)?.closest<HTMLFormElement>("[data-quote-form]");
  if (!form) return;
  event.preventDefault();
  void submitQuote(form);
}

function onFocusOut(event: Event) {
  const input = (event.target as HTMLElement | null)?.closest<HTMLInputElement>("[data-validate]");
  if (input) validateField(input);
}

function onInput(event: Event) {
  const search = (event.target as HTMLElement | null)?.closest<HTMLInputElement>("[data-faq-search]");
  if (!search) return;
  const query = search.value.trim().toLowerCase();
  document.querySelectorAll<HTMLElement>("[data-faq]").forEach((item) => {
    const text = item.textContent?.toLowerCase() || "";
    item.classList.toggle("is-hidden", query.length > 0 && !text.includes(query));
  });
  document.querySelectorAll<HTMLElement>("[data-faq-group]").forEach((group) => {
    group.hidden = !group.querySelector("[data-faq]:not(.is-hidden)");
  });
}

function onPointerOver(event: PointerEvent) {
  const video = (event.target as HTMLElement | null)?.closest<HTMLVideoElement>("video[data-hover-play], video[data-inview-play]");
  if (!video || prefersReducedMotion()) return;
  void playVideo(video);
}

function onPointerOut(event: PointerEvent) {
  const video = (event.target as HTMLElement | null)?.closest<HTMLVideoElement>("video[data-hover-play]");
  if (!video || video.hasAttribute("data-inview-play")) return;
  const next = event.relatedTarget;
  if (next instanceof Node && video.contains(next)) return;
  video.pause();
}

function onScroll() {
  document.getElementById("site-header")?.classList.toggle("scrolled", window.scrollY > 24);
  const floatQuote = document.querySelector(".float-quote");
  const footer = document.querySelector(".site-footer");
  const footerInView = footer ? footer.getBoundingClientRect().top < window.innerHeight - 12 : false;
  floatQuote?.classList.toggle("is-visible", window.scrollY > window.innerHeight * 0.7 && !footerInView);
  floatQuote?.classList.toggle("is-footer", footerInView);
  updateParallax();
}

function boot(signal: AbortSignal) {
  closeLightbox();
  initReveal(signal);
  initHeroVideo();
  initInviewVideos(signal);
  initEstimator(signal);
  initCompareSliders(signal);
  prefillQuote();
  updateParallax();
}

export function SiteEffects() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const search = searchParams.toString();

  useEffect(() => {
    document.addEventListener("click", onClick);
    document.addEventListener("pointerover", onPointerOver);
    document.addEventListener("pointerout", onPointerOut);
    document.addEventListener("keydown", onKey);
    document.addEventListener("submit", onSubmit);
    document.addEventListener("focusout", onFocusOut);
    document.addEventListener("input", onInput);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("pointerover", onPointerOver);
      document.removeEventListener("pointerout", onPointerOut);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("submit", onSubmit);
      document.removeEventListener("focusout", onFocusOut);
      document.removeEventListener("input", onInput);
      window.removeEventListener("scroll", onScroll);
      closeLightbox();
    };
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    boot(controller.signal);
    return () => controller.abort();
  }, [pathname, search]);

  return null;
}
