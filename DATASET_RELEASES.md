# Dataset versions and archive

The Trump dataset has a permanent landing page for its current release and an archive for every published version:

- Current dataset: `/data/us-china-engagement/trump-first-administration`
- All versions: `/data/us-china-engagement/trump-first-administration/versions`
- Version 1.0.0: `/data/us-china-engagement/trump-first-administration/versions/1.0.0`
- Version 2.0.0: `/data/us-china-engagement/trump-first-administration/versions/2.0.0`

The archive includes the current version, **2.0.0**, originally published October 23, 2026 and most recently re-exported from the supplied Google Sheet on December 8, 2026. It contains 1,500 documented contact records, all included in the total. The original release date and citation are preserved; the file-update date is shown separately. Version 1.0.0 remains accessible with its original 745 retained, 719 included, and 26 excluded records. Uploading files to GitHub alone does not change the site's current version or add a version page automatically.

At the owner's explicit request, 35 Record IDs were corrected within the existing 2.0.0 release on October 23, 2026. That correction left all other Master data fields and record counts unchanged. The same release, tag, version number, and file URLs were retained; the files and checksums were refreshed without adding a version or archiving the earlier 2.0.0 files.

The owner explicitly requested another in-place refresh on October 28, 2026 from Google Sheet `1m4vNmYtHUkq6-z6I7KqHMQujrMOdc85IMvsr2cu8mNw`. That export contained 1,500 unique Record IDs and 23 fields, including Verification Status and Verification Notes, with Counting Status removed. All 1,500 records were internally marked Verified and included in the total. There were 19 unresolved contact groups and 7 aggregate records, each counted once, so the total must not be described as 1,500 separately identifiable meetings. The workbook retained hidden Topic Tags, hidden Audit & ID History, notes, validation and formatting. For that October export, Codebook B2 and B3 were normalized from working revision 2.2.2 to public version 2.0.0 and its permanent citation. Master and audit values were not changed during packaging, and the source Google Sheet was not edited. Existing files and hashes were refreshed under the same URLs, without creating another public version.

## December 8 source-sheet re-export and corrections

At the owner's request, the files are re-exported from the same supplied Google Sheet within public release 2.0.0. The earlier December 8 export supplied consecutive IDs `China79-TRUMP-0001`–`China79-TRUMP-1500`, changing 805 IDs while preserving all other Master values and row order. Packaging did not independently renumber the source.

The later December 8 cleanup removes 540 Master date-cell notes and one Codebook cell note, and sets Not reported text to black without underlining. All cell values are preserved from the source immediately before that formatting pass. At that point the source already had no separate Verification Notes column. The current Master therefore has 1,500 records, 22 fields in A:V and 32,976 populated data cells; it retains Verification Status and Notes. The XLSX is published byte-for-byte as exported after the requested source edits, preserving all four sheets and other source formatting.

The subsequent Codebook correction aligns its descriptions with the current 22-field Master table in A:V. It removes the obsolete Verification Notes (W) definition and references to that removed field or deleted cell notes; record-specific qualifications now refer to Notes (O). This correction changes Codebook text only, leaving all Master data, IDs, row order and the data CSV unchanged. Internal working revision 2.2.2 remains distinct from the public release and citation, which remain 2.0.0; the October version-label normalization is not reapplied.

The ZIP retains `us-china-engagement-id-crosswalk-trump1-20261208.csv`, which maps the public IDs before the earlier December 8 export to the current IDs. Audit & ID History retains its historical IDs; use the crosswalk when matching earlier citations.

CSV is exported from the current Master A:V table with the prior source-field line-break normalization and full URLs preserved. The ZIP, release README and checksum manifests accompany the refreshed files. Canonical download URLs remain unchanged, and retained predecessor asset IDs preserve cumulative download totals. Version 1.0.0 is unchanged. December 5 palette changes are not reapplied.

## What a version preserves

On December 5, 2026, the owner requested a fix for long source URLs when opening the CSV in Microsoft Excel. The first formatting pass left the CSV bytes unchanged. The follow-up normalized line breaks in CSV source fields while preserving all records and full source URLs. CSV remains a single data table: it cannot store column widths, row heights, text wrapping or a Codebook tab. That XLSX export received readable date-column widths, text wrapping and row layout, preserving all four sheets: Master, Codebook, Topic Tags, and Audit & ID History. The website makes the full workbook the primary download for Excel, with CSV and the complete ZIP package as secondary options. The ZIP, release README and checksums were refreshed with the files. That formatting update used the same version and file URLs; version 1.0.0 was unchanged.

`lib/datasets.ts` contains published release snapshots in `trumpFirstAdministrationDataset.releases`, newest first. Each snapshot records the version number, publication date, optional file-update date, GitHub tag and release URL, permanent site path, license, exact file URLs, retained/included/excluded record counts, data-field count, English and Chinese release notes, citation, and BibTeX. The dataset's `release` points to the current snapshot. Count data fields from the released Master table's header. Both current version 2.0.0 and version 1.0.0 contain 22 fields, with different schemas; consult each release's header.

The current release also records **32,976 populated data cells**: count non-empty cells across the 1,500 Master records and all 22 fields, excluding the header. Identifiers, notes, and repeated values are included; empty cells are excluded. This measures populated cells, not independent observations. Recalculate this metadata when data changes. Landing and current dataset pages show records alongside populated cells; field count is the fallback for a release without that metric. Releases with exclusions preserve separate retained/included figures.

Per-version pages are immutable publication snapshots: preserve their metadata, counts, citations, and files when publishing a successor. Each has its own canonical URL and version-specific citation. The main dataset URL continues to present the current release. Cite the permanent page for the exact version used in an analysis so that readers can obtain the same data later.

Archive pages render the registered file links directly. Access to earlier versions does not depend on JavaScript download counters or on the GitHub statistics API being available. The data files themselves remain hosted as GitHub Release assets.

The current 2.0.0 release also exposes its existing standalone Codebook CSV next to the data CSV, on the dataset, series, and version pages and in the version archive. Both CSVs are already included in the complete ZIP. Register this documentation under the release's optional `codebook` property, separately from `files`: codebook downloads are not data-file distributions and do not contribute to dataset download totals. The earlier 1.0.0 snapshot is unchanged.

The December 5 colored-dropdown update added conditional cell colors to the eight existing XLSX dropdown fields and named choice ranges on the hidden Topic Tags sheet. It preserved complete labels, data, source links, notes, sheet visibility and layout. Those formatting changes describe that export; the December 8 workbook retains the supplied source's current formatting. XLSX is displayed before CSV. Replacement assets keep their canonical URLs, while prior asset IDs are retained and their live counters are included in the current file totals; see DOWNLOAD_TRACKING.md.

## Publish the next Trump dataset version

1. Prepare the final data files, codebook, methodology, license, and release notes. Choose a new version number, and verify its retained, included, and excluded record counts. Do not change the existing version's files to contain the new data.
2. Create a **new GitHub Release** with tag `us-china-engagement-trump1-vVERSION`, replacing `VERSION` with the new number. Use new asset names such as `us-china-engagement-data-trump1-vVERSION.csv`, `.xlsx`, and `.zip`. Include the codebook, license, and counting guidance in the release package. A draft release can be used while preparing the files.
3. Publish the stable public release and check every intended download URL. Confirm that the CSV, workbook, and complete package contain the intended version and agree with the publication metadata. Drafts and prereleases are excluded from download statistics.
4. Prepend a new complete `DatasetRelease` snapshot to the releases list in `lib/datasets.ts`. Use only confirmed published files. Record the actual publication date, counts, bilingual change notes, and version-specific citation. Point its `path` at the new `/versions/VERSION` page. Keep every earlier snapshot intact.
5. The first snapshot automatically becomes the current `release`; counts, citation, and search metadata follow it. Update any release-specific explanatory copy or documentation. Check that the current page, archive, new version page, and older version pages show the appropriate counts, notes, citations, and file URLs.
6. Run the repository's relevant dataset and search-discovery tests, TypeScript checks, and production build before deploying the site. Verify the deployed archive links and both languages.

For normal updates, create a new release and preserve previous tags, assets, and version pages. An in-place correction to the current release requires an explicit owner instruction, as with the 2.0.0 ID correction above. Keep archived releases intact. GitHub permits owners to alter or delete assets; the site's archive relies on keeping those published releases intact. Deleting or replacing assets can also lose or reset download counts.

## Download totals

Dataset and permanent version pages show counts only for the selected release's registered files. Series and catalog totals include only the current published release of each registered member. A new release starts with new GitHub assets and fresh counters; old assets and their historical counters remain accessible on their version pages. No counter is forcibly zeroed or frozen, and an unavailable statistics response is not displayed as zero. The archive identifies each version separately; it is not a list inferred from the counters. A new version must be registered explicitly even if GitHub already reports its download counts.

See [DOWNLOAD_TRACKING.md](./DOWNLOAD_TRACKING.md) for asset naming, supported formats, counter caching, and the distinction between file downloads and unique visitors.
