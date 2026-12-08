# Parapharmacie Jireh : gestion de caisse et du personnel

La même application que la [pharmacie](../pharmacie/), adaptée à la parapharmacie :
**deux vendeuses, Mani et Jenny, et une seule caisse**. Couleur prune pour ne pas la confondre avec la pharmacie.

Adresse (après mise en ligne) : **https://discipolat-psi.vercel.app/parapharmacie/**

La parapharmacie a **son propre Google Sheet** (et son propre serveur) : ses chiffres ne se mélangent pas avec ceux de la pharmacie.

## Ce qui change par rapport à la pharmacie

| Pharmacie | Parapharmacie |
|---|---|
| Caisse du matin et caisse du soir | **Une seule caisse par jour** (« Caisse du jour ») |
| Caissière principale + caissières | **Mani** et **Jenny**, rôle « Vendeuse (caisse) », mêmes droits toutes les deux |
| La caissière verse à la caissière principale, qui verse à la gérante | La vendeuse **verse directement l'argent de la caisse à la gérante** (la gérante confirme ce qu'elle a reçu) |
| Retraits Orange Money / MTN par la principale | Les vendeuses font les **retraits Orange Money / MTN**, l'argent arrive dans la caisse |
| Chiffre du logiciel saisi par la principale | **Chiffre du logiciel saisi par la gérante** |
| 10 profils au départ | 3 profils : **Gérant(e)**, **Mani**, **Jenny** |

## Qui peut faire quoi

| Rôle | Ce qu'il peut faire |
|---|---|
| **Gérant(e)** | Tout : chiffre du logiciel, bilan du mois, comptes et banque, validation des demandes, équipe et codes, fournisseurs, journal, correction de n'importe quelle saisie |
| **Vendeuse (caisse)** — Mani, Jenny | La caisse du jour, **sorties** et **entrées** (depuis la caisse, Orange Money ou MTN), fournisseurs, retraits Orange Money / MTN, versement à la gérante, demandes de permission |

## La caisse unique

- **Une seule caisse est comptée par jour** : la première saisie (Mani ou Jenny).
- Si l'autre vendeuse (ou la gérante) saisit aussi la caisse du même jour, c'est un **contrôle** (recomptage) :
  il est gardé et comparé montant par montant (⚠ anomalie signalée s'il y a une différence), mais **jamais compté deux fois**.
  L'application prévient avant d'enregistrer.
- **Total vendu = versement (espèces) + Orange Money + MoMo + chèques + crédit clients + sorties payées avec l'argent de la caisse.**
- Les sorties « L'argent sort de : Caisse » s'ajoutent toutes seules à la caisse du jour.
- Le **chiffre du logiciel / ticket Z** est saisi par la gérante (bouton sur la caisse) ; le manque ou l'excédent est calculé tout seul.
- Tickets à annuler : « pour mémoire », n'entrent dans aucun calcul. Retours avoir client : vraies sorties.
- Une vendeuse peut corriger ou supprimer **sa propre** saisie **le jour même**. Après, seule la gérante peut.

## Les codes

- Chacune se connecte en touchant son nom, puis son **code à 4 chiffres** (la gérante : **6 chiffres**).
- Code de départ : **0000**. À la première connexion, l'application oblige à choisir un code personnel.
- **La gérante doit se connecter en premier** pour choisir son propre code.
- Code oublié : la gérante le remet à 0000 (Plus › Équipe › le profil › Réinitialiser).
- La gérante est un profil protégé : son profil ne s'ouvre que sur ses téléphones autorisés (Plus › Mes téléphones),
  comme pour la pharmacie. Secours : dans le Google Sheet, Extensions › Apps Script, fonction **secoursGerante** › Exécuter.

## Comptes : où est l'argent (onglet « Comptes »)

Cinq comptes : **Caisse (tiroir)** · **Orange Money** · **MTN MoMo** · **Espèces chez la gérante** · **Banque**.

- Les vendeuses voient la Caisse, Orange Money et MTN ; la gérante voit tout.
- **Versement à la gérante** : la vendeuse déclare le montant, **la gérante confirme ce qu'elle a reçu** (l'écart est noté).
- **Retrait Orange Money / MTN** : par une vendeuse, l'argent arrive dans la caisse ; les frais comptent comme dépense.
- Dépôt en banque, retrait, rapprochement bancaire, soldes de départ : la gérante.

## Demandes

Mani et Jenny peuvent demander une permission, un congé, une absence maladie, un remplacement (l'une remplace l'autre :
la remplaçante accepte d'abord), puis la gérante accepte ou refuse.

## Fournisseurs

Plus › Fournisseurs › **Coller une liste** : collez les ~20 noms d'un coup (un par ligne), puis touchez les 2
fournisseurs principaux pour cocher « Fournisseur principal ». On peut aussi en ajouter un au moment d'une sortie.

---

## Installation du serveur (une seule fois, environ 10 minutes)

1. Sur le compte Google de la pharmacie (ou de la parapharmacie), créez un **Google Sheet** vide nommé « Parapharmacie Jireh — Gestion ».
2. Dans ce Sheet : menu **Extensions › Apps Script**.
3. Dans l'éditeur :
   - remplacez tout le contenu de `Code.gs` par le contenu de [`apps-script/Serveur.gs`](apps-script/Serveur.gs) ;
   - bouton **+** › Script, nommez-le `Logique`, et collez-y le contenu de [`apps-script/Logique.gs`](apps-script/Logique.gs) ;
   - (facultatif) Paramètres du projet › Fuseau horaire : **(GMT+01:00) Douala**.
4. En haut, choisissez la fonction **installer** puis **Exécuter**. Acceptez les autorisations
   (« Paramètres avancés › Accéder au projet »). Les onglets et les 10 profils apparaissent dans le Sheet.
5. **Déployer › Nouveau déploiement** › type **Application Web** :
   - Exécuter en tant que : **Moi**
   - Qui a accès : **Tout le monde**
6. Copiez l'adresse qui finit par **/exec** et envoyez-la : elle va dans [`config.js`](config.js).

Tant que `config.js` est vide, l'application tourne en **mode essai** : bandeau orange, données gardées
seulement dans le téléphone. Pratique pour découvrir, mais rien n'est partagé entre les employés.

Pour essayer une adresse de serveur sur un téléphone sans toucher `config.js` :
`…/parapharmacie/?serveur=ADRESSE_EXEC` (mémorisé sur ce téléphone).

### Mettre à jour le serveur plus tard

Recollez les fichiers, puis **Déployer › Gérer les déploiements › ✏️ › Version : Nouvelle version › Déployer**
(l'adresse /exec reste la même).

## Pour le développeur

- `logique.js` : toutes les règles (droits, calculs, validations). Sert au serveur **et** au mode essai.
  `apps-script/Logique.gs` doit en rester une **copie exacte** (`cp logique.js apps-script/Logique.gs`).
- `apps-script/Serveur.gs` : lecture/écriture du Google Sheet (un onglet par table), verrou d'écriture, `doPost`.
- `app.js` / `app.css` / `index.html` : l'interface.
- Les listes (catégories de sorties, modes de paiement, types de demande…) sont en haut de `logique.js`.
