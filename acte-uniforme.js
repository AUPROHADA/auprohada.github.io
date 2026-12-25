(function () {
  "use strict";

  const acts = window.AUPROHADA_ACTES || [];
  const slug = new URLSearchParams(window.location.search).get("matiere");
  const act = acts.find(function (item) { return item.slug === slug; });
  const main = document.getElementById("act-detail");

  function addText(parent, tag, value) {
    const node = document.createElement(tag);
    node.textContent = value;
    parent.appendChild(node);
    return node;
  }

  if (!act) {
    document.title = "Fiche introuvable | Actes uniformes | AUPROHADA";
    main.replaceChildren();
    addText(main, "h1", "Fiche introuvable");
    addText(main, "p", "Cette matière n’est pas disponible. Consultez la liste des Actes uniformes.");
    const link = document.createElement("a");
    link.href = "index.html#ohada#matieres-ohada";
    link.className = "act-detail-back button-bar";
    link.textContent = "Retour aux matières des Actes uniformes";
    main.appendChild(link);
    return;
  }

  document.title = act.title + " | " + act.abbr + " | Actes uniformes | AUPROHADA";
  document.querySelector('meta[name="description"]').content = act.intro;
  document.querySelector('link[rel="canonical"]').href = "https://auprohada.github.io/acte-uniforme.html?matiere=" + encodeURIComponent(act.slug);
  document.getElementById("act-breadcrumb-title").textContent = act.title;
  document.getElementById("act-abbr").textContent = act.abbr;
  document.getElementById("act-title").textContent = act.title;
  document.getElementById("act-date").textContent = act.date;
  document.getElementById("act-intro").textContent = act.intro;

  const sections = document.getElementById("act-sections");
  act.sections.forEach(function (section) {
    const article = document.createElement("section");
    article.className = "act-detail-section";
    addText(article, "h2", section.title);
    addText(article, "p", section.text);
    sections.appendChild(article);
  });

  const themes = document.getElementById("act-themes");
  act.themes.forEach(function (theme) {
    addText(themes, "li", theme);
  });

  const official = document.getElementById("act-official");
  official.href = act.officialPage;

  const download = document.getElementById("act-download");
  const note = document.getElementById("act-note");
  if (act.downloadUrl) {
    download.href = act.downloadUrl;
    if (act.downloadLocal) {
      download.removeAttribute("target");
      download.setAttribute("download", "AUPROHADA-" + act.abbr + "-2023.pdf");
      note.textContent = "Le PDF officiel est hébergé sur le site de l’AUPROHADA et se télécharge directement sans quitter cette fiche.";
    } else {
      download.target = "_blank";
      note.textContent = "Le PDF est fourni par la ressource officielle liée. Il s’ouvre dans un nouvel onglet afin de garder cette fiche accessible.";
    }
  } else {
    download.hidden = true;
    note.textContent = "Aucun lien PDF direct vérifié n’est actuellement disponible pour ce texte. Consultez sa présentation et les ressources documentaires sur le site officiel de l’OHADA.";
  }
}());
