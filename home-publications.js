(function () {
  "use strict";

  const container = document.getElementById("homepage-news");
  const items = window.AUPROHADA_PUBLICATIONS;
  if (!container) return;
  if (!Array.isArray(items)) {
    container.textContent = "Les actualités sont momentanément indisponibles.";
    return;
  }

  function addArrow(link) {
    const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    icon.setAttribute("class", "icon button-arrow");
    icon.setAttribute("viewBox", "0 0 24 24");
    icon.setAttribute("fill", "none");
    icon.setAttribute("stroke", "currentColor");
    icon.setAttribute("stroke-width", "1.75");
    icon.setAttribute("stroke-linecap", "round");
    icon.setAttribute("stroke-linejoin", "round");
    icon.setAttribute("aria-hidden", "true");
    icon.innerHTML = '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>';
    link.appendChild(icon);
  }

  function formatDate(value) {
    const date = new Date(value + "T00:00:00Z");
    return Number.isNaN(date.getTime()) ? value : new Intl.DateTimeFormat("fr-FR", {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC"
    }).format(date);
  }

  const latest = items
    .filter(function (item) { return item.status === "published" && item.homepageFeatured; })
    .sort(function (a, b) { return b.date.localeCompare(a.date); })
    .slice(0, 3);

  const activities = document.getElementById("alist");
  const upcomingActivity = items.find(function (item) {
    return item.status === "published" && item.activityFeatured;
  });
  if (activities && upcomingActivity) {
    const card = document.createElement("article");
    card.className = "card activity-item";

    const imageLink = document.createElement("a");
    imageLink.href = "actualites.html?article=" + encodeURIComponent(upcomingActivity.slug);
    const activityImage = document.createElement("img");
    activityImage.className = "activity-card-photo";
    activityImage.src = upcomingActivity.image;
    activityImage.alt = upcomingActivity.imageAlt || upcomingActivity.title;
    activityImage.loading = "lazy";
    imageLink.appendChild(activityImage);

    const heading = document.createElement("h3");
    const title = document.createElement("a");
    title.href = imageLink.href;
    title.textContent = upcomingActivity.title;
    heading.appendChild(title);

    const summary = document.createElement("p");
    summary.textContent = upcomingActivity.summary;
    const read = document.createElement("a");
    read.className = "text-link button-bar button-card button-dark";
    read.href = imageLink.href;
    read.textContent = "Lire l’article";
    addArrow(read);
    card.append(imageLink, heading, summary, read);
    activities.prepend(card);
  }

  latest.forEach(function (item, index) {
    const card = document.createElement("article");
    card.className = "news-card";
    if (index) card.style.setProperty("--i", String(index));

    const imageWrap = document.createElement("div");
    imageWrap.className = "news-image";
    const imageLink = document.createElement("a");
    imageLink.href = "actualites.html?article=" + encodeURIComponent(item.slug);
    const image = document.createElement("img");
    image.src = item.image;
    image.alt = item.imageAlt || item.title;
    image.loading = "lazy";
    imageLink.appendChild(image);
    imageWrap.appendChild(imageLink);

    const body = document.createElement("div");
    body.className = "news-body";
    const meta = document.createElement("div");
    meta.className = "news-meta";
    const category = document.createElement("span");
    category.textContent = item.category;
    const date = document.createElement("span");
    date.textContent = formatDate(item.date);
    meta.append(category, date);

    const heading = document.createElement("h3");
    const title = document.createElement("a");
    title.href = imageLink.href;
    title.textContent = item.title;
    heading.appendChild(title);
    const summary = document.createElement("p");
    summary.textContent = item.summary;
    const read = document.createElement("a");
    read.className = "text-link button-bar button-card button-dark";
    read.href = imageLink.href;
    read.textContent = "Lire l’article";
    addArrow(read);
    body.append(meta, heading, summary, read);
    card.append(imageWrap, body);
    container.appendChild(card);
  });

  const previous = document.getElementById("home-news-prev");
  const next = document.getElementById("home-news-next");
  let homeNewsPosition = 0;
  function moveHomeNews(direction) {
    const cards = Array.from(container.children);
    if (!cards.length) return;
    homeNewsPosition = Math.max(0, Math.min(cards.length - 1, homeNewsPosition + direction));
    cards[homeNewsPosition].scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
  }
  if (previous) previous.addEventListener("click", function () { moveHomeNews(-1); });
  if (next) next.addEventListener("click", function () { moveHomeNews(1); });
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches && container.children.length > 1) {
    window.setInterval(function () {
      moveHomeNews(1);
      if (homeNewsPosition === container.children.length - 1) {
        window.setTimeout(function () {
          homeNewsPosition = -1;
          moveHomeNews(1);
        }, 100);
      }
    }, 6000);
  }
}());
