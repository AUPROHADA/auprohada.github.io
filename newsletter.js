(function () {
  "use strict";

  const form = document.getElementById("newsletter-form");
  if (!form) return;

  const emailInput = document.getElementById("newsletter-email");
  const status = document.getElementById("newsletter-status");

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const subject = "Inscription à la newsletter de l’AUPROHADA";
    const body = "Je souhaite m’inscrire à la newsletter de l’AUPROHADA.\r\nAdresse e-mail : " + emailInput.value.trim();
    status.textContent = "Votre messagerie va s’ouvrir. Envoyez le courriel pour transmettre votre demande d’inscription.";
    window.location.href = "mailto:auprohada4@gmail.com?subject="
      + encodeURIComponent(subject)
      + "&body="
      + encodeURIComponent(body);
  });
}());
