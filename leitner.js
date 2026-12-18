const INTERVALLE = [0, 1, 3, 7];
const MAX_BOX = INTERVALLE.length;

function zweiStellig(zahl) {
  return String(zahl).padStart(2, "0");
}

function heuteText(jetzt = new Date()) {
  return (
    jetzt.getFullYear() +
    "-" +
    zweiStellig(jetzt.getMonth() + 1) +
    "-" +
    zweiStellig(jetzt.getDate())
  );
}

function datumPlusTage(datum, tage) {
  const tag = new Date(datum + "T00:00:00Z");
  tag.setUTCDate(tag.getUTCDate() + tage);
  return tag.toISOString().slice(0, 10);
}

function neueId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

function neueKarte(daten, heute) {
  const de = String(daten.de ?? "").trim();
  const en = String(daten.en ?? "").trim();
  const ar = String(daten.ar ?? "").trim();
  const beispiel = String(daten.beispiel ?? "").trim();
  if (!de || (!en && !ar)) {
    return null;
  }
  return { id: neueId(), de, en, ar, beispiel, box: 1, faellig: heute };
}

function karteBereinigen(roh, heute) {
  if (!roh || typeof roh !== "object") {
    return null;
  }
  const karte = neueKarte(roh, heute);
  if (!karte) {
    return null;
  }
  if (typeof roh.id === "string" && roh.id) {
    karte.id = roh.id;
  }
  const box = Number(roh.box);
  if (Number.isInteger(box) && box >= 1 && box <= MAX_BOX) {
    karte.box = box;
  }
  if (typeof roh.faellig === "string" && /^\d{4}-\d{2}-\d{2}$/.test(roh.faellig)) {
    karte.faellig = roh.faellig;
  }
  return karte;
}

function bewerten(karte, gewusst, heute) {
  const box = gewusst ? Math.min(karte.box + 1, MAX_BOX) : 1;
  return { ...karte, box, faellig: datumPlusTage(heute, INTERVALLE[box - 1]) };
}

function faelligeKarten(karten, heute) {
  return karten.filter((karte) => karte.faellig <= heute);
}

function mischen(liste, zufall = Math.random) {
  const kopie = [...liste];
  for (let i = kopie.length - 1; i > 0; i--) {
    const j = Math.floor(zufall() * (i + 1));
    [kopie[i], kopie[j]] = [kopie[j], kopie[i]];
  }
  return kopie;
}

function statistik(karten, heute) {
  const proBox = INTERVALLE.map((_, index) =>
    karten.filter((karte) => karte.box === index + 1).length
  );
  return {
    gesamt: karten.length,
    proBox,
    faellig: faelligeKarten(karten, heute).length,
    gelernt: proBox[MAX_BOX - 1],
  };
}

if (typeof module !== "undefined") {
  module.exports = {
    INTERVALLE,
    MAX_BOX,
    heuteText,
    datumPlusTage,
    neueKarte,
    karteBereinigen,
    bewerten,
    faelligeKarten,
    mischen,
    statistik,
  };
}
