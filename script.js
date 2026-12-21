// =====================================
// EINSTELLUNGEN
// =====================================

const mitarbeiter = [
    "André",
    "Martin",
    "Moritz",
    "Jannik",
    "Benny",
    "Tanja"
];

const kaffeePreis = 0.25;
const adminPIN = "0000";
const speicherSchluessel = "kaffeeDaten";

// Spruch bleibt 4 Sekunden sichtbar.
// Danach folgen 0,5 Sekunden Ausblendung.
const spruchDauer = 4000;
const ausblendDauer = 500;

// =====================================
// NORMALE SPRÜCHE
// =====================================

const sprueche = [
    "☕ Ohne Kaffee läuft hier gar nichts!",
    "🚀 Koffein-Boost aktiviert!",
    "🔥 Jetzt wird endlich gearbeitet!",
    "👑 Ein Kaffee für den König!",
    "⚡ Energielevel steigt!",
    "🍩 Zeit für die nächste Kaffeepause!",
    "😎 Kaffee macht alles besser!",
    "🎉 Noch eine Tasse geht immer!",
    "💰 Die Kaffeekasse freut sich!",
    "⭐ Kaffee ist immer eine gute Idee!",
    "☕ Erst Kaffee, dann Weltherrschaft!",
    "😂 Dieser Kaffee zählt als Arbeitsvorbereitung!",
    "🚨 Achtung! Koffeinabhängigkeit erkannt!",
    "🧠 Gehirn wird hochgefahren ...",
    "🔋 Akku wieder auf 100 %!",
    "💸 Dein Geldbeutel hat gerade geweint!",
    "🏆 Olympische Disziplin: Kaffeetrinken!",
    "☕ Kaffee Nummer 1? Wer's glaubt!",
    "🤖 Systemfehler: Zu wenig Kaffee!",
    "🔥 Der Kaffeeautomat läuft auf Hochtouren!",
    "🚀 Houston, wir brauchen mehr Kaffee!",
    "😂 Arbeiten kann warten, Kaffee nicht!",
    "👀 Der Chef sieht alles ... außer diese Pause!",
    "☕ Kaffee ist keine Sucht, sondern ein Betriebsmittel!",
    "💰 25 Cent für ein bisschen Lebensfreude!",
    "⚡ Achtung! Mitarbeiter wird schneller!",
    "😴 Schlafen kann man nach Feierabend!",
    "🏎️ Koffein-Turbo wurde aktiviert!",
    "☕ Schon wieder? Respekt!",
    "🎉 Herzlichen Glückwunsch zum nächsten Kaffee!",
    "😂 {name}, die Kaffeemaschine kennt dich schon!",
    "🚀 {name} startet den Koffein-Turbo!",
    "☕ {name}, ist das noch Kaffee oder schon Treibstoff?",
    "👑 Platz da! {name} braucht Kaffee!",
    "💸 {name}, dein Sparschwein weint!",
    "⚡ {name} wurde erfolgreich aufgeladen!",
    "🤖 {name}.exe wird mit Kaffee gestartet!",
    "🏆 {name} trainiert für die Kaffee-Weltmeisterschaft!",
    "😂 {name}, schon wieder an der Maschine?",
    "☕ {name}, dein Blut besteht bald aus Arabica!",
    "☕ Kaffee ist die wichtigste Mahlzeit des Tages!",
    "😂 {name}, deine Kaffeemaschine hat dich vermisst!",
    "🚨 Achtung! Koffeinpegel erreicht kritische Werte!",
    "🤖 Bitte warten ... Mitarbeiter wird neu gestartet!",
    "💸 {name}, die Kaffeekasse sagt DANKE!",
    "🔥 Dieser Kaffee hat mindestens 200 PS!",
    "👑 {name} wurde zum Koffein-Minister ernannt!",
    "☕ Ein Tag ohne Kaffee ist wie Montag ohne Wochenende!",
    "🚀 {name} ist bereit für den nächsten Raketenstart!",
    "😂 Produktivität wird überbewertet. Kaffee nicht!",
    "⚡ Warnung! Überhöhte Koffeingeschwindigkeit!",
    "🧠 Denkprozess gestartet ... Kaffee erforderlich!",
    "🍩 Kaffee ohne Donut? Das ist doch kein Leben!",
    "🏆 {name} sammelt Kaffee wie andere Überstunden!",
    "😎 Dieser Kaffee wurde offiziell genehmigt!",
    "☕ Wer braucht schon Schlaf, wenn es Kaffee gibt?",
    "💰 Die Kaffeekasse plant bereits ihren nächsten Urlaub!",
    "🚨 Achtung! {name} befindet sich im Kaffeemodus!",
    "🔥 Kaffee rein, Arbeitsmotivation raus!",
    "😂 Die Kaffeemaschine beantragt eine Gehaltserhöhung!",
    "⚡ {name} läuft jetzt auf Starkstrom!",
    "☕ Noch ein Kaffee und du kannst die Zukunft sehen!",
    "🤖 Fehlermeldung 404: Kaffee nicht gefunden!",
    "👑 Der Kaffeeadel hat wieder zugeschlagen!",
    "🚀 Dieser Kaffee bringt dich bis zum Mond!",
    "😂 {name}, du bist öfter hier als an deinem Arbeitsplatz!",
    "💸 25 Cent investiert, unbezahlbare Motivation erhalten!",
    "☕ Kaffee ist flüssige Problemlösung!",
    "🏎️ {name} schaltet in den Koffein-Sportmodus!",
    "🎉 Glückwunsch! Du hast einen weiteren Kaffee freigeschaltet!"
];

// =====================================
// SPEZIALSPRÜCHE
// JEDER 5. KAFFEE
// =====================================

const spezialSprueche = [
    "🎉 {name} hat die Koffein-Eskalationsstufe erreicht!",
    "🚀 {name}, dein Koffein-Turbo läuft auf Hochtouren!",
    "⚡ ACHTUNG! {name} hat die nächste Kaffee-Grenze geknackt!",
    "🔥 Die Kaffeemaschine braucht eine Pause von {name}!",
    "💸 {name} investiert erfolgreich in die Kaffeeindustrie!",
    "🎊 {name}, fünf weitere Kaffees auf dem Weg zur Legende!",
    "🏆 {name} sammelt Kaffees wie Trophäen!",
    "☕ Die Kaffeemaschine applaudiert für {name}!",
    "🎉 {name} hat einen neuen Kaffee-Meilenstein erreicht!",
    "⚡ Koffein-Alarm! {name} ist nicht mehr aufzuhalten!"
];

// =====================================
// LEGENDÄRE SPRÜCHE
// JEDER 10. KAFFEE
// =====================================

const legendaereSprueche = [
    "🏆 LEGENDÄR! {name} hat den Koffein-Olymp erklommen!",
    "🚨 KAFFEE-ALARM! {name} hat wieder zugeschlagen!",
    "👑 VERNEIGT EUCH! {name} IST EINE KAFFEELEGENDE!",
    "🚀 NASA meldet: {name} hat genug Koffein für einen Raketenstart!",
    "😂 Die Kaffeemaschine hat wegen {name} Urlaub beantragt!",
    "⚡ WARNUNG! {name} läuft jetzt mit 400 Volt Koffeinspannung!",
    "🏆 {name} wurde offiziell in die Kaffee-Hall-of-Fame aufgenommen!",
    "👑 Die Kaffeekrone gehört heute {name}!",
    "🔥 {name} hat den legendären Koffeinmodus freigeschaltet!",
    "🎊 UNGLAUBLICH! {name} schreibt Kaffeegeschichte!"
];

// =====================================
// HILFSFUNKTIONEN
// =====================================

function zufallAus(liste) {
    return liste[Math.floor(Math.random() * liste.length)];
}

function euro(betrag) {
    return betrag.toLocaleString("de-DE", {
        style: "currency",
        currency: "EUR"
    });
}

function aktuellerMonat() {
    const heute = new Date();

    return heute.getFullYear() + "-" +
        String(heute.getMonth() + 1).padStart(2, "0");
}

function leereZaehler() {
    const zaehler = {};

    mitarbeiter.forEach(name => {
        zaehler[name] = 0;
    });

    return zaehler;
}

function gueltigeZaehler(zaehler) {
    return (
        zaehler !== null &&
        typeof zaehler === "object" &&
        !Array.isArray(zaehler) &&
        mitarbeiter.every(name =>
            Number.isSafeInteger(zaehler[name]) &&
            zaehler[name] >= 0
        )
    );
}

// =====================================
// DATEN LADEN
// =====================================

let daten;

try {
    daten = JSON.parse(
        localStorage.getItem(speicherSchluessel)
    );
} catch {
    daten = null;
}

if (!daten || typeof daten !== "object") {
    daten = {
        monat: aktuellerMonat(),
        zaehler: leereZaehler(),
        archiv: {}
    };
}

if (!daten.archiv || typeof daten.archiv !== "object") {
    daten.archiv = {};
}

if (!daten.zaehler || typeof daten.zaehler !== "object") {
    daten.zaehler = leereZaehler();
}

mitarbeiter.forEach(name => {
    if (
        !Number.isSafeInteger(daten.zaehler[name]) ||
        daten.zaehler[name] < 0
    ) {
        daten.zaehler[name] = 0;
    }
});

// =====================================
// SPEICHERN
// =====================================

function speichern() {
    try {
        localStorage.setItem(
            speicherSchluessel,
            JSON.stringify(daten)
        );

        return true;
    } catch (fehler) {
        console.error("Speichern fehlgeschlagen:", fehler);
        alert("Die Daten konnten nicht gespeichert werden!");
        return false;
    }
}

// =====================================
// MONATSWECHSEL
// =====================================

function monatswechselPruefen() {
    const monat = aktuellerMonat();

    if (daten.monat === monat) {
        return;
    }

    const vorher = JSON.parse(JSON.stringify(daten));

    if (daten.monat) {
        daten.archiv[daten.monat] = {
            ...daten.zaehler
        };
    }

    daten.monat = monat;
    daten.zaehler = leereZaehler();

    if (!speichern()) {
        daten = vorher;
        return;
    }
}

// =====================================
// MITARBEITERKARTEN
// =====================================

function mitarbeiterAnzeigen() {
    const container = document.getElementById(
        "mitarbeiterContainer"
    );

    container.innerHTML = "";

    mitarbeiter.forEach(name => {
        const karte = document.createElement("div");
        karte.className = "mitarbeiter";

        const titel = document.createElement("h3");
        titel.textContent = "👤 " + name;

        const werte = document.createElement("div");
        werte.className = "mitarbeiter-werte";

        const anzahl = document.createElement("div");
        anzahl.className = "kaffee-anzahl";
        anzahl.textContent = daten.zaehler[name] + " ☕";

        const kosten = document.createElement("div");
        kosten.className = "mitarbeiter-kosten";
        kosten.textContent = euro(
            daten.zaehler[name] * kaffeePreis
        );

        werte.append(anzahl, kosten);

        const button = document.createElement("button");
        button.className = "kaffee-button";
        button.textContent = "☕ +1 Kaffee";

        button.addEventListener("click", () => {
            kaffeeZaehlen(name, button);
        });

        karte.append(titel, werte, button);
        container.appendChild(karte);
    });
}

// =====================================
// KAFFEE ZÄHLEN
// =====================================

function kaffeeZaehlen(name, button) {
    monatswechselPruefen();

    const position = button.getBoundingClientRect();

    const vorher = daten.zaehler[name];

    if (!Number.isSafeInteger(vorher + 1)) {
        alert("Der Zähler hat seinen Maximalwert erreicht.");
        return;
    }

    daten.zaehler[name]++;

    if (!speichern()) {
        daten.zaehler[name] = vorher;
        return;
    }

    const anzahl = daten.zaehler[name];

    if (anzahl % 10 === 0) {
        animationStarten(position, "legendaer");
        spruchAnzeigen(name, "legendaer");
    } else if (anzahl % 5 === 0) {
        animationStarten(position, "spezial");
        spruchAnzeigen(name, "spezial");
    } else {
        animationStarten(position, "normal");
        spruchAnzeigen(name, "normal");
    }

    allesAktualisieren();
}

// =====================================
// PARTIKELANIMATIONEN
// =====================================

function animationStarten(position, typ = "normal") {
    const container = document.getElementById(
        "animationContainer"
    );

    const effekte = {
        konfetti: ["🎉", "🎊", "✨", "🟡", "🔵", "🟣"],
        rakete: ["🚀", "💨", "✨"],
        sterne: ["⭐", "🌟", "✨"],
        muenzen: ["🪙", "💰"],
        blitze: ["⚡", "✨"],
        kaffee: ["☕", "☕", "✨"],
        donuts: ["🍩", "✨"],
        feuer: ["🔥", "✨"],
        kronen: ["👑", "✨"],
        party: ["🥳", "🎉", "🎊", "✨"]
    };

    const effektNamen = Object.keys(effekte);

    let symbole;
    let anzahl;
    let klasse = "effekt-partikel";

    if (typ === "legendaer") {
        symbole = ["👑", "🏆", "🌟", "✨", "🎊", "🟡"];
        anzahl = 65;
        klasse += " effekt-legendaer";
    } else if (typ === "spezial") {
        symbole = ["🎉", "🎊", "⭐", "✨", "🚀"];
        anzahl = 40;
        klasse += " effekt-spezial";
    } else {
        const effekt = zufallAus(effektNamen);
        symbole = effekte[effekt];
        anzahl = effekt === "konfetti" ? 35 : 16;

        if (effekt === "muenzen" || effekt === "donuts") {
            klasse += " effekt-fallen";
        }

        if (effekt === "rakete") {
            klasse += " effekt-rakete";
        }
    }

    const mitteX = position.left + position.width / 2;
    const mitteY = position.top + position.height / 2;

    for (let i = 0; i < anzahl; i++) {
        const partikel = document.createElement("span");

        partikel.className = klasse;
        partikel.textContent = zufallAus(symbole);

        partikel.style.left = mitteX + "px";
        partikel.style.top = mitteY + "px";

        const streuung = typ === "legendaer" ? 750 :
                         typ === "spezial" ? 550 : 420;

        const x = (Math.random() - 0.5) * streuung;
        const y = (Math.random() - 0.5) * streuung;

        partikel.style.setProperty("--x", x + "px");
        partikel.style.setProperty("--y", y + "px");

        partikel.style.setProperty(
            "--rotation",
            (Math.random() * 720 - 360) + "deg"
        );

        partikel.style.animationDelay =
            (Math.random() * 0.15) + "s";

        container.appendChild(partikel);

        setTimeout(() => {
            partikel.remove();
        }, 3500);
    }
}

// =====================================
// SPRÜCHE MIT POPUP
// =====================================

let spruchTimer;
let ausblendTimer;

function spruchAnzeigen(name, typ = "normal") {
    let liste;
    let titel;
    let icon;

    if (typ === "legendaer") {
        liste = legendaereSprueche;
        titel = "👑 LEGENDÄR! 👑";
        icon = "🏆";
    } else if (typ === "spezial") {
        liste = spezialSprueche;
        titel = "🎉 SPEZIAL! 🎉";
        icon = "🚀";
    } else {
        liste = sprueche;
        titel = "";
        icon = "☕";
    }

    const spruch = zufallAus(liste).replaceAll(
        "{name}",
        name
    );

    document.getElementById("kaffeeSpruch")
        .textContent = spruch;

    const overlay = document.getElementById(
        "spruchOverlay"
    );

    const popup = document.getElementById(
        "popupSpruch"
    );

    const popupTitel = document.getElementById(
        "popupTitel"
    );

    const popupIcon = document.getElementById(
        "popupIcon"
    );

    clearTimeout(spruchTimer);
    clearTimeout(ausblendTimer);

    overlay.classList.add("hidden");
    overlay.classList.remove(
        "ausblenden",
        "spezial",
        "legendaer"
    );

    popup.textContent = spruch;
    popupTitel.textContent = titel;
    popupIcon.textContent = icon;

    if (typ !== "normal") {
        overlay.classList.add(typ);
    }

    void overlay.offsetWidth;

    overlay.classList.remove("hidden");

    // Einblendung: 0,5 Sekunden
    // Danach etwa 4 Sekunden Lesedauer
    spruchTimer = setTimeout(() => {
        overlay.classList.add("ausblenden");

        ausblendTimer = setTimeout(() => {
            overlay.classList.add("hidden");
            overlay.classList.remove("ausblenden");
        }, ausblendDauer);

    }, spruchDauer + 500);
}

// =====================================
// STATISTIK
// =====================================

function statistikAktualisieren() {
    const gesamt = mitarbeiter.reduce(
        (summe, name) => summe + daten.zaehler[name],
        0
    );

    document.getElementById("gesamtKaffee")
        .textContent = gesamt;

    document.getElementById("gesamtKosten")
        .textContent = euro(gesamt * kaffeePreis);

    const sortiert = [...mitarbeiter].sort(
        (a, b) => daten.zaehler[b] - daten.zaehler[a]
    );

    const hoechsterWert = daten.zaehler[sortiert[0]];

    const fuehrende = sortiert.filter(
        name => daten.zaehler[name] === hoechsterWert
    );

    document.getElementById("kaffeeKoenig")
        .textContent =
        gesamt === 0 ? "Noch keiner" :
        fuehrende.length > 1 ? "Gleichstand" :
        fuehrende[0];
}

// =====================================
// RANGLISTE
// =====================================

function ranglisteAktualisieren() {
    const sortiert = [...mitarbeiter].sort(
        (a, b) => daten.zaehler[b] - daten.zaehler[a]
    );

    const container = document.getElementById(
        "ranglisteContainer"
    );

    const podium = document.getElementById("podium");

    container.innerHTML = "";
    podium.innerHTML = "";

    sortiert.forEach((name, index) => {
        const zeile = document.createElement("p");

        zeile.textContent =
            `${index + 1}. ${name}: ` +
            `${daten.zaehler[name]} Kaffee | ` +
            euro(daten.zaehler[name] * kaffeePreis);

        container.appendChild(zeile);

        if (index < 3) {
            const platz = document.createElement("div");

            platz.className =
                "podium-platz " +
                ["gold", "silber", "bronze"][index];

            platz.textContent =
                ["🥇", "🥈", "🥉"][index] +
                " " + name +
                " (" + daten.zaehler[name] + ")";

            podium.appendChild(platz);
        }
    });
}

// =====================================
// MONATSARCHIV
// =====================================

function archivAktualisieren() {
    const container = document.getElementById(
        "archivContainer"
    );

    container.innerHTML = "";

    const monate = Object.keys(daten.archiv)
        .sort()
        .reverse();

    if (monate.length === 0) {
        container.textContent =
            "Noch keine abgeschlossenen Monate.";
        return;
    }

    monate.forEach(monat => {
        const eintrag = document.createElement("p");

        const gesamt = mitarbeiter.reduce(
            (summe, name) =>
                summe + (daten.archiv[monat][name] || 0),
            0
        );

        eintrag.textContent =
            `${monat}: ${gesamt} Kaffee | ` +
            euro(gesamt * kaffeePreis);

        container.appendChild(eintrag);
    });
}

// =====================================
// ADMINBEREICH
// =====================================

const adminModal = document.getElementById("adminModal");
const adminFunktionen = document.getElementById(
    "adminFunktionen"
);
const adminPinEingabe = document.getElementById("adminPin");

document.getElementById("adminButton")
    .addEventListener("click", () => {
        adminModal.classList.remove("hidden");
        adminFunktionen.classList.add("hidden");
        adminPinEingabe.value = "";
    });

document.getElementById("closeAdmin")
    .addEventListener("click", () => {
        adminModal.classList.add("hidden");
    });

document.getElementById("loginButton")
    .addEventListener("click", () => {
        if (adminPinEingabe.value === adminPIN) {
            adminFunktionen.classList.remove("hidden");
        } else {
            alert("Falsche PIN!");
        }
    });

// =====================================
// DATEIEN HERUNTERLADEN
// =====================================

function dateiHerunterladen(inhalt, dateiname, typ) {
    const blob = new Blob([inhalt], { type: typ });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = dateiname;

    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(() => {
        URL.revokeObjectURL(url);
    }, 1000);
}

// =====================================
// BACKUP
// =====================================

function backupHerunterladen() {
    dateiHerunterladen(
        JSON.stringify(daten, null, 2),
        "Kaffee_Backup_" + daten.monat + ".json",
        "application/json"
    );
}

document.getElementById("backupButton")
    .addEventListener("click", backupHerunterladen);

// =====================================
// MONAT ZURÜCKSETZEN
// =====================================

document.getElementById("resetButton")
    .addEventListener("click", () => {

        if (!confirm(
            "Monat abschließen und alle aktuellen " +
            "Zähler auf 0 setzen? " +
            "Die Werte werden im Archiv gespeichert."
        )) {
            return;
        }

        // Backup vor dem Reset herunterladen
        backupHerunterladen();

        const vorher = JSON.parse(JSON.stringify(daten));

        // Aktuelle Werte im Archiv sichern
        daten.archiv[daten.monat] = {
            ...daten.zaehler
        };

        daten.zaehler = leereZaehler();

        if (!speichern()) {
            daten = vorher;
            return;
        }

        allesAktualisieren();
        adminModal.classList.add("hidden");

        alert(
            "Monat abgeschlossen. " +
            "Die Zähler wurden zurückgesetzt."
        );
    });

// =====================================
// CSV EXPORT
// =====================================

document.getElementById("exportButton")
    .addEventListener("click", () => {
        let csv = "\uFEFFMitarbeiter;Kaffee;Kosten EUR\n";

        mitarbeiter.forEach(name => {
            const anzahl = daten.zaehler[name];

            csv += `${name};${anzahl};` +
                `${(anzahl * kaffeePreis)
                    .toFixed(2)
                    .replace(".", ",")}\n`;
        });

        dateiHerunterladen(
            csv,
            "Kaffee_" + daten.monat + ".csv",
            "text/csv;charset=utf-8"
        );
    });

// =====================================
// BACKUP WIEDERHERSTELLEN
// =====================================

document.getElementById("restoreButton")
    .addEventListener("click", () => {
        document.getElementById("restoreFile").click();
    });

document.getElementById("restoreFile")
    .addEventListener("change", async (event) => {
        const datei = event.target.files[0];

        if (!datei) return;

        try {
            const geladen = JSON.parse(await datei.text());

            if (
                !geladen ||
                typeof geladen.monat !== "string" ||
                !/^\d{4}-(0[1-9]|1[0-2])$/.test(geladen.monat) ||
                !gueltigeZaehler(geladen.zaehler) ||
                !geladen.archiv ||
                typeof geladen.archiv !== "object" ||
                Array.isArray(geladen.archiv) ||
                !Object.entries(geladen.archiv).every(
                    ([monat, zaehler]) =>
                        /^\d{4}-(0[1-9]|1[0-2])$/.test(monat) &&
                        gueltigeZaehler(zaehler)
                )
            ) {
                throw new Error("Ungültige Sicherungsdatei");
            }

            if (!confirm(
                "Aktuelle Daten durch das Backup ersetzen?"
            )) {
                return;
            }

            const vorher = daten;
            daten = geladen;

            if (!speichern()) {
                daten = vorher;
                return;
            }

            monatswechselPruefen();
            allesAktualisieren();

            alert("Backup erfolgreich wiederhergestellt!");
            adminModal.classList.add("hidden");

        } catch (fehler) {
            alert(
                "Backup konnte nicht geladen werden: " +
                fehler.message
            );
        } finally {
            event.target.value = "";
        }
    });

// =====================================
// UHRZEIT UND MONAT
// =====================================

function uhrAktualisieren() {
    const jetzt = new Date();

    document.getElementById("monat")
        .textContent = jetzt.toLocaleDateString("de-DE", {
            month: "long",
            year: "numeric"
        });

    document.getElementById("uhrzeit")
        .textContent = jetzt.toLocaleTimeString("de-DE", {
            hour: "2-digit",
            minute: "2-digit"
        });
}

// =====================================
// ALLES AKTUALISIEREN
// =====================================

function allesAktualisieren() {
    mitarbeiterAnzeigen();
    statistikAktualisieren();
    ranglisteAktualisieren();
    archivAktualisieren();
    uhrAktualisieren();
}

// =====================================
// APP STARTEN
// =====================================

monatswechselPruefen();
speichern();
allesAktualisieren();

setInterval(() => {
    const vorherigerMonat = daten.monat;

    monatswechselPruefen();

    if (daten.monat !== vorherigerMonat) {
        allesAktualisieren();
    }

    uhrAktualisieren();
}, 30000);