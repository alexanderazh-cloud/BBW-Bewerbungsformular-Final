# BBW Bewerbungsformular – GitHub Pages

Schulprojekt. Nur erfundene Daten und die mitgelieferte Test-PDF verwenden. Webhook.site ist ein öffentlicher Testservice, kein produktives Bewerbungsbackend.

1. Ordner in VS Code öffnen und index.html mit Live Server starten.
2. Im lokalen Live Server ist die neue Testadresse in webhook.local.js vorkonfiguriert. Diese Datei wird durch .gitignore nicht veröffentlicht. Auf GitHub Pages muss eine eigene Testadresse manuell eingefügt und mit Verbinden bestätigt werden. Bei abgelaufenem Webhook eine neue URL auf https://webhook.site/ erstellen. Keine echten Bewerbungen übermitteln.
3. Testdaten einsetzen, Test-Lebenslauf.pdf wählen, Datenschutz bestätigen und absenden. Backend öffnen zeigt die Inbox. HTTP-Responses über Edit konfigurieren: 200, text/plain, text/html, application/json oder application/xml.
4. Git: Dateien im bestehenden Repository übernehmen, Änderungen committen und pushen. Bei einem neuen Projekt: Source Control > Publish to GitHub (öffentlich, nur Schulprojektdateien).
5. GitHub: Settings > Pages > Deploy from a branch > main (oder verwendeter Branch) > /(root) > Save. Actions kontrollieren, danach Visit site.
6. Überschrift in index.html ändern, committen, pushen und nach erfolgreichem Deployment die öffentliche Seite prüfen. URL in Teams teilen.

Keine eigene serverseitige Validierung oder dauerhafte Datenbank. Echte Bewerbungen dürfen hier nicht verarbeitet werden.
