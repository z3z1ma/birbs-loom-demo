import type { BirdOccurrence, CountDatum, OccurrenceAnalytics } from "./types";

const MONTH_LABELS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const SEASON_LABELS = ["Winter", "Spring", "Summer", "Fall"];

export function buildOccurrenceAnalytics(records: BirdOccurrence[], totalMatched: number): OccurrenceAnalytics {
  const speciesCounts = countBy(records, (record) => record.scientificName || "Unknown species");
  const basisCounts = countBy(records, (record) => formatBasis(record.basisOfRecord));
  const datasetCounts = countBy(records, (record) => record.datasetKey ?? "Unknown dataset");
  const issueCounts = countIssueFlags(records);
  const monthCounts = new Map<string, number>(MONTH_LABELS.map((label) => [label, 0]));
  const seasonCounts = new Map<string, number>(SEASON_LABELS.map((label) => [label, 0]));
  let recordsMissingMonth = 0;
  let recordsMissingDataset = 0;

  for (const record of records) {
    if (record.month && record.month >= 1 && record.month <= 12) {
      const label = MONTH_LABELS[record.month - 1];
      monthCounts.set(label, (monthCounts.get(label) ?? 0) + 1);

      const season = seasonFromMonth(record.month);
      seasonCounts.set(season, (seasonCounts.get(season) ?? 0) + 1);
    } else {
      recordsMissingMonth += 1;
    }

    if (!record.datasetKey) {
      recordsMissingDataset += 1;
    }
  }

  const recentObservations = [...records]
    .sort((a, b) => (b.eventDate ?? "").localeCompare(a.eventDate ?? ""))
    .slice(0, 16);
  const mapOccurrences = records
    .filter((record) => record.latitude !== null && record.longitude !== null)
    .map((record) => ({
      key: record.key,
      scientificName: record.scientificName,
      commonName: record.commonName,
      eventDate: record.eventDate,
      latitude: record.latitude as number,
      longitude: record.longitude as number,
      basisOfRecord: record.basisOfRecord,
      issues: record.issues,
    }));

  return {
    recordsLoaded: records.length,
    totalMatched,
    speciesRichness: speciesCounts.filter((item) => item.label !== "Unknown species").length,
    topSpecies: speciesCounts.slice(0, 8),
    monthlyDistribution: Array.from(monthCounts, ([label, count]) => ({ label, count })),
    seasonDistribution: Array.from(seasonCounts, ([label, count]) => ({ label, count })),
    basisOfRecord: basisCounts,
    datasetDistribution: datasetCounts.slice(0, 8),
    issueDistribution: issueCounts.slice(0, 8),
    mapOccurrences,
    recentObservations,
    partialDataNotes: partialDataNotes(records.length, recordsMissingMonth, recordsMissingDataset),
    caveats: [
      "GBIF occurrences are public biodiversity records, not standardized bird abundance estimates.",
      "Analytics are computed from the loaded result window; total matched comes from the upstream GBIF query.",
      "Grouping and table filters below slice only the loaded GBIF sample, not every upstream match.",
      "Museum specimens, human observations, audio-derived observations, and records with data-quality issues may appear together.",
    ],
  };
}

function countBy(records: BirdOccurrence[], getLabel: (record: BirdOccurrence) => string): CountDatum[] {
  const counts = new Map<string, number>();

  for (const record of records) {
    const label = getLabel(record);
    counts.set(label, (counts.get(label) ?? 0) + 1);
  }

  return [...counts]
    .map(([label, count]) => ({ label, count }))
    .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));
}

function formatBasis(value: string | null) {
  if (!value) {
    return "Unknown";
  }

  return value
    .toLowerCase()
    .split("_")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function countIssueFlags(records: BirdOccurrence[]): CountDatum[] {
  const counts = new Map<string, number>();

  for (const record of records) {
    if (record.issues.length === 0) {
      counts.set("No listed issues", (counts.get("No listed issues") ?? 0) + 1);
      continue;
    }

    for (const issue of record.issues) {
      const label = formatIssue(issue);
      counts.set(label, (counts.get(label) ?? 0) + 1);
    }
  }

  return [...counts]
    .map(([label, count]) => ({ label, count }))
    .sort((a, b) => issueSortRank(a.label) - issueSortRank(b.label) || b.count - a.count || a.label.localeCompare(b.label));
}

function seasonFromMonth(month: number) {
  if (month === 12 || month <= 2) {
    return "Winter";
  }

  if (month <= 5) {
    return "Spring";
  }

  if (month <= 8) {
    return "Summer";
  }

  return "Fall";
}

function partialDataNotes(recordsLoaded: number, recordsMissingMonth: number, recordsMissingDataset: number) {
  if (recordsLoaded === 0) {
    return ["No GBIF occurrence records were loaded for this scan."];
  }

  const notes: string[] = [];

  if (recordsMissingMonth > 0) {
    notes.push(`${recordsMissingMonth.toLocaleString()} loaded records lacked a usable event month and are excluded from month and season charts.`);
  }

  if (recordsMissingDataset > 0) {
    notes.push(`${recordsMissingDataset.toLocaleString()} loaded records lacked a GBIF dataset key and are grouped as Unknown dataset.`);
  }

  return notes;
}

function formatIssue(value: string) {
  const label = value
    .toLowerCase()
    .split("_")
    .join(" ");

  return label.charAt(0).toUpperCase() + label.slice(1);
}

function issueSortRank(label: string) {
  return label === "No listed issues" ? -1 : 0;
}
