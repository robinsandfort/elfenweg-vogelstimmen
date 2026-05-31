/* Daten fuer die Vogelstimmen-Seite.
 * Diese Datei wird von index.html ueber ein <script>-Tag geladen.
 * Vorteil: die Seite funktioniert auch beim Doppelklick (ohne Webserver).
 *
 * Zum Bearbeiten: einfach die Texte unten aendern. Wichtig sind
 * die Anfuehrungszeichen " und die Kommas. Der letzte Eintrag in
 * einer Liste hat KEIN Komma am Ende.
 */
window.ELFENWEG_DATA = {
  "site": {
    "title": {
      "de": "Die Stimmen des Waldes",
      "it": "Le voci del bosco",
      "en": "Voices of the woods"
    },
    "subtitle": {
      "de": "Elfenweg Obervintl",
      "it": "Sentiero degli elfi · Vandoies di Sopra",
      "en": "Elfenweg · Obervintl"
    }
  },
  "poem": {
    "de": "Wenn du ganz still bist, kannst du hören, wie der Wald atmet. Jede Stimme gehört einem Wesen, das hier lebt. Und jede erzählt vom Leben zwischen den Bäumen.",
    "it": "Se resti in assoluto silenzio, puoi sentire il respiro del bosco. Ogni voce appartiene a una creatura che ci abita. E racconta una storia di vita tra gli alberi.",
    "en": "If you keep completely still, you can hear the woods breathing. Each sound is made by a creature that lives here, and tells a story about life among the trees."
  },
  "intro": {
    "de": "Hier wohnen viele kleine Sänger. Manche klopfen an die Bäume, manche pfeifen, rufen oder singen — so bleibt der Wald lebendig. Welche Vögel zwischen den Stämmen des Elfenwegs leben, finden wir gemeinsam mit Bioakustik-Monitoring heraus. Drücke auf einen Play-Knopf und höre die Stimmen, die hier zu Hause sind.",
    "it": "Qui vivono molti piccoli musicisti. Alcuni tambureggiano sugli alberi, altri fischiano, chiamano o cantano — così il bosco resta vivo. Quali uccelli abitano davvero tra i tronchi del Sentiero degli elfi lo scopriamo insieme grazie al monitoraggio bioacustico. Premi un pulsante e ascolta le voci che qui sono di casa.",
    "en": "Many small musicians live here. Some drum on trees, others whistle, call or sing — that is how the forest stays alive. Which birds truly inhabit the Elfenweg trees we find out together with bioacoustic monitoring. Press a play button and listen to the voices that are at home here."
  },
  "species": [
    {
      "id": "buntspecht",
      "scientific": "Dendrocopos major",
      "names": {
        "de": "Buntspecht",
        "it": "Picchio rosso maggiore",
        "en": "Great spotted woodpecker"
      },
      "descriptions": {
        "de": "Trommelnde Schläge gegen Holzstämme — sein Revierruf hallt durch den ganzen Wald.",
        "it": "Tamburellio sui tronchi — il suo richiamo territoriale risuona in tutto il bosco.",
        "en": "Drumming against tree trunks — its territorial call echoes through the woods."
      },
      "audio": "audio/buntspecht.mp3",
      "image": "img/buntspecht.svg"
    },
    {
      "id": "kleiber",
      "scientific": "Sitta europaea",
      "names": {
        "de": "Kleiber",
        "it": "Picchio muratore",
        "en": "Eurasian nuthatch"
      },
      "descriptions": {
        "de": "Klarer, lauter Pfiff den Stamm hinab — als einziger Vogel klettert er kopfüber.",
        "it": "Fischio chiaro e potente lungo il tronco — l'unico uccello che scende a testa in giù.",
        "en": "Sharp, loud whistle down the trunk — the only bird that climbs head-first downwards."
      },
      "audio": "audio/kleiber.mp3",
      "image": "img/kleiber.svg"
    },
    {
      "id": "blaumeise",
      "scientific": "Cyanistes caeruleus",
      "names": {
        "de": "Blaumeise",
        "it": "Cinciarella",
        "en": "Blue tit"
      },
      "descriptions": {
        "de": "Klingelnde Rufe — verrät sich gern in der Nähe von Nistkästen.",
        "it": "Richiami tintinnanti — si tradisce vicino alle cassette-nido.",
        "en": "Ringing calls — often gives itself away near nest boxes."
      },
      "audio": "audio/blaumeise.mp3",
      "image": "img/blaumeise.svg"
    },
    {
      "id": "schwarzspecht",
      "scientific": "Dryocopus martius",
      "names": {
        "de": "Schwarzspecht",
        "it": "Picchio nero",
        "en": "Black woodpecker"
      },
      "descriptions": {
        "de": "Lautes, klagendes „Klüh-klüh“ und kräftige Trommelwirbel — Europas größter Specht.",
        "it": "Forte richiamo lamentoso „kliuh-kliuh“ e tamburellio potente — il più grande picchio d'Europa.",
        "en": "Loud, plaintive „klee-yer“ and powerful drumming — Europe's largest woodpecker."
      },
      "audio": "audio/schwarzspecht.mp3",
      "image": "img/schwarzspecht.svg"
    },
    {
      "id": "tannenmeise",
      "scientific": "Periparus ater",
      "names": {
        "de": "Tannenmeise",
        "it": "Cincia mora",
        "en": "Coal tit"
      },
      "descriptions": {
        "de": "Höchster Ton im Nadelwald — die häufigste Stimme zwischen den Fichten am Elfenweg.",
        "it": "Tono altissimo nel bosco di conifere — la voce più frequente tra gli abeti del Sentiero degli elfi.",
        "en": "The highest note in the conifer forest — the most frequent voice among the spruces of the Elfenweg."
      },
      "audio": "audio/tannenmeise.mp3",
      "image": "img/tannenmeise.svg"
    },
    {
      "id": "rotkehlchen",
      "scientific": "Erithacus rubecula",
      "names": {
        "de": "Rotkehlchen",
        "it": "Pettirosso",
        "en": "European robin"
      },
      "descriptions": {
        "de": "Heller, perlender Gesang — oft schon vor Sonnenaufgang aus dem Unterholz.",
        "it": "Canto chiaro e perlato — spesso già prima dell'alba, dal sottobosco.",
        "en": "Bright, pearling song — often before sunrise from the undergrowth."
      },
      "audio": "audio/rotkehlchen.mp3",
      "image": "img/rotkehlchen.svg"
    },
    {
      "id": "buchfink",
      "scientific": "Fringilla coelebs",
      "names": {
        "de": "Buchfink",
        "it": "Fringuello",
        "en": "Common chaffinch"
      },
      "descriptions": {
        "de": "Schmetternder Schlussakkord am Ende einer kurzen Strophe — Frühlingsstimme schlechthin.",
        "it": "Accordo finale squillante al termine di una breve strofa — la voce primaverile per eccellenza.",
        "en": "Ringing flourish at the end of a short phrase — the quintessential voice of spring."
      },
      "audio": "audio/buchfink.mp3",
      "image": "img/buchfink.svg"
    },
    {
      "id": "amsel",
      "scientific": "Turdus merula",
      "names": {
        "de": "Amsel",
        "it": "Merlo",
        "en": "Common blackbird"
      },
      "descriptions": {
        "de": "Flötende Strophen aus der Baumkrone — singt von hohen Ansitzen, oft in der Dämmerung.",
        "it": "Strofe flautate dalla cima dell'albero — canta da posatoi elevati, spesso al crepuscolo.",
        "en": "Fluty phrases from the canopy — sings from high perches, often at dusk."
      },
      "audio": "audio/amsel.mp3",
      "image": "img/amsel.svg"
    },
    {
      "id": "moenchsgrasmuecke",
      "scientific": "Sylvia atricapilla",
      "names": {
        "de": "Mönchsgrasmücke",
        "it": "Capinera",
        "en": "Eurasian blackcap"
      },
      "descriptions": {
        "de": "Flüssiger, abwechslungsreicher Gesang — einer der schönsten Solisten des Frühjahrswalds.",
        "it": "Canto fluido e variegato — uno dei solisti più belli del bosco primaverile.",
        "en": "Flowing, varied song — one of the finest soloists of the spring woodland."
      },
      "audio": "audio/moenchsgrasmuecke.mp3",
      "image": "img/moenchsgrasmuecke.svg"
    },
    {
      "id": "zaunkoenig",
      "scientific": "Troglodytes troglodytes",
      "names": {
        "de": "Zaunkönig",
        "it": "Scricciolo",
        "en": "Eurasian wren"
      },
      "descriptions": {
        "de": "Klein wie eine Maus, laut wie der ganze Wald — schmetternder Triller aus dem Wurzelwerk.",
        "it": "Piccolo come un topo, forte come tutto il bosco — trillo squillante dal sottobosco.",
        "en": "Mouse-sized, forest-loud — a ringing trill from the tangled undergrowth."
      },
      "audio": "audio/zaunkoenig.mp3",
      "image": "img/zaunkoenig.svg"
    },
    {
      "id": "kohlmeise",
      "scientific": "Parus major",
      "names": {
        "de": "Kohlmeise",
        "it": "Cinciallegra",
        "en": "Great tit"
      },
      "descriptions": {
        "de": "„Zi-ti-bä, zi-ti-bä“ — wie ein winziger Fahrradklingel-Rhythmus.",
        "it": "„Zi-ti-bä, zi-ti-bä“ — come il ritmo di un campanello da bicicletta in miniatura.",
        "en": "„Tea-cher, tea-cher“ — a tiny bicycle-bell rhythm."
      },
      "audio": "audio/kohlmeise.mp3",
      "image": "img/kohlmeise.svg"
    },
    {
      "id": "wintergoldhaehnchen",
      "scientific": "Regulus regulus",
      "names": {
        "de": "Wintergoldhähnchen",
        "it": "Regolo",
        "en": "Goldcrest"
      },
      "descriptions": {
        "de": "Allerfeinste, hohe Töne aus den Wipfeln — Europas kleinster Singvogel.",
        "it": "Note finissime e altissime dalle cime — il più piccolo passeriforme d'Europa.",
        "en": "The finest, highest notes from the treetops — Europe's smallest songbird."
      },
      "audio": "audio/wintergoldhaehnchen.mp3",
      "image": "img/wintergoldhaehnchen.svg"
    },
    {
      "id": "zilpzalp",
      "scientific": "Phylloscopus collybita",
      "names": {
        "de": "Zilpzalp",
        "it": "Luì piccolo",
        "en": "Common chiffchaff"
      },
      "descriptions": {
        "de": "Sagt seinen Namen: „zilp-zalp, zilp-zalp“ — die Stimme, an der der Frühling sich zu erkennen gibt.",
        "it": "Dice il proprio nome: „cif-ciaf, cif-ciaf“ — la voce con cui la primavera si fa riconoscere.",
        "en": "Says its own name: „chiff-chaff, chiff-chaff“ — the voice by which spring announces itself."
      },
      "audio": "audio/zilpzalp.mp3",
      "image": "img/zilpzalp.svg"
    },
    {
      "id": "kuckuck",
      "scientific": "Cuculus canorus",
      "names": {
        "de": "Kuckuck",
        "it": "Cuculo",
        "en": "Common cuckoo"
      },
      "descriptions": {
        "de": "Gehört zum Frühling wie kein anderer Ruf — meist aus weiter Ferne.",
        "it": "Appartiene alla primavera come nessun altro richiamo — di solito da lontano.",
        "en": "Belongs to spring like no other call — usually heard from afar."
      },
      "audio": "audio/kuckuck.mp3",
      "image": "img/kuckuck.svg"
    },
    {
      "id": "waldkauz",
      "scientific": "Strix aluco",
      "names": {
        "de": "Waldkauz",
        "it": "Allocco",
        "en": "Tawny owl"
      },
      "descriptions": {
        "de": "Scharfes „Kuwitt“ aus der Dunkelheit — der „Komm-mit“-Ruf, mit dem sich Waldkäuze in der Nacht verständigen.",
        "it": "Un acuto „Kuwitt“ nel buio — il richiamo di contatto con cui gli allocchi si chiamano nella notte.",
        "en": "A sharp „Kuwitt“ from the darkness — the contact call by which tawny owls keep in touch through the night."
      },
      "audio": "audio/waldkauz.mp3",
      "image": "img/waldkauz.svg"
    }
  ],
  "project": {
    "de": {
      "title": "Verantwortung Lebensraum",
      "body": "Die Kinder der Grundschule Obervintl haben Nistkästen gebaut, damit Vögel sichere Plätze finden. Mit Bioakustik-Monitoring (AudioMoth-Geräte, die unbeobachtet im Wald lauschen) haben wir im Frühjahr 2026 an sechs Standorten 40 Vogelarten dokumentiert. Ein Zeichen dafür, dass wir hören, was lebt — und bewahren, was bleibt."
    },
    "it": {
      "title": "Responsabilità ecologica",
      "body": "I bambini della scuola elementare di Vandoies di Sopra hanno costruito cassette-nido per offrire agli uccelli rifugi sicuri. Con il monitoraggio bioacustico (apparecchi AudioMoth che ascoltano nel bosco senza disturbare) nella primavera 2026 abbiamo documentato 40 specie di uccelli in sei stazioni di rilevamento. Un segno che ascoltiamo ciò che vive — e preserviamo ciò che dura."
    },
    "en": {
      "title": "Ecological awareness",
      "body": "The children of the Obervintl primary school have built nesting boxes as safe havens for the local birds. With bioacoustic monitoring (AudioMoth devices that listen unobtrusively in the forest) we documented 40 bird species at six recording sites during spring 2026. A sign that we listen to what lives — and preserve what endures."
    }
  },
  "messages": {
    "audioPending": {
      "de": "Aufnahme folgt",
      "it": "registrazione in arrivo",
      "en": "recording coming soon"
    },
    "audioError": {
      "de": "Aufnahme nicht abspielbar",
      "it": "registrazione non disponibile",
      "en": "recording unavailable"
    }
  },
  "credits": {
    "partners": [
      "SSP Vintl",
      "Südtiroler Jagdverband",
      "Cacciatori Alto Adige"
    ],
    "technical": "Bioakustik & Visualisierung: capreolus.at"
  }
};
