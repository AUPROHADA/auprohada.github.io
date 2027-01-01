
(function () {
  "use strict";

  const SUPABASE_URL = "https://uwkqhkeehmdywskbwvro.supabase.co";
  const SUPABASE_KEY = "sb_publishable_VVETk6IPKklaxreMYb5uXg_0FIhkAk8";

  const form = document.getElementById("newsletter-form");
  if (!form) return;

  const emailInput = document.getElementById("newsletter-email");
  const status = document.getElementById("newsletter-status");
  const button = form.querySelector('button[type="submit"]');
  const isEnglish = function () {
    return document.documentElement.lang === "en";
  };

  form.addEventListener("submit", async function (event) {
    event.preventDefault();

    if (!form.reportValidity()) return;

    const email = emailInput.value.trim().toLowerCase();

    status.textContent = isEnglish() ? "Submitting your subscription..." : "Enregistrement de votre inscription...";
    if (button) button.disabled = true;

    try {
      const response = await fetch(
        SUPABASE_URL + "/rest/v1/newsletter",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "apikey": SUPABASE_KEY,
            "Authorization": "Bearer " + SUPABASE_KEY,
            "Prefer": "return=minimal"
          },
          body: JSON.stringify({ email: email })
        }
      );

      if (response.status === 409) {
        status.textContent = isEnglish()
          ? "This email address is already subscribed to our newsletter."
          : "Cette adresse e-mail est déjà inscrite à notre newsletter.";
        return;
      }

      if (!response.ok) {
        throw new Error("Erreur lors de l'enregistrement.");
      }

      status.textContent = isEnglish()
        ? "Your AUPROHADA newsletter subscription has been recorded."
        : "Votre inscription à la newsletter de l'AUPROHADA a bien été enregistrée.";
      form.reset();

    } catch (error) {
      console.error("Erreur newsletter :", error);
      status.textContent = isEnglish()
        ? "Unable to save your subscription. Please try again."
        : "Impossible d'enregistrer votre inscription. Veuillez réessayer.";
    } finally {
      if (button) button.disabled = false;
    }
  });
}());
