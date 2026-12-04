# Staging-host links to EcoWater spec sheets (2026-12-04)

Five pages cite EcoWater spec sheets on `newstaging.ecowater.com`, EcoWater's staging host. This file records why those links were kept, and the fallback for each.

## What was checked

- **Staging URL:** every file below returns HTTP 200, `application/pdf`, on 2026-12-04.
- **Public URL:** the same path on `www.ecowater.com` returns **404** for all six. The Internet Archive shows these exact public URLs were live at various points between 2024 and 2026. EcoWater's current public product pages (`/water-softeners/`, `/elite-water-softeners/`) and its resource sitemap link no spec sheet PDFs.
- **Other EcoWater copies:** `dealer.ecowater.com` hosts older or different revisions of some sheets, for example the ERR3700 sheet dated 09-2017 rather than Rev H 7/11/23. They are not the same files, so they were not substituted.
- **Internet Archive fallback:** each snapshot below was downloaded and compared with the live staging file. All six are byte-identical (MD5).

**Decision:** the staging links stay, because they are the only live copies of the exact documents cited. No claim on any page was changed. If a staging link stops working, swap in its archive URL. If EcoWater republishes the sheets on its public site, swap in the public URL after the same byte comparison.

## Links

| Document | Staging URL (kept) | Pages | Public `www.ecowater.com` same path | Internet Archive copy (identical bytes) |
|---|---|---|---|---|
| ECR3702 conditioner | https://newstaging.ecowater.com/wp-content/uploads/2024/01/0602927_ECR3702SpecSheet.pdf | `culligan-vs-ecowater`, `kinetico-vs-ecowater`, `water-refiner-vs-water-softener` | 404 | http://web.archive.org/web/20240612163326/https://www.ecowater.com/wp-content/uploads/2024/01/0602927_ECR3702SpecSheet.pdf |
| ERR3700 refiner, Rev H 7/11/23 | https://newstaging.ecowater.com/wp-content/uploads/2024/01/0602928_ERR3700SpecSheet_RevH_7.11.23.pdf | `water-refiner-vs-water-softener` | 404 | http://web.archive.org/web/20260613185708/https://newstaging.ecowater.com/wp-content/uploads/2024/01/0602928_ERR3700SpecSheet_RevH_7.11.23.pdf |
| 100/200 Compacts and 300 Boost | https://newstaging.ecowater.com/wp-content/uploads/2024/01/0602936_100_200Compacts_300Boost_SpecSheet-2.pdf | `culligan-vs-ecowater`, `ecowater-water-softener-cost`, `ecowater-water-softener-review` | 404 | http://web.archive.org/web/20260613183112/https://newstaging.ecowater.com/wp-content/uploads/2024/01/0602936_100_200Compacts_300Boost_SpecSheet-2.pdf |
| 300 Refiner Boost, 3/22/22 | https://newstaging.ecowater.com/wp-content/uploads/2024/01/0602937_300RefinerBoostSpecSheet_3-22-22.pdf | `water-refiner-vs-water-softener` | 404 | http://web.archive.org/web/20260613181828/https://newstaging.ecowater.com/wp-content/uploads/2024/01/0602937_300RefinerBoostSpecSheet_3-22-22.pdf |
| ERR3702 refiner, Rev H 7/11/23 | https://newstaging.ecowater.com/wp-content/uploads/2024/01/0602978_ERR3702SpecSheet_RevH_7.11.23.pdf | `water-refiner-vs-water-softener` | 404 | http://web.archive.org/web/20260613183326/https://newstaging.ecowater.com/wp-content/uploads/2024/01/0602978_ERR3702SpecSheet_RevH_7.11.23.pdf |
| ESS1152 softener | https://newstaging.ecowater.com/wp-content/uploads/2024/01/0602982_ESS1152SpecSheet.pdf | `ecowater-water-softener-cost`, `ecowater-water-softener-review` | 404 | http://web.archive.org/web/20260613182526/https://newstaging.ecowater.com/wp-content/uploads/2024/01/0602982_ESS1152SpecSheet.pdf |

The archive copy for the ECR3702 sheet is the 2024 snapshot of the public URL; the archive holds no snapshot of its staging URL. Its bytes are the same as the live staging file.
