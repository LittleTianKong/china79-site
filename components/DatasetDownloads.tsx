"use client";

import { Fragment, useEffect, useId, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import type { DatasetDownloadStats } from "@/lib/dataset-downloads";
import type { DatasetRelease } from "@/lib/datasets";
import styles from "./DatasetDownloads.module.css";

const copy = {
  en: {
    label: "Releases & downloads", title: "Follow the data.", total: "File downloads", loading: "Loading download statistics…",
    forthcoming: "Downloads open with the first release.", forthcomingText: "Data files and their download totals will appear here when the dataset is published.",
    seriesForthcomingText: "Data files and download totals will appear here as datasets in the series are released.",
    seriesSummary: "Across the current published release of each dataset in the series", release: "Release",
    currentRelease: "Download version", currentReleaseLink: "View this release on GitHub", refreshing: "Download counts are updating.",
    refreshingText: "The released files are available above. Counts will appear after the next statistics refresh.",
    unavailable: "Download statistics are temporarily unavailable.", retry: "Try again", releases: "View releases on GitHub",
    countDelay: "GitHub-reported counts can lag actual downloads. We check about every 5 minutes; refreshing may reuse a recent check.",
    compactDelay: "GitHub-reported totals; updates can be delayed.", checked: "Last checked", refreshCounts: "Refresh counts",
    method: "How downloads are counted", explanation: "Totals come from GitHub’s counters for the published dataset files listed here. Repeat and automated downloads can be included. These are file-download counts, not unique people or confirmation that a file was saved. GitHub can report a download later than it occurs; a zero count does not mean that a download failed. We check about every five minutes while this page is open and visible.",
    file: "Dataset file", version: "Version", downloads: "Downloads", download: "Download", summary: "Across published dataset files", pending: "Download totals available after release",
    versionSummary: "Files in this version",
    excel: "Download full spreadsheet (.xlsx)", csv: "CSV — data only", zip: "Complete package (.zip)",
    codebook: "Download codebook (.csv)",
    csvCodebookHelp: "Use the CSV with its accompanying codebook for field definitions and counting rules. The complete package includes both files.",
    workbookHelp: "Includes Master data and Codebook; formatted for Excel.",
    csvHelp: "CSV contains one data table, with no formatting or Codebook tab. Choose the full spreadsheet for use in Excel.",
  },
  zh: {
    label: "版本与下载", title: "追踪数据的使用。", total: "文件下载次数", loading: "正在加载下载统计…",
    forthcoming: "首次发布后开放下载。", forthcomingText: "数据集发布后，此处将显示数据文件及其下载次数。",
    seriesForthcomingText: "随着本系列中的数据集逐步发布，此处将显示数据文件及其下载次数。",
    seriesSummary: "本系列各数据集当前发布版本的合计", release: "发布版本",
    currentRelease: "下载版本", currentReleaseLink: "在 GitHub 查看此版本", refreshing: "下载统计正在更新。",
    refreshingText: "您可以通过上方链接下载已发布文件。统计将在下次刷新后显示。",
    unavailable: "下载统计暂时无法获取。", retry: "重试", releases: "在 GitHub 查看发布版本",
    countDelay: "GitHub 提供的计数可能滞后于实际下载。我们约每5分钟检查一次；手动刷新可能仍使用最近一次的检查结果。",
    compactDelay: "计数由 GitHub 提供，更新可能延迟。", checked: "上次检查", refreshCounts: "刷新统计",
    method: "下载次数如何统计", explanation: "统计来自 GitHub 对此处列出的已发布数据文件的下载计数，可能包含重复下载及自动化下载。这是文件下载次数，不代表独立用户人数，也不能确认文件已保存。GitHub 可能延迟记录下载；计数为零并不意味着下载失败。页面打开且处于可见状态时，我们约每5分钟检查一次。",
    file: "数据文件", version: "版本", downloads: "下载次数", download: "下载", summary: "所有已发布数据文件的合计", pending: "发布后将显示下载统计",
    versionSummary: "此版本的数据文件",
    excel: "下载完整工作簿（.xlsx）", csv: "CSV — 仅数据", zip: "完整文件包（.zip）",
    codebook: "下载编码手册（.csv）",
    csvCodebookHelp: "使用 CSV 时，请同时参阅配套编码手册中的字段定义和计数规则。完整文件包包含这两个文件。",
    workbookHelp: "包含 Master 数据表和 Codebook 编码手册；保留适合 Excel 阅读的格式。",
    csvHelp: "CSV 仅包含一张数据表，不保留格式，也没有 Codebook 工作表。使用 Excel 时，请选择完整工作簿。",
  },
};

export default function DatasetDownloads({ slug, compact = false, kind = "dataset", release, releaseTitle }: {
  slug: string;
  compact?: boolean;
  kind?: "dataset" | "series";
  release?: DatasetRelease;
  releaseTitle?: string;
}) {
  const { language } = useLanguage();
  const [allStats, setStats] = useState<DatasetDownloadStats | null>(null);
  const [failed, setFailed] = useState(false);
  const [retry, setRetry] = useState(0);
  const titleId = useId();
  const t = copy[language];
  const workbook = release?.files.find((file) => file.format === "XLSX");
  const number = new Intl.NumberFormat(language === "zh" ? "zh-CN" : "en-US");
  // A version page must never show another release's files or total. Keep its
  // direct downloads available even if the statistics service is unavailable.
  const versionFiles = release && allStats ? allStats.files.filter((file) => file.version === release.version && release.files.some((published) => published.name === file.name)) : [];
  const hasCurrentFiles = release?.files.every((file) => versionFiles.some((counted) => counted.name === file.name)) ?? false;
  const stats = release && kind !== "series" && allStats ? {
    ...allStats,
    files: versionFiles,
    status: versionFiles.length ? "available" : "unreleased",
    total: hasCurrentFiles ? versionFiles.reduce((sum, file) => sum + file.count, 0) : null,
  } : allStats;
  const displayFiles = stats ? [...stats.files].sort((a, b) =>
    Number(b.format === "XLSX") - Number(a.format === "XLSX")) : [];
  const checkedAt = typeof stats?.checkedAt === "string" && !Number.isNaN(Date.parse(stats.checkedAt)) ? stats.checkedAt : null;
  const checkedLabel = checkedAt ? new Intl.DateTimeFormat(language === "zh" ? "zh-CN" : "en-US", { dateStyle: "medium", timeStyle: "short" }).format(new Date(checkedAt)) : null;

  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    const timeout = setTimeout(() => controller.abort(), 12000);
    setFailed(false);
    setStats(null);
    fetch(`/api/downloads/${encodeURIComponent(slug)}`, { cache: "no-store", signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error("Unavailable");
        const data = await response.json();
        if (!["available", "unreleased"].includes(data.status) || !Array.isArray(data.files)) throw new Error("Invalid statistics");
        if (active) setStats(data);
      })
      .catch(() => { if (active) setFailed(true); })
      .finally(() => clearTimeout(timeout));
    return () => { active = false; clearTimeout(timeout); controller.abort(); };
  }, [slug, retry]);

  useEffect(() => {
    const interval = setInterval(() => {
      if (document.visibilityState === "visible") setRetry((value) => value + 1);
    }, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, [slug]);

  if (compact) return <div className={styles.compact}>
    <svg width="16" height="18" viewBox="0 0 20 22" fill="none" aria-hidden="true"><path d="M10 2v11m-4-4 4 4 4-4M3 15v4h14v-4" stroke="currentColor" strokeWidth="1.5" /></svg>
    <span><span>{failed ? t.unavailable : !stats ? t.loading : stats.total === null ? release ? t.refreshing : t.pending : `${number.format(stats.total)} ${t.downloads.toLowerCase()}`}</span>{stats?.status === "available" && <span className={styles.compactNote}>{t.compactDelay}</span>}</span>
  </div>;

  return <section className={styles.panel} id="downloads" aria-labelledby={titleId}>
    <div className={styles.heading}><div><div className="kicker">{t.label}</div><h2 id={titleId}>{t.title}</h2></div>{stats?.total !== null && stats?.total !== undefined && <div className={styles.total}><strong>{number.format(stats.total)}</strong><span>{t.total}</span></div>}</div>
    {(release || stats?.status === "available") && <div className={styles.freshness}>
      <p>{t.countDelay}</p>
      <div className={styles.refreshRow}>
        {checkedAt && <p>{t.checked}: <time dateTime={checkedAt}>{checkedLabel}</time></p>}
        <button type="button" disabled={!stats && !failed} onClick={() => setRetry((value) => value + 1)}>{t.refreshCounts}<span aria-hidden="true"> ↻</span></button>
      </div>
    </div>}
    {release && <div className={styles.empty}>
      <div>
        <h3>{t.currentRelease} {release.version}</h3>
        {releaseTitle && <p>{releaseTitle}</p>}
        <p><time dateTime={release.date}>{release.date}</time> · <a href={release.license}>CC BY 4.0</a></p>
        {workbook && <>
          <a className={`primary-link ${styles.primaryDownload}`} href={workbook.url}>{t.excel}<span aria-hidden="true"> ↓</span></a>
          <p>{t.workbookHelp}</p>
        </>}
        <div className={styles.secondaryDownloads}>{release.files.filter((file) => file !== workbook).map((file) => <Fragment key={file.name}>
          <a className={styles.releaseLink} href={file.url}>{file.format === "CSV" ? t.csv : file.format === "ZIP" ? t.zip : `${t.download} ${file.format}`}<span aria-hidden="true"> ↓</span></a>
          {file.format === "CSV" && release.codebook && <a className={styles.releaseLink} href={release.codebook.url}>{t.codebook}<span aria-hidden="true"> ↓</span></a>}
        </Fragment>)}</div>
        {release.files.some((file) => file.format === "CSV") && <p>{release.codebook ? t.csvCodebookHelp : t.csvHelp}</p>}
        <a className={styles.releaseLink} href={release.url}>{t.currentReleaseLink}<span aria-hidden="true"> ↗</span></a>
      </div>
    </div>}
    {failed ? <div className={styles.notice} role="status"><p>{t.unavailable}</p><button type="button" onClick={() => setRetry((value) => value + 1)}>{t.retry} →</button></div> : !stats ? <p className={styles.notice} role="status">{t.loading}</p> : stats.status === "unreleased" ? <div className={styles.empty}>
      <div className={styles.icon} aria-hidden="true"><svg width="28" height="30" viewBox="0 0 20 22" fill="none"><path d="M10 2v11m-4-4 4 4 4-4M3 15v4h14v-4" stroke="currentColor" strokeWidth="1.2" /></svg></div><div><h3>{release ? t.refreshing : t.forthcoming}</h3><p>{release ? t.refreshingText : kind === "series" ? t.seriesForthcomingText : t.forthcomingText}</p></div>
    </div> : <>
      <p className={styles.caption}>{kind === "series" ? t.seriesSummary : release ? t.versionSummary : t.summary}</p>
      <div className={styles.tableWrap}><table><caption className={styles.visuallyHidden}>{t.label}</caption><thead><tr><th scope="col">{t.file}</th><th scope="col">{kind === "series" ? t.release : t.version}</th><th scope="col">{t.downloads}</th><th scope="col"><span className={styles.visuallyHidden}>{t.download}</span></th></tr></thead><tbody>{displayFiles.map((file) => <tr key={file.id}><th scope="row"><span className={styles.format}>{file.format}</span><span className={styles.filename}>{file.name}</span></th><td>{file.version}</td><td className={styles.count}>{number.format(file.count)}</td><td><a href={file.url} aria-label={`${t.download}: ${file.name}`}>{t.download}<span aria-hidden="true"> ↓</span></a></td></tr>)}</tbody></table></div>
      <a className={styles.releaseLink} href={stats.releasesUrl}>{t.releases} ↗</a>
    </>}
    <details className={styles.method}><summary>{t.method}</summary><p>{t.explanation}</p></details>
  </section>;
}
