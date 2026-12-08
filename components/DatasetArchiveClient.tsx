"use client";

import Link from "next/link";
import { Fragment } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { trumpFirstAdministrationDataset as dataset } from "@/lib/datasets";
import styles from "./DatasetArchiveClient.module.css";

const copy = {
  en: {
    back: "Back to the dataset",
    label: "Release archive",
    title: "Every version, kept available.",
    description: "Download a specific published version of this dataset, review its release notes, and use its permanent page when citing it. Previous versions remain accessible when a new version is published.",
    firstRelease: "This is the first published version. Future releases will appear here alongside the earlier versions.",
    version: "Version",
    current: "Current",
    archived: "Archived",
    published: "Published",
    updated: "Files updated",
    retained: "Records retained",
    included: "Included in counts",
    excluded: "Excluded records",
    view: "View version & citation",
    download: "Download",
    github: "View release on GitHub",
    license: "License",
    releases: "Published versions",
    excel: "Download full spreadsheet (.xlsx)",
    csv: "CSV — data only",
    codebook: "Download codebook (.csv)",
    csvCodebookHelp: "Use the CSV with its accompanying codebook for field definitions and counting rules. The complete package includes both files.",
    zip: "Complete package (.zip)",
    workbookHelp: "Includes Master data and Codebook; formatted for Excel.",
    csvHelp: "CSV contains one data table, with no formatting or Codebook tab.",
  },
  zh: {
    back: "返回数据集",
    label: "历史版本",
    title: "每个版本，持续可查。",
    description: "下载此数据集的指定已发布版本，查看版本说明，并在引用时使用该版本的永久页面。新版本发布后，先前版本仍可访问。",
    firstRelease: "目前为首个已发布版本。后续版本将在此列出，先前版本也会保留。",
    version: "版本",
    current: "当前版本",
    archived: "历史版本",
    published: "发布日期",
    updated: "文件更新日期",
    retained: "保留记录",
    included: "计入统计",
    excluded: "未计入统计",
    view: "查看版本及引文",
    download: "下载",
    github: "在 GitHub 查看此版本",
    license: "许可协议",
    releases: "已发布版本",
    excel: "下载完整工作簿（.xlsx）",
    csv: "CSV — 仅数据",
    codebook: "下载编码手册（.csv）",
    csvCodebookHelp: "使用 CSV 时，请同时参阅配套编码手册中的字段定义和计数规则。完整文件包包含这两个文件。",
    zip: "完整文件包（.zip）",
    workbookHelp: "包含 Master 数据表和 Codebook 编码手册；保留适合 Excel 阅读的格式。",
    csvHelp: "CSV 仅包含一张数据表，不保留格式，也没有 Codebook 工作表。",
  },
} as const;

export default function DatasetArchiveClient() {
  const { language } = useLanguage();
  const t = copy[language];
  const number = new Intl.NumberFormat(language === "zh" ? "zh-CN" : "en-US");

  return (
    <div className={`dataset-detail-page ${styles.page}`}>
      <div className="container dataset-breadcrumb">
        <Link href={dataset.path}><span aria-hidden="true">←</span>{t.back}</Link>
      </div>
      <section className={`container ${styles.intro}`} aria-labelledby="archive-title">
        <div className="kicker">{t.label}</div>
        <h1 id="archive-title">{t.title}</h1>
        <p className={styles.datasetTitle}>{dataset.title[language]}</p>
        <p className={styles.description}>{t.description}</p>
        {dataset.releases.length === 1 && <p className={styles.firstRelease}>{t.firstRelease}</p>}
      </section>
      <section className={`container ${styles.releases}`} aria-label={t.releases}>
        <ol className={styles.list}>
          {dataset.releases.map((release) => {
            const current = release.version === dataset.release.version;
            const workbook = release.files.find((file) => file.format === "XLSX");
            return (
              <li key={release.version}>
                <article className={styles.card} aria-labelledby={`release-${release.version}`}>
                  <div className={styles.heading}>
                    <h2 id={`release-${release.version}`}><Link href={release.path}>{t.version} {release.version}</Link></h2>
                    <span className={`${styles.badge} ${current ? styles.current : styles.archived}`}>{current ? t.current : t.archived}</span>
                  </div>
                  <p className={styles.meta}>
                    <span>{t.published}: <time dateTime={release.date}>{release.date}</time></span>
                    {release.updated && <span>{t.updated}: <time dateTime={release.updated}>{release.updated}</time></span>}
                    <span>{t.license}: <a href={release.license}>CC BY 4.0</a></span>
                  </p>
                  <p className={styles.notes}>{release.notes[language]}</p>
                  <dl className={styles.counts}>
                    <div><dt>{t.retained}</dt><dd>{number.format(release.retainedRecords)}</dd></div>
                    <div><dt>{t.included}</dt><dd>{number.format(release.includedRecords)}</dd></div>
                    <div><dt>{t.excluded}</dt><dd>{number.format(release.excludedRecords)}</dd></div>
                  </dl>
                  {workbook && <div className={styles.workbook}>
                    <a className="primary-link" href={workbook.url}>{t.excel}<span aria-hidden="true"> ↓</span></a>
                    <p className={styles.formatHelp}>{t.workbookHelp}</p>
                  </div>}
                  <div className={styles.actions}>
                    <div className={styles.files}>
                      {release.files.filter((file) => file !== workbook).map((file) => <Fragment key={file.name}>
                        <a href={file.url}>{file.format === "CSV" ? t.csv : file.format === "ZIP" ? t.zip : `${t.download} ${file.format}`}<span aria-hidden="true"> ↓</span></a>
                        {file.format === "CSV" && release.codebook && <a href={release.codebook.url}>{t.codebook}<span aria-hidden="true"> ↓</span></a>}
                      </Fragment>)}
                    </div>
                  </div>
                  {release.files.some((file) => file.format === "CSV") && <p className={styles.formatHelp}>{release.codebook ? t.csvCodebookHelp : t.csvHelp}</p>}
                  <div className={styles.actions}>
                    <Link className={styles.permalink} href={release.path}>{t.view}<span aria-hidden="true"> →</span></Link>
                  </div>
                  <a className={styles.github} href={release.url}>{t.github}<span aria-hidden="true"> ↗</span></a>
                </article>
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
}
