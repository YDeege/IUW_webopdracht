// Vul de kaartjes met het advies en stel de keuzemenu's in.
function toonOutfit(bovenkleding, broek, schoenen) {
  document.getElementById("bovenkleding").textContent = bovenkleding;
  toonBovenkledingFoto(bovenkleding);

  document.getElementById("broek").textContent = broek;
  toonKledingFoto("broek-foto", broek);

  document.getElementById("schoenen").textContent = schoenen;
  toonKledingFoto("schoenen-foto", schoenen);

  const bovenkledingKeuze = document.getElementById("bovenkleding-keuze");
  bovenkledingKeuze.options[0].textContent = `Weeradvies: ${bovenkleding}`;
  bovenkledingKeuze.options[0].value = bovenkleding;
  bovenkledingKeuze.selectedIndex = 0;
  bovenkledingKeuze.disabled = false;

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

// Werk naam en foto bij wanneer iemand zelf kleding kiest.
function pasBovenkledingAan() {
  const keuze = document.getElementById("bovenkleding-keuze");
  document.getElementById("bovenkleding").textContent = keuze.value;
  toonBovenkledingFoto(keuze.value);
}

function pasBroekAan() {
  const keuze = document.getElementById("broek-keuze");
  document.getElementById("broek").textContent = keuze.value;
  toonKledingFoto("broek-foto", keuze.value);
}

function pasSchoenenAan() {
  const keuze = document.getElementById("schoenen-keuze");
  document.getElementById("schoenen").textContent = keuze.value;
  toonKledingFoto("schoenen-foto", keuze.value);
}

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

  foto.onload = () => {
    foto.hidden = false;
  };

  foto.onerror = () => {
    foto.hidden = true;
  };

  foto.src = `../fotos/${bestandsnaam}`;

  if (foto.complete && foto.naturalWidth > 0) {
    foto.hidden = false;
  }
}