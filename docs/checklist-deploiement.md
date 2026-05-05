# Checklist de deploiement

## Avant mise en ligne
- Verifier les numeros de telephone, l'adresse email et le lien WhatsApp dans `index.html`.
- Tester la page sur mobile, tablette et desktop.
- Tester le formulaire de contact et le bouton de copie.
- Naviguer toute la page au clavier avec Tab, Entree et Echap si des modales sont ajoutees plus tard.
- Verifier les contrastes des textes importants.
- Remplacer l'image Open Graph si une image commerciale definitive est disponible.

## Serveur
- Activer HTTPS.
- Verifier que `.htaccess` est pris en compte par Apache.
- Verifier la compression gzip/deflate.
- Verifier que le listing des dossiers est desactive.
- Tester les en-tetes de securite: CSP, X-Content-Type-Options, X-Frame-Options, Referrer-Policy.

## Application future
- Ajouter une authentification par roles: admin, serveur, cuisine, caisse.
- Definir le schema de base de donnees: restaurants, tables, QR codes, menus, commandes, paiements, stocks.
- Ajouter un journal d'audit pour les actions sensibles.
- Tester les sauvegardes et surtout la restauration.
- Prevoir un mode local/offline explicite.
- Ajouter les exports CSV/PDF.
- Ajouter des tests automatises pour commandes, stocks, droits d'acces et paiements.
