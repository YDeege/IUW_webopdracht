// Zoek een plaats en haal de huidige temperatuur en neerslag op.
// Geeft null terug als de plaats niet gevonden is.
async function haalWeerOp(plaatsnaam) {
  const zoekUrl = new URL("https://geocoding-api.open-meteo.com/v1/search");
  zoekUrl.searchParams.set("name", plaatsnaam);
  zoekUrl.searchParams.set("count", "1");
  zoekUrl.searchParams.set("language", "nl");

  const zoekAntwoord = await fetch(zoekUrl);

  if (!zoekAntwoord.ok) {
    throw new Error("De plaats kon niet worden opgezocht.");
  }

  const zoekData = await zoekAntwoord.json();
  const plaats = zoekData.results?.[0];

  if (!plaats) {
    return null;
  }

  const weerUrl = new URL("https://api.open-meteo.com/v1/forecast");
  weerUrl.searchParams.set("latitude", plaats.latitude);
  weerUrl.searchParams.set("longitude", plaats.longitude);
  weerUrl.searchParams.set("current", "temperature_2m,rain,showers");

  const weerAntwoord = await fetch(weerUrl);

  if (!weerAntwoord.ok) {
    throw new Error("Het weer kon niet worden opgehaald.");
  }

  const weerData = await weerAntwoord.json();
  const temperatuur = weerData.current?.temperature_2m;

  if (!Number.isFinite(temperatuur)) {
    throw new Error("Er is geen geldige temperatuur ontvangen.");
  }

  const regen =
    (weerData.current.rain ?? 0) +
    (weerData.current.showers ?? 0);

  return { plaats, temperatuur, regen };
}