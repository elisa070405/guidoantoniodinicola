# Sito del Prof. Guido Antonio Di Nicola — GitHub Pages

## 1. File da scaricare da Notion

Immagini e PDF si trovano su Notion. Scaricali e salvali con **esattamente** questi nomi:

| Su Notion | Salva come |
|---|---|
| Copertina della pagina (Pap_sito_cover.jpg) | `assets/cover.png` ✓ |
| Icona della pagina | `assets/icona.png` ✓ |
| GIF centrale (slideshow) | `assets/slideshow.gif` |
| PDF a sinistra nella sezione CVE (DOC-20251129-WA0004) | `assets/cv-1.pdf` |
| PDF a destra (_CVE_dicembre_2025_DI_NICOLA) | `assets/cve-dicembre-2025.pdf` |

La copertina di "PNRR FUTURA" viene già caricata dal sito dell'editore.

Struttura finale:

```
index.html
style.css
assets/
  cover.png
  icona.png
  slideshow.gif
  cv-1.pdf
  cve-dicembre-2025.pdf
```

## 2. Pubblicazione

1. Crea un repository su GitHub (es. `guidodinicola.github.io` oppure `sito`).
2. Carica tutti i file mantenendo la struttura qui sopra.
3. Vai in **Settings → Pages**, alla voce *Source* scegli **Deploy from a branch**, branch `main`, cartella `/ (root)`.
4. Dopo un minuto circa il sito sarà su `https://<utente>.github.io/<repository>/`.

Una volta verificato che tutto funziona, si può togliere la pubblicazione della pagina Notion.

## 3. Attivare i commenti (Giscus)

I commenti vengono salvati nelle *Discussions* del repository GitHub del sito. Per commentare, i visitatori devono accedere con un account GitHub.

1. Il repository del sito deve essere **pubblico**.
2. Nel repository: **Settings → General → Features**, spunta **Discussions**.
3. Installa l'app Giscus sul repository: <https://github.com/apps/giscus>.
4. Vai su <https://giscus.app/it>, inserisci `utente/repository` e scegli la categoria **Announcements** (così solo il proprietario può aprire nuove discussioni, mentre tutti possono commentare).
5. Nella sezione "Abilita giscus" della pagina compaiono `data-repo-id` e `data-category-id`: copiali in `script.js`, nell'oggetto `GISCUS` (righe con `INSERIRE_...`), insieme a `repo`.

I commenti si moderano dalla scheda **Discussions** del repository (modifica, nascondi, elimina, blocca utenti).

## 4. Contatore delle visite

Il contatore usa il servizio gratuito Abacus e parte da 171, le visite già registrate su Notion. Ogni visitatore viene contato una sola volta per sessione. Se il servizio non risponde, il contatore semplicemente non compare.
