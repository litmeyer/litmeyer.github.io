/* Die Ankerleiste auf schmalen Bildschirmen beim Runterscrollen
   wegfahren und beim Hochscrollen wieder einblenden.

   Das ist das einzige Javascript der Seite. Es laedt nichts nach, misst
   nichts und sendet nichts - es schaut nur, in welche Richtung gescrollt
   wird. Ohne Javascript passiert gar nichts, dann bleibt die Leiste
   stehen. Das Wegfahren selbst steht in stil.css unter ".anker.weg"
   und gilt nur bis 620 Pixel Breite.

   Warum eigene Datei und nicht in der Seite: Die Seite erlaubt per
   Content-Security-Policy nur Skripte aus dem eigenen Ordner. Stuende
   das hier in index.html, muesste dort ein Pruefwert (Hash) des
   Skripttextes stehen - und jede noch so kleine Aenderung hier wuerde
   das Skript stillschweigend abschalten. So laesst es sich gefahrlos
   bearbeiten. */
(function () {
  var leiste = document.querySelector(".anker");
  if (!leiste) return;

  var vorher = window.scrollY;
  var sichtbar = true;
  var geplant = false;
  var springt = false;
  var ruhe;

  function zeigen(ja) {
    if (ja === sichtbar) return;
    leiste.classList.toggle("weg", !ja);
    sichtbar = ja;
  }

  // Nach einem Sprung scrollt die Seite von selbst - und zwar nach unten,
  // was die Leiste sonst sofort wieder wegschieben wuerde, obwohl der
  // Sprung sie gerade geholt hat. Sie wird deshalb festgehalten, bis die
  // Bewegung steht. Eine feste Haltezeit reicht nicht: ein Sprung ans
  // Seitenende dauert laenger als einer zum naechsten Abschnitt.
  function losmachen() {
    springt = false;
    vorher = window.scrollY;
  }

  function festhalten() {
    springt = true;
    zeigen(true);
    vorher = window.scrollY;
    clearTimeout(ruhe);
    ruhe = setTimeout(losmachen, 250);
  }

  function pruefen() {
    geplant = false;
    var jetzt = window.scrollY;

    // Solange ein Sprung laeuft oder der Tastaturfokus in der Leiste steht,
    // bleibt sie stehen.
    if (springt || leiste.contains(document.activeElement)) {
      zeigen(true);
      vorher = jetzt;
      if (springt) { clearTimeout(ruhe); ruhe = setTimeout(losmachen, 250); }
      return;
    }

    // Fuenf Pixel Spielraum, sonst zuckt die Leiste beim Ausrollen des
    // Scrollens hin und her. Weg darf sie erst, wenn sie ohnehin schon
    // aus dem Bild gescrollt waere.
    if (jetzt > vorher + 5 && jetzt > leiste.offsetHeight) zeigen(false);
    else if (jetzt < vorher - 5 || jetzt <= 0) zeigen(true);
    vorher = jetzt;
  }

  addEventListener("scroll", function () {
    if (geplant) return;
    geplant = true;
    requestAnimationFrame(pruefen);
  }, { passive: true });

  // Nach einem Sprung und beim Hineintabben muss die Leiste sichtbar sein,
  // sonst zielt man ins Leere.
  addEventListener("hashchange", festhalten);
  leiste.addEventListener("focusin", festhalten);
})();
