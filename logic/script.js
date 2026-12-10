// TODO: Dit uitsplitsen in de andere .js bestanden

// Vul de drie kaartjes met het advies en zet de keuzemenu’s klaar.
function toonOutfit(bovenkleding, broek, schoenen) {
    document.getElementById("bovenkleding").textContent = bovenkleding;
    toonBovenkledingFoto(bovenkleding);
    document.getElementById("broek").textContent = broek;
    toonKledingFoto("broek-foto", broek);
    document.getElementById("schoenen").textContent = schoenen;
    toonKledingFoto("schoenen-foto", schoenen);

    const keuze = document.getElementById("bovenkleding-keuze");
    keuze.options[0].textContent = `Weeradvies: ${bovenkleding}`;
    keuze.options[0].value = bovenkleding;
    keuze.selectedIndex = 0;
    keuze.disabled = false;
    const broekKeuze = document.getElementById("broek-keuze");
    broekKeuze.options[0].textContent = `Weeradvies: ${broek}`;
    broekKeuze.options[0].value = broek;
    broekKeuze.selectedIndex = 0;
    broekKeuze.disabled = false;
    const schoenenKeuze = document.getElementById("schoenen-keuze");
    schoenenKeuze.options[0].textContent = `Weeradvies: ${schoenen}`;
    schoenenKeuze.options[0].value = schoenen;
    schoenenKeuze.selectedIndex = 0;
    schoenenKeuze.disabled = false;
}

// Werk de naam en foto bij wanneer de bezoeker zelf een kledingstuk kiest.
function pasBovenkledingAan() {
    const keuze = document.getElementById("bovenkleding-keuze");
    document.getElementById("bovenkleding").textContent = keuze.value;
    toonBovenkledingFoto(keuze.value)
}
function pasBroekAan() {
  const broekKeuze = document.getElementById("broek-keuze");
  document.getElementById("broek").textContent = broekKeuze.value;
  toonKledingFoto("broek-foto", broekKeuze.value);
}
function pasSchoenenAan() {
    const schoenenKeuze = document.getElementById("schoenen-keuze");
    document.getElementById("schoenen").textContent = schoenenKeuze.value;
    toonKledingFoto("schoenen-foto", schoenenKeuze.value);
}

// Zoek de foto bij het gekozen kledingstuk en toon die zodra hij is geladen.
function toonBovenkledingFoto(kledingstuk) {
    toonKledingFoto("bovenkleding-foto", kledingstuk);
}

function toonKledingFoto(fotoId, kledingstuk) {
  const fotos = {
    "T-shirt": "T-shirt.jpg",
    "Longsleeve": "Longsleeve.jpg",
    "Hoodie": "Hoodie.jpg",
    "Korte broek": "Kortebroek.jpg",
    "Pantalon": "Pantalon.jpg",
    "Jeans": "Jeans.jpg",
    "Slippers": "Slippers.jpg",
    "Sneakers": "Sneakers.jpg",
    "Warme schoenen": "Winterschoenen.jpg",
    };

    const foto = document.getElementById(fotoId);
    const bestandsnaam = fotos[kledingstuk];

    foto.hidden = true;
    if (!bestandsnaam) {
        foto.removeAttribute("src");
        return;
    }

    foto.onload = () => { foto.hidden = false; };
    foto.onerror = () => { foto.hidden = true; };
    foto.src = `../fotos/${bestandsnaam}`;

    if (foto.complete && foto.naturalWidth > 0) {
        foto.hidden = false;
    }
}

const formulier = document.getElementById("locatie-formulier");
const plaatsveld = document.getElementById("plaats");
const weerResultaat = document.getElementById("weer-resultaat");
const zoekknop = formulier.querySelector("button");

// Markeer de weerknop die de bezoeker zelf heeft gekozen.
const weerknoppen = document.querySelectorAll(".weerkeuze button");

function markeerWeerknop(gekozenKnop) {
  weerknoppen.forEach(function (knop) {
    knop.setAttribute("aria-pressed", knop === gekozenKnop ? "true" : "false");
  });
}

markeerWeerknop();

weerknoppen.forEach(function (knop) {
  knop.addEventListener("click", function () {
    markeerWeerknop(knop);
  });
});
    // Haal het weer op wanneer de bezoeker een plaats invult en het formulier verstuurt.
    formulier.addEventListener("submit", async function (event) {
      event.preventDefault();

      const plaatsnaam = plaatsveld.value.trim();
      if (!plaatsnaam) {
        weerResultaat.textContent = "Vul een plaatsnaam in.";
        return;
      }

      zoekknop.disabled = true;
      weerResultaat.textContent = "Weer ophalen…";

      try {
        // Zoek de coördinaten van de ingevulde plaats.
        const zoekUrl = new URL("https://geocoding-api.open-meteo.com/v1/search");
        zoekUrl.searchParams.set("name", plaatsnaam);
        zoekUrl.searchParams.set("count", "1");
        zoekUrl.searchParams.set("language", "nl");

        const zoekAntwoord = await fetch(zoekUrl);
        if (!zoekAntwoord.ok) throw new Error();

        const zoekData = await zoekAntwoord.json();
        const plaats = zoekData.results?.[0];

        if (!plaats) {
          weerResultaat.textContent = "Plaats niet gevonden. Controleer de spelling.";
          return;
        }

        // Haal de actuele temperatuur en regen op voor die coördinaten.
        const weerUrl = new URL("https://api.open-meteo.com/v1/forecast");
        weerUrl.searchParams.set("latitude", plaats.latitude);
        weerUrl.searchParams.set("longitude", plaats.longitude);
        weerUrl.searchParams.set("current", "temperature_2m,rain,showers");

        const weerAntwoord = await fetch(weerUrl);
        if (!weerAntwoord.ok) throw new Error();

        const weerData = await weerAntwoord.json();
        const temperatuur = weerData.current?.temperature_2m;
        if (!Number.isFinite(temperatuur)) throw new Error();

        const graden = temperatuur.toLocaleString("nl-NL");
        weerResultaat.textContent =
          `${plaats.name} (${plaats.country_code}) · ${graden} °C`;
        const regen = (weerData.current.rain ?? 0) + (weerData.current.showers ?? 0);

        if (regen > 0) {
          weerResultaat.append(document.createElement("br"), "Neem een regenjas mee.");
        }

        // Kies de warme, milde of koude outfit op basis van de temperatuur.
        markeerWeerknop();
        if (temperatuur >= 22) {
          toonOutfit("T-shirt", "Korte broek", "Slippers");
        } else if (temperatuur >= 13) {
          toonOutfit("Longsleeve", "Pantalon", "Sneakers");
        } else {
          toonOutfit("Hoodie", "Jeans", "Warme schoenen");
        }
      } catch {
        weerResultaat.textContent = "Het weer kon niet worden opgehaald. Probeer het opnieuw.";
      } finally {
        zoekknop.disabled = false;
      }
});