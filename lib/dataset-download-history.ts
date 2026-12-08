export type DownloadAssetHistory = {
  owner: string;
  repository: string;
  releaseTag: string;
  canonicalName: string;
  assetIds: readonly number[];
};

// In-place formatting updates keep earlier GitHub assets under distinct names.
// Their immutable IDs retain their live download counters. Fold those counters
// into the current file without displaying the retained files as new downloads.
// Add an ID before replacing its canonical file; while it is still canonical,
// summarizeDownloads counts it once. Never delete a registered historical asset.
export const downloadAssetHistory: readonly DownloadAssetHistory[] = [
  {
    owner: "LittleTianKong",
    repository: "china79-site",
    releaseTag: "us-china-engagement-trump1-v2.0.0",
    canonicalName: "us-china-engagement-data-trump1-v2.0.0.csv",
    assetIds: [838665466, 852406634],
  },
  {
    owner: "LittleTianKong",
    repository: "china79-site",
    releaseTag: "us-china-engagement-trump1-v2.0.0",
    canonicalName: "us-china-engagement-data-trump1-v2.0.0.xlsx",
    assetIds: [838665497, 839126656, 839171311, 852406584, 852591451],
  },
  {
    owner: "LittleTianKong",
    repository: "china79-site",
    releaseTag: "us-china-engagement-trump1-v2.0.0",
    canonicalName: "us-china-engagement-data-trump1-v2.0.0.zip",
    assetIds: [838665522, 839126681, 839171339, 852406823, 852591559],
  },
];
