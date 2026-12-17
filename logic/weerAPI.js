
function initialiseerWeer() {
  const formulier = document.getElementById("locatie-formulier");
  const plaatsveld = document.getElementById("plaats");
  const weerResultaat = document.getElementById("weer-resultaat");
  const zoekknop = formulier.querySelector("button");
  const weerknoppen = document.querySelectorAll(".weerkeuze button");

  function markeerWeerknop(gekozenKnop = null) {
    weerknoppen.forEach((knop) => {
      knop.setAttribute(
        "aria-pressed",
        knop === gekozenKnop ? "true" : "false"
      );
    });
  }

  weerknoppen.forEach((knop) => {
    knop.addEventListener("click", () => {
      markeerWeerknop(knop);
    });
  });

  formulier.addEventListener("submit", async (event) => {
    event.preventDefault();

    const plaatsnaam = plaatsveld.value.trim();

    if (!plaatsnaam) {
      weerResultaat.textContent = "Vul een plaatsnaam in.";
      return;
    }

    zoekknop.disabled = true;
    weerResultaat.textContent = "Weer ophalen…";

    try {
      const weer = await haalWeerOp(plaatsnaam);

      if (!weer) {
        weerResultaat.textContent =
          "Plaats niet gevonden. Controleer de spelling.";
        return;
      }

      const { plaats, temperatuur, regen } = weer;
      const graden = temperatuur.toLocaleString("nl-NL");

      weerResultaat.textContent =
        `${plaats.name} (${plaats.country_code}) · ${graden} °C`;

      if (regen > 0) {
        weerResultaat.append(
          document.createElement("br"),
          "Neem een regenjas mee."
        );
      }

      // De outfit wordt gekozen op basis van de temperatuur.
      markeerWeerknop();

      if (temperatuur >= 22) {
        toonOutfit("T-shirt", "Korte broek", "Slippers");
      } else if (temperatuur >= 13) {
        toonOutfit("Longsleeve", "Pantalon", "Sneakers");
      } else {
        toonOutfit("Hoodie", "Jeans", "Warme schoenen");
      }
    } catch {
      weerResultaat.textContent =
        "Het weer kon niet worden opgehaald. Probeer het opnieuw.";
    } finally {
      zoekknop.disabled = false;
    }
  });
}