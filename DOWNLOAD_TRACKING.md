# Dataset download tracking

The Flagship Series page shows combined file-download counts for the current published release of each registered member; individual dataset and permanent version pages show counts for their selected release's registered files. The catalog shows a compact current-release series total. New releases use new assets and fresh counters; archived versions retain their own historical counts. Counts come from GitHub's release-asset `download_count`; no new account, paid analytics plan, database, or API key is needed for this public repository. The planned number of datasets (eight) is separate from the number of release assets or downloads.

## Current dataset release

The first member is **U.S.–China Official Contacts: Trump’s First Administration (2017–2021)** by **Michael C. Rhind-Tutt**, published by **China79 Initiative**. Release **2.0.0** is dated **2026-10-23** and licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[View the release on GitHub](https://github.com/LittleTianKong/china79-site/releases/tag/us-china-engagement-trump1-v2.0.0). The published data assets are:

- `us-china-engagement-data-trump1-v2.0.0.csv`
- `us-china-engagement-data-trump1-v2.0.0.xlsx`
- `us-china-engagement-data-trump1-v2.0.0.zip`

Version 2.0.0 contains 1,500 documented contact records across 22 fields and 32,976 populated data cells, all records included in the total. Its December 8, 2026 cleanup removes cell comments (notes) and makes Not reported text black without underlining, preserving all source cell values and four workbook sheets. The source already omitted the separate Verification Notes column before cleanup. Codebook text retains internal revision 2.2.2 and legacy field references; the current Master header defines the 22-field layout, while public release and citation remain 2.0.0. IDs run consecutively to 1500; the ZIP retains `us-china-engagement-id-crosswalk-trump1-20261208.csv` for the earlier December 8 ID changes, and the audit retains its historical IDs. Public release tag and canonical URLs remain unchanged. Version 1.0.0 retains its original 745/719/26 metadata and historical counters. Seven further datasets remain planned.

For the December 8 cleanup replacements, `lib/dataset-download-history.ts` registers current CSV asset `852406634`, XLSX asset `852406584`, and ZIP asset `852406823` before replacement, preserving every previously registered predecessor. CSV is replaced because the current source has 22 fields rather than the preceding file's 23. Keep all predecessor assets under unique history names so every current file continues to include their live download counts. Do not freeze totals at a saved baseline or delete retained assets.

The page exposes direct links from the confirmed release metadata even while GitHub statistics are loading, unavailable, or cached before the release. In those states, file availability stays visible and download counts are not fabricated. The [version archive](https://china79.org/data/us-china-engagement/trump-first-administration/versions) also lists every registered release with permanent version pages, citations, notes, counts, and direct file links, independently of the statistics API.

## Publishing later datasets and versions

The flagship series and its first member are configured in `lib/datasets.ts`:

- Repository: `LittleTianKong/china79-site`
- Series release tag prefix: `us-china-engagement-`
- Series data-file prefix: `us-china-engagement-data-`
- First dataset release tag prefix: `us-china-engagement-trump1-v`
- First dataset data-file prefix: `us-china-engagement-data-trump1-`

For a later release, follow the full workflow in [DATASET_RELEASES.md](./DATASET_RELEASES.md):

1. Create a **new** [GitHub Release](https://github.com/LittleTianKong/china79-site/releases/new) with the member's unique tag prefix and its new version. Do not reuse or replace the existing `us-china-engagement-trump1-v1.0.0` release, its tag, or its assets.
2. Attach actual data files using the registered member's data-file prefix and the new version number. Include the codebook, license, and counting guidance with the release; methodology files without the data prefix are not counted as dataset downloads.
3. Publish a stable public release and verify its file URLs and contents. Drafts and prereleases are excluded from statistics.
4. Prepend a complete published version snapshot to the member's `releases` list in `lib/datasets.ts`, including its permanent site path, actual publication date, counts, bilingual notes, and version-specific citation. The first snapshot automatically becomes the current `release`. Preserve all earlier snapshots and their immutable per-version pages.
5. Check and deploy the updated site. The current page and archive use explicitly registered metadata; GitHub uploads are not imported into those pages automatically. Series statistics discover matching public files after the cache refresh; version pages filter those statistics to their registered files. The site checks GitHub about every five minutes. GitHub can take additional time to report downloads, so a successful download does not necessarily change the displayed count immediately.

Register only actual confirmed public files in the release metadata. Do not create placeholder releases or fabricated datasets to populate counters.

To add another member, add its metadata to the series' `members` array, give it unique tag and asset prefixes under the series prefixes above, and use `<DatasetDownloads slug="the-dataset-slug" />` on its page. The read-only endpoint accepts registered series and member slugs. Use `kind="series"` on the series counter; the same component with `compact` shows the catalog total.

## What is counted

- Download counts for matching uploaded dataset assets in stable public releases; series/catalog endpoints select only current registered release tags, while member endpoints retain the history used by individual version pages.
- Supported extensions: CSV, TSV, XLSX, JSON, Parquet, ZIP, DTA, SAV, RDS.
- Downloads directly from GitHub are included too.
- For authorized in-place replacements within a release, each current file's count includes the live counters of its explicitly registered, retained predecessor assets. Those predecessors are not displayed as additional downloadable rows.
- Page visits, email access inquiries, citation copies, documentation files without the data prefix, and GitHub's generated source archives are excluded.

These are file-download counts reported by GitHub. They can include repeat downloads and automated traffic; they do not measure unique people or prove a completed local save. Deleting or replacing release assets can remove or reset their counts. Keep old assets to retain the release history. Files hosted elsewhere are not included.

No releases means **not released**, rather than a fabricated zero. A published file with no downloads legitimately shows zero. If GitHub is unavailable, the site shows an unavailable state and keeps the dataset page usable.

## In-place replacements without resetting counts

GitHub assigns a new asset ID and counter when file contents are replaced. `lib/dataset-download-history.ts` maps retained asset IDs to a repository, release tag, and canonical filename. `summarizeDownloads` adds their live counters to the current file once, including downloads made after the replacement. This is based on GitHub counts, not a fixed offset or estimated baseline.

1. Save a fresh release snapshot with asset IDs, counts, names, and digests. Register the current IDs in the history configuration and **deploy that code before swapping files**. While an ID is still canonical, it is counted only once.
2. Upload and verify replacements under pending names outside the dataset filename prefix. Rename each original to a unique history name, retaining its extension and immutable ID, then promote the replacement to the canonical name. Re-read state after timeouts before retrying or rolling back.
3. **Keep registered predecessor assets; never run deletion cleanup on them.** Verify the canonical files and cumulative totals after the provider cache refresh. Missing expected history or canonical assets produces an unavailable state instead of a reduced total.
4. For rollback after the replacement has received downloads, first register its ID as history and deploy that mapping, then restore the earlier file's canonical name. This preserves both counters. Keep prior version releases unchanged.

## Implementation and checks

The read-only endpoints include `/api/downloads/us-china-engagement` for the series and `/api/downloads/us-china-engagement-trump1` for the first dataset. They validate catalog slugs, paginate release history, and never increment a counter on page view. A single shared provider-fetch cache revalidates after 300 seconds; the API response is dynamic and uses `Cache-Control: no-store` so a second route/CDN cache cannot extend that delay. `checkedAt` comes from GitHub's response date (the oldest page when paginated), or is null if a timestamp is missing. Reading the cache never stamps an old total with the current time. The visible refresh control reads the latest shared snapshot; it does not bypass GitHub reporting or the five-minute shared cache. Download links point directly to GitHub release assets; no file proxy or browser tracking cookie is added.

Run `node --test tests/dataset-downloads.test.cjs`. Tests use fixtures and mock requests only; they do not publish releases or download files.

GitHub reference: [Release asset API and download counts](https://docs.github.com/en/rest/releases/assets).
