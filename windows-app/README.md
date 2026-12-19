# Lyrics Studio pour Windows

Application de bureau Windows construite avec Electron. Elle fonctionne hors ligne et ne dépend pas de Firebase.

## Lancer depuis les sources
1. Installer Node.js LTS : https://nodejs.org/
2. Ouvrir PowerShell dans ce dossier.
3. Exécuter :
   `npm install`
   `npm start`

## Créer l'installateur Windows
Dans PowerShell :
`npm run dist`

Le programme d'installation sera créé dans `dist/Lyrics Studio Setup 1.0.0.exe`.

Fonctions incluses dans cette première version Windows : import audio/vidéo, lecteur, édition de lignes de paroles, synchronisation manuelle, personnalisation typographique, export LRC/TXT/JSON et sauvegarde locale de projets JSON.

La compilation Windows doit être effectuée sur Windows. Cette version est une reconstruction desktop autonome ; elle ne prétend pas encore reproduire toutes les fonctions de l'archive web d'origine.