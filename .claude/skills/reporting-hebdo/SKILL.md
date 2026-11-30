---
name: reporting-hebdo
description: Agent reporting — chaque lundi, rassemble les chiffres de la semaine d'AB Capital (clients, Stripe, résultats, MQL5) et de New School (réseaux sociaux) dans un rapport Google Docs. À lancer le lundi ou à la demande.
---

# Agent reporting hebdo

## Règles
- Lecture seule partout (Stripe, Metricool, Netlify, sites). Le seul fichier écrit est le rapport.
- Chaque chiffre a sa source. Si une source est inaccessible, l'écrire au lieu d'inventer.

## Collecte (semaine écoulée, lundi → dimanche, fuseau Europe/Paris)
**AB Capital**
- Stripe : abonnés actifs, MRR, nouveaux abonnements, résiliations, chiffre encaissé, paiements échoués. Vérifier d'abord quel compte Stripe est connecté.
- Pipeline : tableur « AB Capital — Pipeline clients » → nouveaux prospects, essais en cours, conversions, taux essai → payant.
- Netlify : nombre de soumissions du formulaire « essai » ; visites du site si disponibles.
- Résultats du compte réel : page https://abcapital.ab-digital1.com/resultats (résultat de la semaine, cumul, date).
- MQL5 : https://www.mql5.com/fr/market/product/212542 → prix, démos téléchargées, nouveaux avis (« Activations » n'est pas un nombre de ventes).

**New School**
- Metricool (brandId 7847785, Europe/Paris) : abonnés, portée, vues, engagement Instagram et TikTok ; meilleur post de la semaine.
- Posts publiés vs prévus.

## Rapport
Créer dans Google Drive le document « Rapport hebdo — semaine du <date du lundi> » :
1. En 5 lignes : ce qu'il faut retenir.
2. AB Capital : tableau des chiffres + évolution vs semaine précédente (relire le rapport précédent s'il existe).
3. New School : tableau des chiffres + évolution.
4. 3 priorités proposées pour la semaine qui commence.

## Résumé final
Les 5 lignes clés + le lien du document.

## Journal commun
À la fin, pour chaque chose créée ou modifiée (brouillon, post, fichier Drive, ligne de Sheet, post Metricool…), ajouter une ligne au Google Sheet « Journal des agents » (`1hW9qsuODos2a4Q1QfE3u-HtGyGRYP4pyFJ2vnDzRwlg`) : Date · Heure · Agent · Où · Ce qui a été modifié · Lien. Si rien n'a été modifié, une seule ligne « rien à faire aujourd'hui ». L'agent veille du soir s'en sert pour le récap.
