# LectureFlow PWA — Eigenständige Web-App für Samsung Galaxy Tab S8 / S8+

Reine Frontend-PWA (**100 % statisch, kein Python-Backend, kein PC nötig**), optimiert für **Android (Chrome & Samsung Internet)** im Querformat (Landscape), Hochformat (Portrait) sowie im **Split-Screen neben Samsung Notes**.

Deine bestehende PC-Version in `../LectureFlow/` bleibt komplett unberührt.

---

## In 60 Sekunden online hosten & auf dem Tab S8 installieren

> **Wichtig:** Damit `MediaRecorder` (Mikrofon), `Wake Lock` (Kein Standby) und der Offline-`Service Worker` auf Android erlaubt sind, verlangt Android eine **HTTPS-URL** (wie GitHub Pages, Vercel oder Netlify).

### Option A: GitHub Pages (Kostenlos & dauerhaft)
1. Erstelle auf GitHub ein neues Repository (z. B. `lectureflow-pwa`).
2. Lade alle Dateien aus diesem Ordner (`lectureflow-pwa/`) in das Repository hoch.
3. Aktiviere unter **Settings → Pages → Build and deployment** den Branch `main` (Ordner `/ (root)`).
4. Öffne die URL `https://<dein-name>.github.io/lectureflow-pwa/` auf deinem **Samsung Galaxy Tab S8** in **Chrome** (oder Samsung Internet).
5. Tippe oben in der App auf **„📲 Als App installieren“** (oder im Browser-Menü auf **„App installieren“ / „Zum Startbildschirm hinzufügen“**).

### Option B: Vercel / Netlify Drop (Ohne Git in 20 Sekunden)
- Ziehe den Ordner `lectureflow-pwa` einfach im Browser auf [app.netlify.com/drop](https://app.netlify.com/drop) oder deploye ihn mit Vercel (`vercel.json` liegt bereits fertig bei).

---

## Architektur & Hörsaal-Sicherheitsfunktionen

- **Offline-First & Crash-Safe (`js/db.js`)**:
  - Speichert während der Aufnahme **alle 3 Sekunden** den komprimierten Audio-Block (`~29 MB / Stunde` Opus/AAC) direkt in der lokalen **IndexedDB** deines Tablets (`navigator.storage.persist()`).
  - Bricht im Hörsaal das WLAN weg, lädt der Tab neu oder geht der Akku leer, stellt `recoverInterruptedRecordings()` die Aufnahme beim nächsten Öffnen automatisch wieder her.
- **Kein Android-Standby (`js/recorder.js`)**:
  - Aktiviert während der Aufnahme automatisch die **Screen Wake Lock API** (inklusive automatischer Erneuerung, wenn du kurz zu Samsung Notes wechselst).
  - Bietet ein eigenes **🏛️ Hörsaal-Mikrofon-Profil** (Auto-Gain aktiv, aggressives WebRTC-Noise-Gate deaktiviert, damit auch weit entfernte Dozenten klar erfasst werden).
- **Speicherschonender Gemini File API Workflow (`js/gemini.js`)**:
  - Lädt lange Vorlesungen per **Streaming-Blob** direkt über die **Google Gemini File API** hoch (kein Base64-String im Arbeitsspeicher → keine Speicher-Abstürze bei 90-Minuten-Vorlesungen!).
  - **Modus A (Vorlesung)**: Fokussiert den Hauptsprecher (Dozent), streicht private Nebengespräche/Flüstern am Mikrofon & alle Füllwörter (*„ähm“*, *„quasi“*, *„halt“*) heraus, behält fachliche Hörsaal-Fragen und erstellt die strukturierte Zusammenfassung (3 Kernaussagen, Abschnitte, `->`-Kausalitäten, Takeaways).
  - **Modus B (Speaking Trainer)**: Behält Füllwörter bewusst im Text, liefert **antippbare Füllwort-Chips** zum Reinhören im Player, berechnet WPM (vs. 120–150 Idealbereich) und erstellt das 4-teilige KI-Coaching.
