# BLIP-Live Model Family Website

Static family-level website for BLIP-Live research from Salesforce AI Research.

## Local preview

Run from this directory:

```sh
python3 -m http.server 8771 --bind 127.0.0.1
```

Open <http://127.0.0.1:8771/>.

## Published structure

- Family overview: <https://bliplive.salesforceresearch.ai/>
- BLIP-Live: <https://bliplive.salesforceresearch.ai/blip-live/>
- BLIP-Live-Jev: <https://bliplive.salesforceresearch.ai/blip-live-jev/>

This repository owns the family-level custom domain through `CNAME`. Individual
project repositories publish beneath it and must not define the same custom
domain.

## GitHub Pages

Publish the `main` branch from `/ (root)`. No build process or package
installation is required. The `.nojekyll` file keeps the static files intact.
