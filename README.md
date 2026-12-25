# Portfolio

Sito statico per GitHub Pages. Nessuna dipendenza o fase di build richiesta.

## Pubblicazione

Il deploy è automatico: a ogni push su `main` il workflow `CI` esegue i check (HTML, accessibilità, link, video) e, se passano, pubblica su GitHub Pages solo i file del sito (`index.html`, `styles.css`, `script.js`, `assets/`). In **Settings → Pages** la sorgente deve essere **GitHub Actions**.

## Video

I sorgenti dei video, fatti con HyperFrames, sono in `videos/cubelite-product-reveal/` e `hyperframes-portfolio-manifesto/`.
La pagina mostra solo quello di CubeLite, da `assets/video/`; il manifesto resta nel repository ma non è collegato.
