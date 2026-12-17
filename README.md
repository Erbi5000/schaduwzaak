# Schaduwzaak

Logische detectivepuzzel in Murdoku-stijl met twee werelden (Nachtraaf Academie en Arena Zero).

- `engine.js`: puzzelmotor (elke zaak precies één oplossing)
- `index.html`: interface
- `portraits.js`, `scenes.js`: getekende vulling als er nog geen illustratie is
- `art.js`: koppeling naar de illustraties in `art/`
- `art/`: illustraties (zie `art/LEESMIJ.md`)

## Als app installeren
De map is een installeerbare web-app (PWA): `manifest.webmanifest`, `sw.js` (werkt offline) en `icons/`.
Zet GitHub Pages aan (Settings → Pages → branch `main`, map `/root`). Daarna staat de app op
`https://erbi5000.github.io/schaduwzaak/`.
- Android (Chrome): menu ⋮ → **App installeren**.
- iPhone (Safari): **Deel** → **Zet op beginscherm**.

Bij een nieuwe versie: verhoog `CACHE` in `sw.js`.
