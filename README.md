# Documentation Jeedom de SupraDolph

Le site conserve les gabarits et styles adaptés de Chirpy sous licence MIT. Il se compile avec Jekyll et ne charge que des ressources hébergées avec le site. Les polices Source Sans Pro, Lato et Roboto Condensed proviennent de Fontsource. Les SVG d’interface proviennent de Font Awesome Free 5.15.4. Les licences sont dans `assets/fonts` et `assets/icons`.

## Prévisualisation

La branche `preview/refonte-technique` construit un artefact statique GitHub Actions. Le workflow a uniquement accès en lecture au dépôt et ne publie aucune page. Les balises d’indexation et le service worker sont désactivés dans cette prévisualisation.

Pour compiler avec la version de Ruby indiquée dans `.ruby-version` :

```sh
bundle install
JEKYLL_ENV=production bundle exec jekyll build --config _config.yml,_config.preview.yml
python3 scripts/check-site.py _site
python3 -m http.server 4197 --bind 127.0.0.1 --directory _site
```

Ouvrir <http://127.0.0.1:4197/>. Avec l’artefact GitHub téléchargé, servir le dossier décompressé directement sur le même port.

## Publication après validation

Cette branche utilise Jekyll 4 et Dart Sass. Avant de mettre en ligne cette version, configurer GitHub Pages pour publier le résultat d’un workflow GitHub Actions qui compile avec la version de Ruby et le verrou Bundler du dépôt. Le déploiement actuel par branche utilise la pile Jekyll historique de GitHub Pages. Laisser cette configuration active tant que la prévisualisation n’a pas été validée.
