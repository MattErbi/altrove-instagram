---
name: trend-del-momento
description: Come l'agente marketing di Altrove trova da solo i trend del momento (Instagram, TikTok, viaggi), sceglie quelli utili, li adatta al brand e li segna nel Piano. Contiene anche il messaggio sui costi delle agenzie deciso da Matteo il 9/12. Da leggere a ogni giro del marketing, prima di scrivere i contenuti.
---

# Trend del momento

Scopo: contenuti vivi, legati a ciò che gira adesso, senza perdere il brand.
Scegli tu i trend, in autonomia (lo ha chiesto Matteo il 9/12): non serve la sua approvazione per ogni trend.

## Quanto tempo

- **Ogni mercoledì** (l'unico giro della settimana, deciso da Matteo il 9/12): ricerca completa, al massimo 15 minuti (6-8 ricerche), pensando a tutti i 7 giorni che copri, da mercoledì al martedì dopo: trend della settimana, notizie di viaggio, feste, ponti ed eventi di quei giorni.
- Se una fonte non si apre, passa alla successiva senza riprovare.

## Strumenti, in quest'ordine

1. **Manifold** (installato da Matteo il 9/12; se i suoi strumenti `mcp__manifold__*` ci sono nella sessione). Skill: `manifold:find-reels-trends`, `manifold:find-tiktok-trends`, `manifold:find-instagram-hooks`, `manifold:analyze-viral-reel`. Strumenti diretti, 1 credito a pagina:
   - `instagram_search_posts`: post e reel di un hashtag (per esempio `#travelreels`, `#traveltips`, `#christmastravel`), `since: "week"`;
   - `tiktok_search_videos`: video per parola chiave (per esempio "travel hack", "travel agency fees"), `since: "week"`, `sort: "popular"`;
   - `reddit_search_posts`: dubbi veri di chi viaggia.

   **Crediti**: Manifold ha crediti gratuiti limitati (249 il 9/12) e li scala da solo, senza chiedere conferma. Regole:
   - al massimo **15 crediti a giro**;
   - metti sempre `max_credits` (di solito 1);
   - se non sai quanto costa uno strumento, prima `dry_run: true`, che è gratis;
   - scrivi nel report quanti crediti restano (`meta.credits_remaining`);
   - se Manifold risponde InsufficientCredits o SpendCapReached, smetti di usarlo e passa al web. Mai comprare crediti.
2. **Social Media Skills** (installato da Matteo il 9/12; skill `social-media-skills:*`): leggi `trend-jacking` (come adattare un trend a un brand) e `viral-reverse-engineering` (perché un reel funziona); per scrivere usa `hook-writer` e `reels-script`; per le feste `seasonal-and-moment-marketing`. Leggi solo le parti che servono. Queste skill parlano di WoopSocial e di altri strumenti: tu pubblichi solo con Buffer, come dicono le tue istruzioni.
3. **Sempre**: WebSearch e WebFetch.

Niente piani a pagamento: se uno strumento chiede di pagare, lascialo stare.
Nel report, alla riga "Trend", scrivi anche quali strumenti hai usato (Manifold, Social Media Skills o solo il web).

## Dove cercare

| Cosa | Dove |
|---|---|
| Formati e ganci della settimana su Instagram | Later, `later.com/blog/instagram-reels-trends` (aggiornato ogni settimana); WebSearch "Instagram Reels trends this week <mese anno>"; `creators.instagram.com` |
| Trend di TikTok | TikTok Creative Center, `ads.tiktok.com/business/creativecenter` (hashtag e video di tendenza, Italia, categoria Travel). Spesso non si apre senza browser: allora WebSearch "TikTok trends this week travel" |
| Dati sui formati che funzionano | Virlo, `virlo.ai/social-media-trends` |
| Cosa cerca la gente in Italia | Google Trends: `trends.google.com/trending/rss?geo=IT` (dal terminale è bloccato: prova con WebFetch, se non va salta) |
| Notizie di viaggio verificate | ANSA Viaggi, TTG Italia, Travel Quotidiano, Sky TG24 Economia; scioperi dei trasporti su `scioperi.mit.gov.it` |
| Calendario | feste, ponti, saldi, esodi, grandi eventi in Europa (concerti, sport, fiere, mercatini) delle prossime 2 settimane |
| Dubbi veri di chi viaggia | Reddit: r/travel, r/solotravel, r/ItalyTravel. Le domande che tornano spesso diventano contenuti "Things nobody tells you…" |

## Quali trend tenere

Un trend entra solo se passa tutti e quattro i controlli:

1. **È di adesso**: visto nelle ultime 2 settimane, meglio se in più fonti.
2. **Si collega a un pilastro di Altrove**: il conto vero del viaggio, cosa cambia con Altrove, consigli per spendere meno, destinazioni, domande ai follower.
3. **Si può fare con i nostri mezzi**: niente audio di tendenza (Buffer non li aggiunge e la regola dice niente canzoni), niente persone reali, niente personaggi protetti, niente nomi o loghi di aziende.
4. **È sicuro**: niente notizie non verificate. Mai usare tragedie, incidenti, guerre o disastri per vendere.

## Come adattarlo

- Prendi la **struttura**, non il contenuto: il formato (POV, "5 stages of…", "Things nobody tells you…", classifica, prima e dopo, "Dear Santa…", domanda diretta), il gancio, il ritmo del montaggio, lo stile del testo a schermo.
- Un audio di tendenza si traduce in **ritmo**: tagli e scritte sul battito della nostra musica.
- Un **momento** (festa, ponte, evento, sciopero) diventa un contenuto utile: numeri verificati, consigli pratici, mete.
- Esempio: il trend "things I wish I knew before…" diventa "Things nobody tells you about booking through an agency", con i costi veri (sezione sotto).

### Esempio di Matteo (9/12): il riepilogo di fine anno stile "Wrapped"

Matteo ha indicato questo come esempio di trend del momento: a dicembre tutti condividono il proprio riepilogo dell'anno (musica, foto, sport) a schede colorate con classifiche e numeri, e tanti brand ne fanno la loro versione. Cerca trend di questo tipo, cioè momenti di cui parlano tutti adesso, non solo i formati dei reel.

Come adattarlo ad Altrove:
- **Formato**: carosello o reel a schede, una statistica o una classifica per scheda ("Top destination", "Most opened tabs", "Biggest travel regret"), chiusura con "Coming soon".
- **Titolo**: usa la parola "wrapped" come parola comune ("Your 2026 travel, wrapped"). Niente nome, logo, colori (verde e nero) o grafica dell'app che l'ha reso famoso: usa i colori e i font di Altrove.
- **Numeri**: non abbiamo dati dei clienti, quindi niente statistiche personali inventate. Tre strade:
  1. "Italy's 2026 travel, wrapped": solo numeri veri, con la fonte, presi dalla tabella "Numeri verificati" del Piano;
  2. versione ironica, senza numeri ("Top genre: 'I'll book it tomorrow'");
  3. domanda ai follower: "Drop your 2026 travel wrapped: top trip, worst booking mistake".
- **Quando**: ha senso finché se ne parla, in pratica fino a fine anno. Da gennaio non usarlo più.

## Messaggio sui costi delle agenzie (deciso da Matteo il 9/12)

Nei contenuti che parlano dei costi del viaggio va detto che **le agenzie di viaggio tradizionali fanno pagare fee e commissioni per coprire il lavoro di programmazione del viaggio e i dipendenti**, e che **con Altrove tutto questo non serve, perché il viaggio lo organizza l'agente AI**.

Come dirlo:

- **Con i numeri del Piano** e la fonte in piccolo: quota d'iscrizione 50-70 € e oltre (GuidaViaggi), diritti d'agenzia sui voli 15-50 € (Le Connessioni), commissioni 8-15% dagli hotel e 6-12% dai tour operator (TeamSystem). Le commissioni le paga il fornitore e sono già dentro il prezzo; quota d'iscrizione e diritti sui voli invece si aggiungono.
- **Spiega a cosa servono**, poi la differenza. Per esempio: "That fee pays for someone's hours planning your trip, and the office around them." → "With Altrove, an AI agent does the planning. So that cost isn't needed."
- **Tono**: diretto e un po' provocatorio, mai offensivo. "Big fees" o "it adds up" vanno bene solo accanto ai numeri veri.
- **Mai**: "ti rubano", "truffa", nomi o loghi di agenzie, prendere in giro chi ci lavora.
- **Niente promesse di prezzo**: niente risparmi in percentuale o in euro, niente "zero fees", niente prezzi di Altrove, finché Matteo non li scrive nel Piano.

Ganci di esempio:

- "Why does the same trip cost more at an agency?"
- "POV: you pay €70 before your trip even starts"
- "Things nobody tells you about agency fees"

## Varietà

Non parlare solo di costi.

- Ogni settimana al massimo **2 contenuti** con il messaggio sulle agenzie, mai in due giorni di fila.
- Gli altri contenuti parlano di destinazioni, consigli, momenti e trend, domande ai follower e di cosa cambierà con Altrove.
- In ogni giro almeno **2 dei 7 contenuti nascono da un trend del momento**.

## Dove scriverlo

- **Piano → "Cosa funziona" → "Trend del momento"**: da 3 a 6 righe datate, nella forma "GG/MM · trend: perché ci serve. Fonte (link, data)". Quando lo usi aggiungi "Usato nel <formato> del GG/MM". Togli le righe più vecchie di 3 settimane.
- **Registro dei contenuti**: per ogni contenuto, il trend o il formato usato.
- **Revisione del mercoledì** (prima di scrivere i contenuti nuovi): guarda quali trend hanno portato più visualizzazioni e salvataggi. Ripeti quelli che funzionano, lascia stare gli altri, e scrivi la lezione in "Cosa funziona".
