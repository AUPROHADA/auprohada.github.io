(function () {
  "use strict";

  const form = document.getElementById("newsletter-form");
  if (!form) return;

  const emailInput = document.getElementById("newsletter-email");
  const status = document.getElementById("newsletter-status");
  const SUPABASE_URL = "https://uwkqhkeehmdywskbwvro.supabase.co";
  const SUPABASE_KEY = "sb_publishable_VVETk6IPKklaxreMYb5uXg_0FIhkAk8";

  form.addEventListener("submit", async function (event) {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const email = emailInput.value.trim().toLowerCase();
    status.textContent = "Enregistrement de votre inscription...";
    try {
      const response = await fetch(SUPABASE_URL + "/rest/v1/newsletter", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "apikey": SUPABASE_KEY,
          "Authorization": "Bearer " + SUPABASE_KEY,
          "Prefer": "return=minimal"
        },
        body: JSON.stringify({ email: email })
      });
      if (!response.ok) throw new Error("Supabase HTTP " + response.status);
      status.textContent = "Votre inscription à la newsletter de l'AUPROHADA a bien été enregistrée.";
      form.reset();
    } catch (error) {
      console.error("Erreur newsletter :", error);
      status.textContent = "Impossible d'enregistrer votre inscription. Veuillez réessayer.";
    }
  });
}());
