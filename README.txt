VOGELSTIMMEN — Elfenweg Obervintl
==================================

Statische Webseite für die Unterseite /vogelstimmen/ auf ssp-vintl.it.
Dreisprachig DE/IT/EN, mobile-first, ohne externe Abhängigkeiten
(keine Frameworks, kein Internet zur Laufzeit nötig).


WAS LIEGT IN DIESEM ORDNER?
---------------------------
  index.html       Die komplette Seite (CSS und JavaScript sind innen drin)
  species.js       Alle Texte und die Vogelarten-Liste (die Datendatei)
  audio/           Vogelstimmen-Aufnahmen (MP3)
  img/             Vogelbilder (JPG/PNG)
  README.txt       Diese Datei


HOCHLADEN — so einfach wie möglich
----------------------------------
Den GANZEN Ordnerinhalt (index.html, species.js, audio/, img/)
unter /vogelstimmen/ auf den Webspace legen. Fertig.

Es ist KEINE Installation, KEINE Datenbank und KEIN Programm nötig.
Es sind einfach Dateien, die hochgeladen werden.

Die fertige Adresse ist dann:
  https://www.ssp-vintl.it/vogelstimmen/

Der QR-Code auf der Tafel zeigt bereits auf diese Adresse.


VORSCHAU OHNE UPLOAD
--------------------
Zum schnellen Anschauen reicht ein Doppelklick auf index.html — die
Seite öffnet sich im Browser, auch ganz ohne Internet und ohne Server.

(So lässt sich die Seite z.B. von einem USB-Stick zeigen.)


WENN AUDIO ODER BILDER FEHLEN
-----------------------------
Die Seite funktioniert auch, wenn einzelne Dateien noch nicht da sind:
  - Fehlt eine MP3, zeigt der Player beim Antippen "Aufnahme folgt".
  - Fehlt ein Bild, zeigt der Kreis den ersten Buchstaben des
    wissenschaftlichen Namens.
Sobald die fehlenden Dateien hochgeladen sind, erscheinen sie automatisch.


TEXTE ÄNDERN
------------
Alle sichtbaren Texte (Titel, Gedicht, Einführung, Projektabschnitt,
Vogelnamen und -beschreibungen) stehen in species.js.

Datei mit einem Texteditor öffnen (z.B. Notepad++, VS Code, sogar der
Windows-Editor), Text ändern, speichern, hochladen.

Bitte die Anführungszeichen " und die Kommas nicht entfernen — sonst
lädt die Seite nicht mehr. Es wird nur der Text ZWISCHEN den
Anführungszeichen geändert.


NEUE VOGELART HINZUFÜGEN
------------------------
1. MP3-Datei in den Ordner audio/ legen, z.B. "audio/buchfink.mp3"
2. Bilddatei in den Ordner img/ legen (optional), z.B. "img/buchfink.jpg"
3. species.js öffnen (Texteditor genügt) und im Bereich "species"
   einen neuen Block nach dem gleichen Muster ergänzen:

   {
     "id": "buchfink",
     "scientific": "Fringilla coelebs",
     "names": {
       "de": "Buchfink",
       "it": "Fringuello",
       "en": "Common chaffinch"
     },
     "descriptions": {
       "de": "Kurzer Text auf Deutsch.",
       "it": "Testo breve in italiano.",
       "en": "Short English text."
     },
     "audio": "audio/buchfink.mp3",
     "image": "img/buchfink.jpg"
   }

Auf Kommas zwischen den Blöcken achten — der letzte Block hat KEIN
Komma am Ende, alle anderen schon.

Speichern, hochladen, fertig. Kein HTML anfassen nötig.


AUDIO-FORMAT (für neue Aufnahmen)
---------------------------------
  Format:    MP3
  Kanäle:    mono (reicht für Vogelstimmen)
  Bitrate:   128 kbps
  Dauer:     ca. 10–15 Sekunden
  Größe:     unter 500 KB pro Datei (schont mobiles Datenvolumen)

Dateinamen klein und ohne Umlaute oder Leerzeichen, z.B.:
  audio/eichelhaeher.mp3   (richtig)
  audio/Eichelhäher.mp3    (falsch — Umlaut)
  audio/Eichelhaeher.mp3   (falsch — Großbuchstabe)


KONTAKT BEI PROBLEMEN
---------------------
Bioakustik und Webseite: Robin Sandfort, capreolus.at
