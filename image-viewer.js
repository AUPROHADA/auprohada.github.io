(function () {
  "use strict";

  const excludedImages = "header img, footer img, .logo img, .brand img, .legal-brand img, .cur-logo img, #cur img, .aup-lightbox img";
  const groupedImages = "[data-lightbox-group], .photo-gallery, .gallery-grid, #alist";
  const overlay = document.createElement("div");
  overlay.className = "aup-lightbox";
  overlay.id = "aup-lightbox";
  overlay.hidden = true;
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-label", "Visualisation d’image");
  overlay.tabIndex = -1;

  const toolbar = document.createElement("div");
  toolbar.className = "aup-lightbox-toolbar";
  const counter = document.createElement("span");
  counter.className = "aup-lightbox-counter";
  counter.setAttribute("aria-live", "polite");
  const closeButton = makeButton("Fermer la visualisation", "×", "aup-lightbox-close");
  toolbar.append(counter, closeButton);

  const stage = document.createElement("div");
  stage.className = "aup-lightbox-stage";
  const image = document.createElement("img");
  image.className = "aup-lightbox-image";
  image.draggable = false;
  const loading = document.createElement("p");
  loading.className = "aup-lightbox-status";
  loading.textContent = "Chargement de l’image…";
  loading.setAttribute("role", "status");
  const previousButton = makeButton("Image précédente", "‹", "aup-lightbox-previous");
  const nextButton = makeButton("Image suivante", "›", "aup-lightbox-next");
  stage.append(image, loading, previousButton, nextButton);

  const caption = document.createElement("div");
  caption.className = "aup-lightbox-caption";
  const captionTitle = document.createElement("p");
  const captionMeta = document.createElement("p");
  caption.append(captionTitle, captionMeta);
  overlay.append(toolbar, stage, caption);
  document.body.appendChild(overlay);

  let items = [];
  let currentIndex = 0;
  let returnFocus = null;
  let savedScroll = null;
  let pointerScroll = null;
  let closeTimer = 0;
  let swipeStart = null;

  function makeButton(label, symbol, className) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = className;
    button.setAttribute("aria-label", label);
    if (className === "aup-lightbox-trigger") {
      button.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 4H4v5M4 4l7 7M15 20h5v-5m0 5-7-7M15 4h5v5m0-5-7 7M9 20H4v-5m0 5 7-7"/></svg>';
    } else {
      button.textContent = symbol;
    }
    return button;
  }

  function isEligible(imageElement) {
    return imageElement instanceof HTMLImageElement
      && !imageElement.matches(excludedImages)
      && !imageElement.closest(".aup-lightbox")
      && !imageElement.dataset.lightboxIgnore;
  }

  function labelFor(imageElement) {
    const figure = imageElement.closest("figure");
    const figcaption = figure && figure.querySelector("figcaption");
    return (figcaption && figcaption.textContent.trim())
      || imageElement.getAttribute("alt")
      || "";
  }

  function groupFor(imageElement) {
    const group = imageElement.closest(groupedImages);
    if (!group) return [imageElement];
    return Array.from(group.querySelectorAll("img")).filter(isEligible);
  }

  function hostFor(link, imageElement) {
    const newsImage = imageElement.closest(".news-image");
    if (newsImage) return newsImage;
    const publication = imageElement.closest(".publication");
    if (publication) return publication;
    const poster = imageElement.closest(".poster");
    if (poster) return poster.parentElement;
    return link.parentElement;
  }

  function prepareImage(imageElement) {
    if (!isEligible(imageElement) || imageElement.dataset.lightboxPrepared) return;
    imageElement.dataset.lightboxPrepared = "true";

    const link = imageElement.closest("a");
    if (link) {
      const host = hostFor(link, imageElement);
      if (!host) return;
      host.classList.add("aup-lightbox-host");
      const button = makeButton("Afficher l’image en grand", "⤢", "aup-lightbox-trigger");
      button.addEventListener("click", function (event) {
        event.preventDefault();
        event.stopPropagation();
        openFor(imageElement, button);
      });
      host.appendChild(button);
      return;
    }

    imageElement.classList.add("aup-lightbox-clickable");
    imageElement.tabIndex = 0;
    imageElement.setAttribute("role", "button");
    const label = labelFor(imageElement);
    imageElement.setAttribute("aria-label", label
      ? "Afficher en grand : " + label
      : "Afficher l’image en grand");
  }

  function prepareImages(root) {
    if (root instanceof HTMLImageElement) prepareImage(root);
    if (root.querySelectorAll) {
      root.querySelectorAll("img").forEach(prepareImage);
    }
  }

  function metadataFor(imageElement) {
    const host = imageElement.closest(".news-card, .publication, .featured, .article-view");
    if (!host) return "";
    if (host.classList.contains("article-view")) {
      const byline = host.querySelector(".article-byline");
      const aside = host.querySelector(".article-aside");
      const details = aside
        ? Array.from(aside.querySelectorAll("div")).map(function (item) {
          return item.textContent.replace(/\s+/g, " ").trim();
        }).filter(Boolean)
        : [];
      return [byline && byline.textContent.trim()].concat(details).filter(Boolean).join(" · ");
    }
    const metadata = host.querySelector(".news-meta, .pub-meta, .article-byline, .event-facts");
    return metadata ? metadata.textContent.replace(/\s+/g, " ").trim() : "";
  }

  function showCurrentImage() {
    const current = items[currentIndex];
    if (!current) return;

    const title = labelFor(current);
    const metadata = metadataFor(current);
    captionTitle.textContent = title;
    captionMeta.textContent = metadata;
    captionTitle.hidden = !title;
    captionMeta.hidden = !metadata;
    caption.hidden = !title && !metadata;

    counter.textContent = items.length > 1
      ? (currentIndex + 1) + " / " + items.length
      : "";
    counter.hidden = items.length < 2;
    previousButton.hidden = items.length < 2;
    nextButton.hidden = items.length < 2;

    image.hidden = true;
    image.alt = current.getAttribute("alt") || title;
    loading.textContent = "Chargement de l’image…";
    loading.hidden = false;
    loading.classList.add("is-loading");
    image.onload = function () {
      image.hidden = false;
      loading.hidden = true;
      loading.classList.remove("is-loading");
    };
    image.onerror = function () {
      image.hidden = true;
      loading.textContent = "Impossible de charger cette image.";
      loading.hidden = false;
      loading.classList.remove("is-loading");
    };
    image.src = current.currentSrc || current.src;
    if (image.complete && image.naturalWidth > 0) {
      image.hidden = false;
      loading.hidden = true;
      loading.classList.remove("is-loading");
    }
  }

  function openFor(imageElement, trigger) {
    window.clearTimeout(closeTimer);
    const group = groupFor(imageElement);
    items = group.length ? group : [imageElement];
    currentIndex = items.indexOf(imageElement);
    if (currentIndex < 0) currentIndex = 0;
    returnFocus = trigger || imageElement;
    savedScroll = pointerScroll && pointerScroll.trigger === returnFocus
      && Date.now() - pointerScroll.time < 1000
      ? pointerScroll.position
      : { x: window.scrollX, y: window.scrollY };
    pointerScroll = null;
    document.documentElement.classList.add("aup-lightbox-locked");
    document.body.classList.add("aup-lightbox-locked");
    overlay.hidden = false;
    showCurrentImage();
    requestAnimationFrame(function () {
      overlay.classList.add("is-open");
      closeButton.focus({ preventScroll: true });
    });
  }

  function closeViewer() {
    if (overlay.hidden) return;
    overlay.classList.remove("is-open");
    document.documentElement.classList.remove("aup-lightbox-locked");
    document.body.classList.remove("aup-lightbox-locked");
    document.documentElement.classList.add("aup-lightbox-restoring");
    if (savedScroll) window.scrollTo(savedScroll.x, savedScroll.y);

    closeTimer = window.setTimeout(function () {
      if (!overlay.classList.contains("is-open")) overlay.hidden = true;
      document.documentElement.classList.remove("aup-lightbox-restoring");
      if (returnFocus && returnFocus.isConnected) returnFocus.focus({ preventScroll: true });
      returnFocus = null;
      savedScroll = null;
      items = [];
    }, 220);
  }

  function move(direction) {
    if (items.length < 2) return;
    currentIndex = (currentIndex + direction + items.length) % items.length;
    showCurrentImage();
  }

  closeButton.addEventListener("click", closeViewer);
  previousButton.addEventListener("click", function () { move(-1); });
  nextButton.addEventListener("click", function () { move(1); });
  overlay.addEventListener("click", function (event) {
    if (event.target !== image && !event.target.closest("button")) closeViewer();
  });

  document.addEventListener("pointerdown", function (event) {
    const trigger = event.target.closest
      && event.target.closest(".aup-lightbox-trigger, img.aup-lightbox-clickable");
    pointerScroll = trigger
      ? { trigger: trigger, position: { x: window.scrollX, y: window.scrollY }, time: Date.now() }
      : null;
  }, true);

  document.addEventListener("click", function (event) {
    const imageElement = event.target.closest("img[data-lightbox-prepared]");
    if (!imageElement || imageElement.closest("a")) return;
    openFor(imageElement);
  });

  document.addEventListener("keydown", function (event) {
    if (!overlay.classList.contains("is-open")) {
      const imageElement = event.target.closest && event.target.closest("img.aup-lightbox-clickable");
      if (imageElement && (event.key === "Enter" || event.key === " ")) {
        event.preventDefault();
        openFor(imageElement);
      }
      return;
    }

    if (event.key === "Escape") {
      event.preventDefault();
      closeViewer();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      move(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      move(1);
    } else if (event.key === "Tab") {
      const focusable = Array.from(overlay.querySelectorAll("button:not([hidden])"));
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  stage.addEventListener("pointerdown", function (event) {
    if (event.pointerType === "touch") {
      swipeStart = { x: event.clientX, y: event.clientY };
      stage.setPointerCapture(event.pointerId);
    }
  });
  stage.addEventListener("pointerup", function (event) {
    if (!swipeStart) return;
    const deltaX = event.clientX - swipeStart.x;
    const deltaY = event.clientY - swipeStart.y;
    swipeStart = null;
    if (Math.abs(deltaX) > 48 && Math.abs(deltaX) > Math.abs(deltaY) * 1.25) {
      move(deltaX < 0 ? 1 : -1);
    }
  });
  stage.addEventListener("pointercancel", function () { swipeStart = null; });

  prepareImages(document);
  const observer = new MutationObserver(function (records) {
    records.forEach(function (record) {
      record.addedNodes.forEach(function (node) {
        if (node.nodeType === Node.ELEMENT_NODE) prepareImages(node);
      });
    });
  });
  observer.observe(document.body, { childList: true, subtree: true });
}());
