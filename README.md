# Regional Hurdacı campaign sites

Three prebuilt static websites for separate Netlify sites, connected to this single GitHub repository.

## Netlify setup

Import this repository three times. For every site, leave the base directory and build command empty. Set the publish directory as follows:

| Website | Publish directory | Custom domain |
| --- | --- | --- |
| Karabük | `karabuk` | `karabukhurdaci.sezgenlermetal.shop` |
| Çankırı | `cankiri` | `cankirihurdaci.sezgenlermetal.shop` |
| Gerede | `gerede` | `geredehurdaci.sezgenlermetal.shop` |

Use the repository's main branch for production. Each city folder contains its own root index.html, prerendered routes, scripts and assets. No build command or dependency installation is required. Do not publish the repository root: these sites require separate hostnames.

Add each custom domain to its matching Netlify site, follow the DNS instructions shown in Netlify, then verify HTTPS. Test home, service pages, areas, contact, phone and WhatsApp on the live domains.

## Updating sites

This repository contains deployment output, not the React source. The source generator is in the local `hurdaci-regional` project and currently depends on the neighboring `HURDACI` project. After changing source or tracking configuration, run `npm run build` and `npm run verify` there, replace the matching city folders in this repository with the contents of `dist/<city>`, and commit/push. Netlify will deploy the committed output.

Google Tag Manager container `GTM-T88PJ6ZD` is installed on all three sites. Direct Ads tracking destinations remain unset. Configure and publish conversion tags in GTM and verify them on the live domains before enabling campaigns.

Netlify documentation: https://docs.netlify.com/build/configure-builds/monorepos/
