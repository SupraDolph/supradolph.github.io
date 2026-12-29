# Documentation Jeedom de SupraDolph

Le site conserve les gabarits et styles adaptés de Chirpy sous licence MIT. Il se compile avec Jekyll et ne charge que des ressources hébergées avec le site. Les polices Source Sans Pro, Lato et Roboto Condensed proviennent de Fontsource. Les SVG d’interface proviennent de Font Awesome Free 5.15.4. Les licences sont dans `assets/fonts` et `assets/icons`.

## Prévisualisation

La branche `preview/refonte-technique` construit un artefact statique GitHub Actions. Aucun déploiement n’est déclenché. La prévisualisation est configurée avec `noindex` et sans service worker.

Pour compiler avec la version de Ruby indiquée dans `.ruby-version` :

```sh
bundle install
JEKYLL_ENV=production bundle exec jekyll build --config _config.yml,_config.preview.yml
python3 scripts/check-site.py _site
python3 -m http.server 4197 --bind 127.0.0.1 --directory _site
```

Ouvrir <http://127.0.0.1:4197/>. Avec l’artefact GitHub téléchargé, servir le dossier décompressé directement sur le même port.

## Publication

La branche `gh-pages` contient les sources du site. Ses mises à jour déclenchent un contrôle de la compilation Jekyll, des dépendances et des URL historiques.

Lorsque ce contrôle réussit, le workflow de la branche `master`, seule branche autorisée pour l’environnement `github-pages`, compile et déploie le commit vérifié.
