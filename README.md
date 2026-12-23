# Poulailler Serein — vidéos et visuels

Fichiers de travail de la boutique Poulailler Serein (porte automatique de poulailler et accessoires).

| Dossier | Contenu |
| --- | --- |
| `videos-tiktok/` | Les vidéos TikTok prêtes à poster (1080 × 1920). |
| `videos-tiktok/generateur/` | Le code qui dessine et fabrique les vidéos animées. |
| `site-demo/` | La maquette de boutique de démonstration (page HTML + photos). |
| `photos-pour-gemini/` | Photos, storyboards et essais vidéo du produit. |
| `images-produits/` | Visuels produits. |
| `prompts-gemini-photos.md`, `guide-photos-gemini.pdf` | Prompts et guide pour générer des photos. |

## Refaire une vidéo

Le générateur dessine chaque image dans un canvas HTML (Chromium sans écran, via Playwright), puis assemble avec ffmpeg.

1. Écrire les phrases dans `narration.json` et la scène dans un fichier `scene*.js`.
2. Générer la voix et les temps : `tts4.py` (voix Kokoro, modèle à télécharger séparément).
3. Fabriquer l'image : `node render.js <dossier> <nom>`.
4. Mixer les bruitages : `mix4.py`, puis assembler image et son avec ffmpeg.

Les fichiers intermédiaires (`out/`) et les modèles de voix ne sont pas enregistrés ici.
