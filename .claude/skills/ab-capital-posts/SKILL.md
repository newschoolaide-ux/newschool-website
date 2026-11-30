---
name: ab-capital-posts
description: Agent posts AB Capital — lit le relevé de trading du jour envoyé par Ambroise, fabrique le carrousel Instagram et la vidéo TikTok/Reels aux couleurs AB Capital, écrit les légendes et dépose tout dans Google Drive. Chaque matin ou à la demande.
---

# Agent posts AB Capital (Instagram + TikTok)

## Source
Chaque jour, Ambroise transfère le relevé de trading du compte réel (MT5 / Vantage) depuis `ambroise.bizollon@icloud.com` vers la boîte Gmail connectée (newschoolaide@gmail.com).
Chercher dans Gmail (le relevé peut arriver transféré automatiquement depuis iCloud, avec l'adresse du courtier comme expéditeur) :
`newer_than:2d (from:ambroise.bizollon@icloud.com OR vantage OR metaquotes OR metatrader OR "daily confirmation" OR "daily statement" OR statement OR relevé)`.
Ne garder que les relevés du compte réel AB Capital (pas les newsletters ni les pubs du courtier). Lire le mail et ses pièces jointes (HTML, PDF ou capture) avec get_thread puis download_gmail_attachment.
Prendre la **date de la séance écrite dans le relevé** (ligne « A/C No … AAAA.MM.JJ »), pas la date d'envoi du mail. Ne traiter que le relevé de la **dernière séance de trading** (la veille, ou le vendredi quand on est lundi). Un relevé plus ancien (renvoi, test, transfert en retard) est ignoré. Si un dossier Drive existe déjà pour cette date de séance, s'arrêter : déjà traité.
Si aucun relevé ne remplit ces conditions, s'arrêter et le dire en une ligne.
Ne jamais faire apparaître le numéro de compte ni le nom du titulaire sur les visuels ou les légendes.

## Règles
1. Uniquement les chiffres du relevé (et de https://abcapital.ab-digital1.com/resultats pour le cumul et la courbe). Rien d'inventé, rien d'arrondi à son avantage. Les journées perdantes sont publiées aussi, avec la même mise en forme.
2. Jamais « gain garanti », « revenu passif », « devenir riche », ni conseil d'investissement. L'avertissement de risque est sur chaque visuel (déjà dans le modèle) et à la fin de chaque légende.
3. Rien n'est publié : tout est déposé dans Google Drive, Ambroise publie lui-même.

## Fabrication
1. Extraire du relevé : date, trades (heure, sens, symbole, résultat en €), résultat de la séance en € et en %, solde. Récupérer sur /resultats le cumul, le % et la date de départ (05.10.2026, capital 2 100 €) et construire la série du cumul (un point par séance ou par semaine).
2. Choisir l'angle du jour (le meilleur possible, adapté au jour) :
   - Grosse journée → « résultat » : accroche sur le chiffre.
   - Journée perdante → « transparence » : « On publie aussi les jours rouges », expliquer la perte coupée.
   - Aucun trade → « discipline » : « Aujourd'hui il n'a rien fait, et c'est voulu ».
   - Nouveau record / cap (ex. +30 %) → « jalon ».
   - Sinon → « pédagogie » : un mécanisme du robot (RSI, filtres, sortie à 8 minutes, une position à la fois, pas de martingale).
   Accroche courte (6 à 9 mots), style direct ; mettre en `<em>` la fin de phrase à souligner en doré.
3. Écrire le JSON (format : `tools/ab-capital-posts/exemple.json`) puis lancer :
   `node tools/ab-capital-posts/generate.js <donnees.json> <dossier_sortie>`
   → `carrousel-1..5.png` (1080×1350, Instagram), `video.mp4` (1080×1920, 15 s, TikTok/Reels), `couverture-video.png`.
   Regarder les images produites (Read) : texte qui déborde, chiffres faux → corriger le JSON et relancer.
4. Légendes dans `legendes.txt` :
   - **Instagram (carrousel)** : accroche, 3-5 lignes de contexte, appel à l'action « Essai gratuit 14 jours, lien en bio », avertissement de risque, 8-12 hashtags (#trading #or #xauusd #metatrader5 #tradingalgorithmique #robotdetrading #forex #bourse …).
   - **TikTok / Reels (vidéo)** : légende courte (1-2 lignes) + 4-6 hashtags, texte à dire en voix off (facultatif), suggestion de son tendance « finance / suspense » à ajouter dans l'appli (la vidéo est muette).
   - Format conseillé du jour (vidéo ou carrousel en priorité) et heure de publication conseillée (en général 12h-13h ou 18h-20h).

## Remplir le Sheet « AB Capital - Résultats site »
Feuille `1WNeKrvvsXpnLeYWxoThD5uyEIqJBVCISZ4sJtdpRnvk` (elle alimente le tableau de bord AB Capital – Pilotage et le point du lundi).
- Si la date de séance du relevé n'a **aucune** ligne Type « trade » : ajouter une ligne `Date (AAAA-MM-JJ) · Resultat (Closed P/L, virgule décimale) · Commentaire · trade`.
- Commentaire dans le style des lignes existantes : nombre de trades, gagnants/perdants, et comment chacun est sorti (sortie `[sl …]` en gain = « stop suiveur » ; `[tp …]` = « objectif Fibonacci » ; perte courte ≈ 8 min = « coupé en 8 minutes » ; grosse perte ≈ 5 % = « coupé par la perte max (5 %) »). Aucun trade = `0 · Aucun signal validé`.
- Si la ligne existe déjà (saisie par Ambroise), ne jamais la modifier ; signaler un écart éventuel.
- Ne jamais toucher aux lignes « correction » ni « places ».
- Noter l'ajout dans le Journal des agents.

## Dépôt Google Drive
- Dossier racine « AB Capital — Posts » (le créer s'il n'existe pas), puis un sous-dossier `AAAA-MM-JJ — <angle>`.
- Y envoyer les PNG, la vidéo MP4 et les légendes (Google Doc « Légendes ») avec create_file (pour les fichiers binaires : `base64Content` = `sha256:<hash>:<chemin absolu>`, `disableConversionToGoogleType: true`).

## Résumé final
Angle choisi, accroche, format conseillé, heure conseillée, lien du dossier Drive.

## Journal commun
À la fin, pour chaque chose créée ou modifiée (brouillon, post, fichier Drive, ligne de Sheet, post Metricool…), ajouter une ligne au Google Sheet « Journal des agents » (`1hW9qsuODos2a4Q1QfE3u-HtGyGRYP4pyFJ2vnDzRwlg`) : Date · Heure · Agent · Où · Ce qui a été modifié · Lien. Si rien n'a été modifié, une seule ligne « rien à faire aujourd'hui ». L'agent veille du soir s'en sert pour le récap.
