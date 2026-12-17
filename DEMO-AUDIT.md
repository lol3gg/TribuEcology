# Audit migrazione — tribuecologi.com → nuovo sito

**Data audit:** 17 dicembre 2026  
**Anteprima demo:** `npx serve . -l 3789` → http://localhost:3789

## Mappa pagine (vecchio sito)

| URL originale | Stato HTTP | Nuovo percorso | Contenuti |
|---------------|------------|----------------|-----------|
| `/` / `index.html` | 200 | `index.html` | Testi hero, chi siamo, 3 settori, attività, qualità — **completi** |
| `contatti.html` | 200 | `contatti.html` | Indirizzo, tel, fax, mobile, email — **completi** |
| `lavori.html` | 200 | `lavori.html` | Intro + tipologie — **completi** |
| `servizi.html` | **404** (non esisteva) | `servizi.html` | Panoramica 6 servizi — **nuova pagina** |
| `servizi/servizi.html` | 200 | `servizi.html` + redirect `servizi/servizi.html` | Testo intro + griglia — **completi** |
| 6 schede servizio | 200 | `servizi/*.html` | Paragrafi e immagini migrati da HTML originale — **completi** |
| `lavori/index.html` (+ 4 categorie) | 200 | `lavori/index.html` + tab | 14 interventi, foto + FLV — **completi** |
| `lavori/richieste-preventivo.html` | 200 | `contatti.html#preventivo` | Modulo campi come originale — **replicato per demo** |
| `lavori/imsitemap.html` | 200 | — | Solo mappa interna gallery; **non necessaria** |

**Totale pagine pubbliche rilevanti:** 14 → **tutte coperte** nel nuovo sito (più redirect per vecchi URL gallery).

## Asset scaricati

| Cartella | Quantità | Note |
|----------|----------|------|
| `images/` | 12+ | Logo, hero, home, icone |
| `servizi/images/` | 29 | GIF/JPG schede servizio |
| `lavori/images/` | 15 | Thumbnail gallery |
| `lavori/files/` | 40 | Foto full-size + video FLV |

Riferimenti HTML in `_migrate/` verificati: asset gallery e servizi **presenti in locale**.

## Testi e dati anagrafici

| Dato | Vecchio sito | Nuovo sito |
|------|--------------|------------|
| P.IVA | 02242560411 | Presente in footer |
| Email | tribuecologi@gmail.com | Presente |
| Tel | 0722 318089 | Presente |
| Mobile | 348 3339080 | Presente |
| Indirizzo contatti | Via Porta Nuova, **100** | Usato ovunque |
| Footer home/lavori vecchio | Via Porta Nuova, **27** | **Discrepanza sul sito vecchio** — in demo usiamo **100** (pagina Contatti) |
| Qualifiche ISO / ADR / Albo | Footer schede servizio | In `servizi.html` + pagine servizio |
| Crediti “Francesco Rigucci” | Footer vecchio | Omessi nel redesign (opzionale da rimettere) |

## Gap noti (per demo vs produzione)

1. **Video FLV** — Anteprima + download; riproduzione inline richiede conversione MP4.
2. **Invio form** — In demo: `mailto:` / messaggio precompilato; in produzione servono backend (es. Formspree, PHP come `mail/imEmailForm.php` originale).
3. **Stile schede servizio** — HTML migrato in `.servizi-legacy` (fedele ai testi, layout da rifinire se serve).
4. **Testo bonifiche** — Frase “Centro Risorse” è **nel sito originale** (probabile refuso); non modificata in migrazione.

## Percorso demo consigliato (15 min)

1. **Home** — http://localhost:3789/  
2. **Servizi** → apri 1–2 schede (es. bonifiche, industriali)  
3. **Lavori** → **Gallery** → cambia tab e apri lightbox  
4. **Contatti** → modulo preventivo  

## File di riferimento originale

HTML sorgente archiviati in `_migrate/` per confronto testuale.