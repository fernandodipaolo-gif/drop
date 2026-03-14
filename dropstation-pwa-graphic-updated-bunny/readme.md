# Drop Station PWA

## Struttura file
```
dropstation-pwa/
├── index.html          ← App principale (standalone, logo embedded)
├── manifest.json       ← PWA manifest
├── sw.js               ← Service Worker (cache offline)
├── icons/
│   ├── icon-16x16.png
│   ├── icon-32x32.png
│   ├── icon-180x180.png  (Apple Touch Icon)
│   ├── icon-192x192.png  (Android / PWA)
│   └── icon-512x512.png  (Splash screen)
└── README.md
```

## Deploy (3 opzioni)

### 1. Netlify (consigliato — gratuito)
1. Vai su netlify.com → "Add new site" → "Deploy manually"
2. Trascina la cartella `dropstation-pwa/`
3. Il sito sarà online in 30 secondi con HTTPS

### 2. GitHub Pages (gratuito)
1. Crea repo su github.com
2. Upload tutti i file
3. Settings → Pages → Deploy from branch main

### 3. Server proprio
- Copia tutti i file nella root del web server
- Assicurati che il server serva con HTTPS (obbligatorio per PWA)
- Il SW funziona solo su HTTPS o localhost

## Installazione PWA
- **Android (Chrome)**: banner automatico "Aggiungi alla schermata Home"
- **iOS (Safari)**: Condividi → "Aggiungi a schermata Home"
- **Desktop (Chrome/Edge)**: icona installazione nella barra URL

## Personalizzazione
Per aggiornare URL social, stream radio o contenuti:
- Apri `index.html` con un editor di testo
- Cerca `share.xdevel.com/player/3285` per l'URL dello stream
- Cerca i dati DJ nella variabile `const charts = [...]`

## Prossimi passi (backend)
Per rendere l'app completamente funzionale:
- **Auth**: Firebase Auth o Supabase
- **Database**: Firestore / Supabase per voti e profili
- **Push notifications**: Firebase Cloud Messaging
- **CMS**: per gestire news, eventi e DJ set da pannello admin
