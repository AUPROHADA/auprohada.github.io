(function () {
  "use strict";

  const categories = [
    "Toutes les actualités",
    "Vie associative",
    "Formations",
    "Conférences et rencontres scientifiques",
    "Concours et excellence académique",
    "Activités des sections",
    "Communiqués et annonces",
    "Partenariats et opportunités"
  ];
  const pageSize = 6;
  const siteBase = "https://auprohada.github.io/";
  const journal = document.getElementById("journal-view");
  const articleView = document.getElementById("article-view");
  const filters = document.getElementById("category-filters");
  const list = document.getElementById("publication-list");
  const searchForm = document.getElementById("publication-search");
  const searchInput = document.getElementById("publication-query");
  const searchToggle = document.getElementById("search-toggle");
  const noResults = document.getElementById("no-results");
  const loadMore = document.getElementById("load-more");
  const resultCount = document.getElementById("result-count");
  let publications = [];
  let activeCategory = categories[0];
  let visibleCount = pageSize;

  function element(tag, value, className) {
    const node = document.createElement(tag);
    if (value !== undefined && value !== null) node.textContent = value;
    if (className) node.className = className;
    return node;
  }

  const iconPaths = {
    "arrow-left": '<path d="M19 12H5"/><path d="m12 19-7-7 7-7"/>',
    "arrow-right": '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    "arrow-up-right": '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
    calendar: '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>'
  };

  function icon(name, className) {
    if (!iconPaths[name]) throw new Error("Icône AUPROHADA inconnue : " + name);
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", className || "icon");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.75");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");
    svg.innerHTML = iconPaths[name];
    return svg;
  }

  function addIcon(node, name, className) {
    node.appendChild(icon(name, className));
    return node;
  }

  function formatDate(value) {
    if (!value) return "";
    const date = new Date(value + "T00:00:00Z");
    if (Number.isNaN(date.getTime())) return value;
    return new Intl.DateTimeFormat("fr-FR", {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC"
    }).format(date);
  }

  function normalize(value) {
    return (value || "")
      .toLocaleLowerCase("fr")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function articleHref(publication) {
    return "actualites.html?article=" + encodeURIComponent(publication.slug);
  }

  function externalLink(url, label, className, iconName) {
    const link = element("a", label, className);
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    if (iconName) addIcon(link, iconName, "icon " + (className && className.indexOf("button-bar") !== -1 ? "button-arrow" : "link-icon"));
    return link;
  }

  function addImage(container, publication, className) {
    const image = element("img", null, className);
    image.src = publication.image;
    image.alt = publication.imageAlt || publication.title;
    image.loading = "lazy";
    image.addEventListener("error", function () {
      image.hidden = true;
    }, { once: true });
    container.appendChild(image);
    return image;
  }

  function renderFeatured() {
    const container = document.getElementById("featured-publication");
    const featured = publications.find(function (item) { return item.featured; });
    container.replaceChildren();
    if (!featured) {
      container.hidden = true;
      return;
    }

    container.hidden = false;
    const isUpcoming = Boolean(featured.eventDate && featured.eventDate >= new Date().toISOString().slice(0, 10));
    const poster = element("a", null, "poster");
    poster.href = articleHref(featured);
    addImage(poster, featured, "");
    const copy = element("div", null, "featured-copy");
    const eyebrow = element("span", (isUpcoming ? "À venir · " + formatDate(featured.eventDate) : "Archive · " + formatDate(featured.eventDate || featured.date)), "eyebrow");
    const heading = element("h2");
    const title = element("a", featured.title);
    title.href = articleHref(featured);
    heading.appendChild(title);
    const facts = element("div", null, "event-facts");
    facts.append(
      element("span", "Catégorie : " + featured.category),
      element("span", "Publication source : " + formatDate(featured.date)),
      element("span", "Événement annoncé : " + formatDate(featured.eventDate))
    );
    const read = element("a", isUpcoming ? "Consulter l’annonce" : "Découvrir l’archive", "source-link button-bar button-primary");
    read.href = articleHref(featured);
    addIcon(read, "arrow-right", "icon button-arrow");
    const source = externalLink(featured.source, "Voir la publication originale", "read button-bar button-secondary");
    copy.append(eyebrow, heading, element("p", featured.summary), facts, read, source);
    container.append(poster, copy);
  }

  function renderFilters() {
    filters.replaceChildren();
    categories.forEach(function (category) {
      const button = element("button", category, "filter");
      button.type = "button";
      button.setAttribute("aria-pressed", String(category === activeCategory));
      button.addEventListener("click", function () {
        activeCategory = category;
        visibleCount = pageSize;
        renderFilters();
        renderList();
      });
      filters.appendChild(button);
    });
  }

  function searchableText(publication) {
    const bodyText = (publication.body || []).map(function (section) {
      return [section.heading].concat(section.paragraphs || []).join(" ");
    }).join(" ");
    return normalize([
      publication.title,
      publication.category,
      publication.summary,
      publication.imageAlt,
      bodyText
    ].join(" "));
  }

  function matches(publication) {
    const query = normalize(searchInput.value).trim();
    const terms = query.split(/\s+/).filter(Boolean);
    const categoryMatches = activeCategory === categories[0] || publication.category === activeCategory;
    const text = searchableText(publication);
    return categoryMatches && terms.every(function (term) { return text.includes(term); });
  }

  function renderCarousel() {
    const track = document.getElementById("news-carousel-track");
    const dots = document.getElementById("carousel-dots");
    const previous = document.getElementById("carousel-prev");
    const next = document.getElementById("carousel-next");
    if (!track || !dots || !previous || !next) return;

    const items = publications.slice(0, 9);
    track.replaceChildren();
    dots.replaceChildren();
    items.forEach(function (publication, index) {
      const card = element("article", null, "carousel-card");
      const imageLink = element("a", null, "carousel-card-image");
      imageLink.href = articleHref(publication);
      imageLink.setAttribute("aria-label", "Lire : " + publication.title);
      addImage(imageLink, publication, "");

      const copy = element("div", null, "carousel-card-copy");
      const meta = element("div", publication.category + " · " + formatDate(publication.date), "pub-meta");
      const heading = element("h3");
      const title = element("a", publication.title);
      title.href = articleHref(publication);
      heading.appendChild(title);
      const link = element("a", "Lire l’actualité", "carousel-card-link");
      link.href = articleHref(publication);
      addIcon(link, "arrow-right", "icon button-arrow");
      copy.append(meta, heading, element("p", publication.summary), link);
      card.append(imageLink, copy);
      track.appendChild(card);

      const dot = element("button", null, "carousel-dot");
      dot.type = "button";
      dot.setAttribute("aria-label", "Afficher l’actualité " + (index + 1));
      dot.setAttribute("aria-current", String(index === 0));
      dot.addEventListener("click", function () {
        card.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
      });
      dots.appendChild(dot);
    });

    let timer = null;
    let position = 0;
    function updateDots() {
      const cards = Array.from(track.children);
      const cardWidth = cards[0] ? cards[0].getBoundingClientRect().width + 18 : 1;
      position = Math.max(0, Math.round(track.scrollLeft / cardWidth));
      Array.from(dots.children).forEach(function (dot, index) {
        dot.setAttribute("aria-current", String(index === position));
      });
    }
    function go(direction) {
      const cards = Array.from(track.children);
      if (!cards.length) return;
      position = Math.max(0, Math.min(cards.length - 1, position + direction));
      cards[position].scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
      updateDots();
    }
    function stopTimer() {
      if (timer) window.clearInterval(timer);
      timer = null;
    }
    function startTimer() {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      stopTimer();
      timer = window.setInterval(function () {
        const cards = Array.from(track.children);
        if (!cards.length) return;
        position = position >= cards.length - 1 ? 0 : position + 1;
        cards[position].scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
        updateDots();
      }, 5000);
    }
    previous.addEventListener("click", function () { go(-1); startTimer(); });
    next.addEventListener("click", function () { go(1); startTimer(); });
    track.addEventListener("scroll", updateDots, { passive: true });
    track.addEventListener("mouseenter", stopTimer);
    track.addEventListener("mouseleave", startTimer);
    track.addEventListener("focusin", stopTimer);
    track.addEventListener("focusout", startTimer);
    startTimer();
  }

  function renderCard(publication) {
    const card = element("article", null, "publication");
    const imageLink = element("a");
    imageLink.href = articleHref(publication);
    imageLink.setAttribute("aria-label", "Lire : " + publication.title);
    addImage(imageLink, publication, "pub-image");

    const copy = element("div", null, "pub-copy");
    const meta = element("div", null, "pub-meta");
    meta.append(
      element("span", publication.category),
      element("span", formatDate(publication.date))
    );
    const heading = element("h3");
    const title = element("a", publication.title);
    title.href = articleHref(publication);
    heading.appendChild(title);
    const read = element("a", "Lire l’article", "read button-bar button-card button-dark");
    read.href = articleHref(publication);
    addIcon(read, "arrow-right", "icon button-arrow");
    copy.append(meta, heading, element("p", publication.summary), read);
    card.append(imageLink, copy);
    return card;
  }

  function renderList() {
    const matching = publications.filter(matches);
    const featured = matching.find(function (item) { return item.featured; });
    const regular = matching.filter(function (item) { return !item.featured; });
    const visible = regular.slice(0, visibleCount);

    list.replaceChildren();
    visible.forEach(function (publication) {
      list.appendChild(renderCard(publication));
    });
    noResults.classList.toggle("show", matching.length === 0);
    resultCount.textContent = matching.length + (matching.length === 1 ? " publication" : " publications");
    loadMore.hidden = regular.length <= visibleCount;

    const featuredContainer = document.getElementById("featured-publication");
    featuredContainer.hidden = !featured;
  }

  function setMeta(selector, attribute, value) {
    const node = document.querySelector(selector);
    if (node) node.setAttribute(attribute, value);
  }

  function setArticleMetadata(publication) {
    const title = publication.title + " | AUPROHADA";
    const description = publication.summary.slice(0, 155);
    const canonical = new URL(articleHref(publication), siteBase).href;
    document.title = title;
    setMeta('meta[name="description"]', "content", description);
    setMeta('meta[property="og:type"]', "content", "article");
    setMeta('meta[property="og:title"]', "content", title);
    setMeta('meta[property="og:description"]', "content", description);
    setMeta('meta[property="og:url"]', "content", canonical);
    setMeta('meta[property="og:image"]', "content", publication.image);
    setMeta('link[rel="canonical"]', "href", canonical);
  }

  function articleLink(label, publication) {
    if (!publication) return element("div");
    const link = element("a");
    link.href = articleHref(publication);
    link.append(element("span", label), element("strong", publication.title));
    const iconContainer = element("span", null, "article-nav-icon");
    iconContainer.setAttribute("aria-hidden", "true");
    iconContainer.appendChild(icon(label === "Publication précédente" ? "arrow-left" : "arrow-right", "icon icon-20"));
    link.appendChild(iconContainer);
    return link;
  }

  function renderShare(publication) {
    const url = new URL(articleHref(publication), siteBase).href;
    const message = publication.title + " — " + url;
    const section = element("div", null, "share");
    section.appendChild(element("strong", "Partager cette publication"));
    section.appendChild(externalLink("https://wa.me/?text=" + encodeURIComponent(message), "WhatsApp"));
    section.appendChild(externalLink("https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(url), "Facebook"));
    section.appendChild(externalLink("https://www.linkedin.com/sharing/share-offsite/?url=" + encodeURIComponent(url), "LinkedIn"));
    const copy = element("button", "Copier le lien");
    copy.type = "button";
    const status = element("p", "", "share-status");
    status.setAttribute("role", "status");
    copy.addEventListener("click", async function () {
      try {
        await navigator.clipboard.writeText(url);
        status.textContent = "Lien copié.";
      } catch (error) {
        status.textContent = "La copie automatique est indisponible. Copiez l’adresse de la page depuis la barre du navigateur.";
      }
    });
    section.append(copy, status);
    return section;
  }

  function renderArticle(publication) {
    if (!publication) {
      document.title = "Publication introuvable | AUPROHADA";
      const missing = element("div");
      missing.append(
        element("span", "Actualités", "eyebrow"),
        element("h1", "Publication introuvable"),
        element("p", "Cette adresse ne correspond à aucune publication disponible.")
      );
      const back = element("a", "Retour aux actualités", "article-back button-bar");
      back.href = "actualites.html";
      addIcon(back, "arrow-right", "icon button-arrow");
      missing.appendChild(back);
      articleView.replaceChildren(missing);
      journal.hidden = true;
      articleView.hidden = false;
      return;
    }

    setArticleMetadata(publication);
    const header = element("header", null, "article-header");
    const breadcrumb = element("div", null, "breadcrumb");
    const breadcrumbLink = element("a", "Actualités");
    breadcrumbLink.href = "actualites.html";
    breadcrumb.append(breadcrumbLink, document.createTextNode(" / " + publication.category));
    const byline = element("div", null, "article-byline");
    byline.append(element("span", formatDate(publication.date)));
    if (publication.author) byline.append(element("span", publication.author));
    header.append(
      breadcrumb,
      element("span", publication.category, "eyebrow"),
      element("h1", publication.title),
      element("p", publication.summary, "summary"),
      byline
    );

    const figure = element("figure", null, "article-cover");
    addImage(figure, publication, "");
    figure.appendChild(element("figcaption", publication.imageAlt || publication.title));

    const aside = element("aside", null, "article-aside");
    const publishedDate = element("div", null, "article-date-card");
    const publishedIcon = element("span", null, "article-date-icon");
    publishedIcon.setAttribute("aria-hidden", "true");
    publishedIcon.appendChild(icon("calendar", "icon icon-16"));
    publishedDate.appendChild(publishedIcon);
    publishedDate.appendChild(element("span", "Publié le", "article-date-label"));
    const publishedTime = element("time", formatDate(publication.date), "article-date-value");
    publishedTime.dateTime = publication.date;
    publishedDate.appendChild(publishedTime);

    const eventDate = element("div", null, "article-date-card article-event-date");
    const eventIcon = element("span", null, "article-date-icon");
    eventIcon.setAttribute("aria-hidden", "true");
    eventIcon.appendChild(icon("calendar", "icon icon-16"));
    eventDate.appendChild(eventIcon);
    if (publication.eventDate) {
      eventDate.appendChild(element("span", "Date annoncée", "article-date-label"));
      const eventTime = element("time", formatDate(publication.eventDate), "article-date-value");
      eventTime.dateTime = publication.eventDate;
      eventDate.appendChild(eventTime);
    } else {
      eventDate.appendChild(element("span", "Publication d’actualité", "article-date-label"));
    }

    aside.append(
      publishedDate,
      eventDate
    );
    aside.appendChild(externalLink(publication.source, "Consulter la publication originale", "button-bar button-dark", "arrow-up-right"));
    const layout = element("div", null, "article-layout");
    const body = element("div", null, "article-body");
    if (!publication.fullText) {
      body.appendChild(element("p", "Synthèse éditoriale de la publication d’origine. Pour consulter son texte intégral et son contexte, rendez-vous sur le site source."));
    }
    (publication.body || []).forEach(function (section) {
      if (section.heading) body.appendChild(element("h2", section.heading));
      (section.paragraphs || []).forEach(function (paragraph) {
        body.appendChild(element("p", paragraph));
      });
    });
    layout.append(aside, body);

    const parts = [header, figure, layout];
    if (publication.gallery && publication.gallery.length) {
      const gallery = element("section", null, "article-gallery");
      gallery.appendChild(element("h2", "Galerie"));
      const grid = element("div", null, "gallery-grid");
      publication.gallery.forEach(function (imageData) {
        const image = element("img");
        image.src = typeof imageData === "string" ? imageData : imageData.src;
        image.alt = typeof imageData === "string" ? publication.title : (imageData.alt || publication.title);
        image.loading = "lazy";
        grid.appendChild(image);
      });
      gallery.appendChild(grid);
      parts.push(gallery);
    }
    parts.push(renderShare(publication));

    const index = publications.findIndex(function (item) { return item.slug === publication.slug; });
    const nav = element("nav", null, "article-nav");
    nav.setAttribute("aria-label", "Navigation entre les publications");
    nav.append(
      articleLink("Publication précédente", publications[index + 1]),
      articleLink("Publication suivante", publications[index - 1])
    );
    parts.push(nav);

    const related = publications
      .filter(function (item) { return item.slug !== publication.slug; })
      .sort(function (a, b) {
        return Number(b.category === publication.category) - Number(a.category === publication.category)
          || b.date.localeCompare(a.date);
      })
      .slice(0, 3);
    if (related.length) {
      const section = element("section", null, "related");
      section.appendChild(element("h2", "À lire également"));
      const grid = element("div", null, "related-grid");
      related.forEach(function (item) {
        const card = element("a", null, "related-card");
        card.href = articleHref(item);
        card.append(element("span", item.category + " · " + formatDate(item.date)), element("h3", item.title));
        grid.appendChild(card);
      });
      section.appendChild(grid);
      parts.push(section);
    }

    const back = element("a", "Retour aux actualités", "article-back button-bar");
    back.href = "actualites.html";
    addIcon(back, "arrow-right", "icon button-arrow");
    parts.push(back);
    articleView.replaceChildren.apply(articleView, parts);
    journal.hidden = true;
    articleView.hidden = false;
    document.body.classList.add("article-open");
  }

  function showLoadError(error) {
    console.error("Impossible de charger les publications AUPROHADA.", error);
    const message = element("p", "Les publications ne peuvent pas être chargées. Réessayez plus tard ou consultez les sources OHADA.com.", "load-error");
    message.setAttribute("role", "alert");
    document.querySelector("main.wrap").prepend(message);
  }

  function init() {
    const data = window.AUPROHADA_PUBLICATIONS;
    if (!Array.isArray(data)) {
      showLoadError(new Error("La source de publications n’est pas disponible."));
      return;
    }
    publications = data.filter(function (item) { return item.status === "published"; })
      .slice()
      .sort(function (a, b) { return b.date.localeCompare(a.date); });

    const requestedSlug = new URLSearchParams(window.location.search).get("article");
    if (requestedSlug) {
      renderArticle(publications.find(function (item) { return item.slug === requestedSlug; }));
      return;
    }

    renderFeatured();
    renderCarousel();
    renderFilters();
    renderList();

    searchToggle.addEventListener("click", function () {
      const open = searchForm.classList.toggle("open");
      searchToggle.setAttribute("aria-expanded", String(open));
      searchToggle.setAttribute("aria-label", open ? "Fermer la recherche" : "Ouvrir la recherche");
      if (open) searchInput.focus();
    });
    searchForm.addEventListener("submit", function (event) {
      event.preventDefault();
      renderList();
    });
    searchInput.addEventListener("input", renderList);
    searchInput.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        searchInput.value = "";
        renderList();
        searchForm.classList.remove("open");
        searchToggle.setAttribute("aria-expanded", "false");
        searchToggle.focus();
      }
    });
    loadMore.addEventListener("click", function () {
      visibleCount += pageSize;
      renderList();
    });
  }

  try {
    init();
  } catch (error) {
    showLoadError(error);
  }
}());
