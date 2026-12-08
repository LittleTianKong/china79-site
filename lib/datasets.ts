export type DatasetRelease = {
  version: string;
  date: string;
  updated?: string;
  tag: string;
  url: string;
  path: string;
  license: string;
  files: readonly { name: string; label: string; format: string; encodingFormat: string; url: string }[];
  codebook?: { name: string; url: string };
  retainedRecords: number;
  includedRecords: number;
  excludedRecords: number;
  fieldCount: number;
  populatedCells?: number;
  notes: { en: string; zh: string };
  citation: string;
  bibtex: string;
};

const trumpDatasetPath = "/data/us-china-engagement/trump-first-administration";

// Published snapshots, newest first. Add a new entry for an update; retain old
// entries and their GitHub assets so version links and citations stay usable.
export const trumpFirstAdministrationReleases: readonly DatasetRelease[] = [
  {
    version: "2.0.0",
    date: "2026-10-23",
    updated: "2026-12-08",
    tag: "us-china-engagement-trump1-v2.0.0",
    url: "https://github.com/LittleTianKong/china79-site/releases/tag/us-china-engagement-trump1-v2.0.0",
    path: `${trumpDatasetPath}/versions/2.0.0`,
    license: "https://creativecommons.org/licenses/by/4.0/",
    retainedRecords: 1500,
    includedRecords: 1500,
    excludedRecords: 0,
    fieldCount: 22,
    populatedCells: 32976,
    codebook: {
      name: "us-china-engagement-codebook-trump1-v2.0.0.csv",
      url: "https://github.com/LittleTianKong/china79-site/releases/download/us-china-engagement-trump1-v2.0.0/us-china-engagement-codebook-trump1-v2.0.0.csv",
    },
    notes: {
      en: "The December 8, 2026 update removes cell comments (notes), makes Not reported text black without underlining, and aligns the Codebook with the current 22-field Master table in A:V. The Codebook directs record-specific qualifications to Notes (O); obsolete Verification Notes (W) and removed cell-note references have been deleted. These formatting and Codebook corrections leave all Master values unchanged: 1,500 documented contact records and 32,976 populated data cells. All four sheets are retained. Record IDs run from China79-TRUMP-0001 to China79-TRUMP-1500; the ZIP retains the crosswalk for 805 IDs changed in the earlier December 8 source refresh. Audit & ID History refers to historical IDs. Internal Codebook revision 2.2.2 is distinct from the public release and citation, which remain 2.0.0. CSV source-field line breaks are normalized with full URLs preserved; the data CSV is unchanged by the Codebook correction. The total includes 19 unresolved contact groups and 7 aggregate records, each counted once; it is not 1,500 separately identifiable meetings. Existing download URLs and cumulative counts are preserved; version 1.0.0 remains unchanged.",
      zh: "2026年12月8日的更新删除单元格批注（备注），将 Not reported 文字统一为黑色且无下划线，并使 Codebook 与当前 Master 的 A:V 共22个字段一致。Codebook 将记录特有的限定说明指向 Notes（O列），删除了已移除的 Verification Notes（W列）定义及对已删除单元格备注的引用。这些格式及 Codebook 修订不改变 Master 的任何单元格值：仍有1,500条有公开资料支持的接触记录及32,976个非空数据单元格，全部四张工作表均保留。记录编号为 China79-TRUMP-0001 至 China79-TRUMP-1500；ZIP 保留12月8日较早一次来源表更新中805个变更编号的新旧对照表。Audit & ID History 使用历史编号。Codebook 内部修订编号仍为2.2.2，与公开发布及引用版本2.0.0相区分。CSV 来源字段中的换行已规范化，完整链接保留；此次 Codebook 修订不改变数据 CSV。总数包含19条分组尚未厘清的接触记录及7条汇总记录，各计一次，并不代表1,500场可单独识别的会晤。现有下载链接和累计下载次数保留；1.0.0版不变。",
    },
    files: [
      { name: "us-china-engagement-data-trump1-v2.0.0.xlsx", label: "Excel workbook", format: "XLSX", encodingFormat: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", url: "https://github.com/LittleTianKong/china79-site/releases/download/us-china-engagement-trump1-v2.0.0/us-china-engagement-data-trump1-v2.0.0.xlsx" },
      { name: "us-china-engagement-data-trump1-v2.0.0.csv", label: "CSV", format: "CSV", encodingFormat: "text/csv", url: "https://github.com/LittleTianKong/china79-site/releases/download/us-china-engagement-trump1-v2.0.0/us-china-engagement-data-trump1-v2.0.0.csv" },
      { name: "us-china-engagement-data-trump1-v2.0.0.zip", label: "Complete package", format: "ZIP", encodingFormat: "application/zip", url: "https://github.com/LittleTianKong/china79-site/releases/download/us-china-engagement-trump1-v2.0.0/us-china-engagement-data-trump1-v2.0.0.zip" },
    ],
    citation: `Rhind-Tutt, Michael C. (2026). U.S.–China Official Contacts: Trump’s First Administration (2017–2021) (Version 2.0.0) [Dataset]. China79 Initiative. https://china79.org${trumpDatasetPath}/versions/2.0.0`,
    bibtex: `@misc{rhindtutt_china79_trump1_v2_0_0,
  author = {Rhind-Tutt, Michael C.},
  title = {{U.S.–China Official Contacts: Trump’s First Administration (2017–2021)}},
  year = {2026},
  version = {2.0.0},
  howpublished = {China79 Initiative},
  note = {Version 2.0.0; dataset; licensed under CC BY 4.0},
  url = {https://china79.org${trumpDatasetPath}/versions/2.0.0}
}`,
  },
  {
    version: "1.0.0",
    date: "2026-10-17",
    tag: "us-china-engagement-trump1-v1.0.0",
    url: "https://github.com/LittleTianKong/china79-site/releases/tag/us-china-engagement-trump1-v1.0.0",
    path: `${trumpDatasetPath}/versions/1.0.0`,
    license: "https://creativecommons.org/licenses/by/4.0/",
    retainedRecords: 745,
    includedRecords: 719,
    excludedRecords: 26,
    fieldCount: 22,
    notes: {
      en: "Initial public release: 745 retained records, including 719 included in the default count and 26 excluded records retained for transparency.",
      zh: "首次公开发布：共保留745条记录，其中719条计入默认统计，另有26条未计入统计但保留供查验。",
    },
    files: [
      { name: "us-china-engagement-data-trump1-v1.0.0.csv", label: "CSV", format: "CSV", encodingFormat: "text/csv", url: "https://github.com/LittleTianKong/china79-site/releases/download/us-china-engagement-trump1-v1.0.0/us-china-engagement-data-trump1-v1.0.0.csv" },
      { name: "us-china-engagement-data-trump1-v1.0.0.xlsx", label: "Excel workbook", format: "XLSX", encodingFormat: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", url: "https://github.com/LittleTianKong/china79-site/releases/download/us-china-engagement-trump1-v1.0.0/us-china-engagement-data-trump1-v1.0.0.xlsx" },
      { name: "us-china-engagement-data-trump1-v1.0.0.zip", label: "Complete package", format: "ZIP", encodingFormat: "application/zip", url: "https://github.com/LittleTianKong/china79-site/releases/download/us-china-engagement-trump1-v1.0.0/us-china-engagement-data-trump1-v1.0.0.zip" },
    ],
    citation: `Rhind-Tutt, Michael C. (2026). U.S.–China Official Contacts: Trump’s First Administration (2017–2021) (Version 1.0.0) [Dataset]. China79 Initiative. https://china79.org${trumpDatasetPath}/versions/1.0.0`,
    bibtex: `@misc{rhindtutt_china79_trump1_v1_0_0,
  author = {Rhind-Tutt, Michael C.},
  title = {{U.S.–China Official Contacts: Trump’s First Administration (2017–2021)}},
  year = {2026},
  version = {1.0.0},
  howpublished = {China79 Initiative},
  note = {Version 1.0.0; dataset; licensed under CC BY 4.0},
  url = {https://china79.org${trumpDatasetPath}/versions/1.0.0}
}`,
  },
];

const currentTrumpRelease = trumpFirstAdministrationReleases[0];

export function getTrumpDatasetRelease(version: string) {
  return trumpFirstAdministrationReleases.find((release) => release.version === version);
}

export const trumpFirstAdministrationDataset = {
  slug: "us-china-engagement-trump1",
  path: trumpDatasetPath,
  url: "https://china79.org/data/us-china-engagement/trump-first-administration",
  author: "Michael C. Rhind-Tutt",
  publisher: "China79 Initiative",
  title: {
    en: "U.S.–China Official Contacts: Trump’s First Administration (2017–2021)",
    zh: "美中官方接触：特朗普第一届政府（2017—2021年）",
  },
  shortTitle: { en: "U.S.–China Official Contacts", zh: "美中官方接触" },
  summary: {
    en: "A curated dataset of publicly documented official U.S.–China contacts and proceedings during Trump’s first administration, from January 20, 2017 through January 20, 2021.",
    zh: "本数据集整理特朗普第一届政府期间（2017年1月20日至2021年1月20日）有公开记录的美中官方接触及相关活动。",
  },
  retainedRecords: currentTrumpRelease.retainedRecords,
  includedRecords: currentTrumpRelease.includedRecords,
  excludedRecords: currentTrumpRelease.excludedRecords,
  fieldCount: currentTrumpRelease.fieldCount,
  populatedCells: currentTrumpRelease.populatedCells,
  downloads: {
    owner: "LittleTianKong",
    repository: "china79-site",
    tagPrefix: "us-china-engagement-trump1-v",
    assetPrefix: "us-china-engagement-data-trump1-",
  },
  releases: trumpFirstAdministrationReleases,
  release: currentTrumpRelease,
  citation: currentTrumpRelease.citation,
  bibtex: currentTrumpRelease.bibtex,
} as const;

export const historicalEngagementDataset = {
  slug: "us-china-engagement",
  path: "/data/us-china-engagement",
  url: "https://china79.org/data/us-china-engagement",
  author: "Michael C. Rhind-Tutt",
  publisher: "China79 Initiative",
  kind: "series",
  datasetCount: 8,
  members: [trumpFirstAdministrationDataset],
  downloads: {
    owner: "LittleTianKong",
    repository: "china79-site",
    tagPrefix: "us-china-engagement-",
    assetPrefix: "us-china-engagement-data-",
  },
  title: { en: "U.S.–China historical engagement", zh: "美中历史接触与对话" },
  summary: {
    en: "Our flagship series is planned to include eight datasets, building toward the most comprehensive freely accessible record of publicly documented official U.S.–China engagements since 1979.",
    zh: "我们的旗舰系列计划收录8个数据集，旨在为1979年以来有公开记录的美中官方接触建立最全面、可免费获取的资料库。",
  },
  citation: "Rhind-Tutt, Michael C. (n.d.). U.S.–China historical engagement [Dataset series in development]. China79 Initiative. https://china79.org/data/us-china-engagement",
  bibtex: `@misc{rhindtutt_china79_engagement,
  author = {Rhind-Tutt, Michael C.},
  title = {{U.S.–China} historical engagement},
  howpublished = {China79 Initiative},
  note = {Series of eight datasets in development},
  url = {https://china79.org/data/us-china-engagement}
}`,
} as const;

export const datasetCatalog = [historicalEngagementDataset] as const;
