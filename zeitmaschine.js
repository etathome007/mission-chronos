// Energie der Zeitmaschine
let energie = 121;

function starten() {
  const anzeige = document.getElementById("anzeige");
  if (energie === 121) {
    anzeige.textContent = "Zeitreise erfolgreich! Vierte Ziffer: " + ((energie + 4) % 10);
  } else {
    anzeige.textContent = "FEHLER: Energie " + energie + " ist falsch. Die Zeitmaschine stottert ...";
  }
}
