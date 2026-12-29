---

# The list to be cached by PWA
# Chirpy v2.2
# https://github.com/cotes2020/jekyll-theme-chirpy
# © 2020 Cotes Chung
# MIT Licensed
---

const include = [
  '{{ "/" | relative_url }}',
  {% for tab in site.data.tabs %}
    {% if tab.path and tab.url %}
      '{{ tab.path | prepend: "/" | append: "/" | append: tab.url | append: "/" | relative_url }}',
    {% endif %}
  {% endfor %}
  '{{ "/index_en_US/" | relative_url }}',
  '{{ "/tabs/archives_en_US/" | relative_url }}',
  '{{ "/assets/css/base.css" | relative_url }}',
  '{{ "/assets/css/home.css" | relative_url }}',
  '{{ "/assets/css/page.css" | relative_url }}',
  '{{ "/assets/css/archives.css" | relative_url }}',
  '{{ "/assets/js/theme.js" | relative_url }}',
  '{{ "/assets/js/site.js" | relative_url }}',
  '{{ "/assets/js/data/search.json" | relative_url }}',
  '{{ "/assets/img/supradolph-avatar.webp" | relative_url }}',
  '{{ "/assets/img/kofi-logo.avif" | relative_url }}',
  '{{ "/assets/img/favicons/supradolph.svg" | relative_url }}',
  '{{ "/assets/img/favicons/supradolph-32.png" | relative_url }}',
  '{{ "/assets/img/favicons/supradolph-180.png" | relative_url }}',
  '{{ "/assets/img/favicons/supradolph.webmanifest" | relative_url }}',
  '{{ "/assets/img/favicons/supradolph-192.png" | relative_url }}',
  '{{ "/assets/img/favicons/supradolph-512.png" | relative_url }}'
];
