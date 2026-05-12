"use client";

import { useEffect, useMemo, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { BarList } from "./bar-list";
import { ExpeditionMap } from "./expedition-map";
import type { AnalyticsResponse } from "@/lib/types";

type FormState = {
  lat: string;
  lon: string;
  radiusKm: string;
  from: string;
  to: string;
  limit: string;
};

type LoadState = "idle" | "loading" | "ready" | "error";
type CoordinatePrecision = 3 | 4 | 5;
type AnalyticsGrouping = "month" | "season" | "basis" | "dataset" | "issues";
type RecentFilter = "all" | "human" | "with-issues" | "no-issues";

export function Dashboard() {
  const initialForm = useMemo(() => getDefaultForm(), []);
  const [form, setForm] = useState<FormState>(initialForm);
  const [data, setData] = useState<AnalyticsResponse | null>(null);
  const [loadState, setLoadState] = useState<LoadState>("idle");
  const [error, setError] = useState<string | null>(null);
  const [coordinatePrecision, setCoordinatePrecision] = useState<CoordinatePrecision>(4);
  const [analyticsGrouping, setAnalyticsGrouping] = useState<AnalyticsGrouping>("season");
  const [recentFilter, setRecentFilter] = useState<RecentFilter>("all");
  const [locationStatus, setLocationStatus] = useState<string>("Browser location is optional and stays on this device until you run the briefing.");

  useEffect(() => {
    void runQuery(initialForm);
    // The initial query should run once from the stable default form snapshot.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialForm]);

  async function runQuery(nextForm: FormState) {
    const validationError = validateForm(nextForm);
    if (validationError) {
      setError(validationError);
      setLoadState(data ? "ready" : "error");
      return;
    }

    setLoadState("loading");
    setError(null);

    try {
      const response = await fetch(`/api/analytics?${toSearchParams(nextForm)}`, {
        headers: { Accept: "application/json" },
      });
      const payload = await response.json();

      if (!response.ok) {
        const errors = Array.isArray(payload.errors) ? payload.errors.join(" ") : "Analytics request failed.";
        throw new Error(errors);
      }

      setData(payload as AnalyticsResponse);
      setLoadState("ready");
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Analytics request failed.");
      setLoadState("error");
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void runQuery(form);
  }

  const gbif = data?.gbif;
  const noaa = data?.noaa;
  const groupedAnalytics = groupingData(data, analyticsGrouping);
  const filteredRecentObservations = filterRecentObservations(data, recentFilter);
  const selectedPoint = useMemo(
    () => ({
      latitude: parseCoordinate(form.lat, 31.528),
      longitude: parseCoordinate(form.lon, -110.7754),
      radiusKm: parseCoordinate(form.radiusKm, 25),
    }),
    [form.lat, form.lon, form.radiusKm],
  );

  return (
    <main className="app-shell">
      <section className="hero">
        <div>
          <p className="eyebrow">Expedition planner · Sonoita Creek trip briefing</p>
          <h1>Stage one field outing from the map.</h1>
          <p className="lede">
            A map command center for deciding where to stand, when to arrive, and which bird records deserve attention.
            GBIF occurrence evidence, NOAA daylight/weather context, and Arizona-scoped route boundaries stay visible so
            the briefing helps planning without pretending to be abundance science or safety navigation.
          </p>
          <div className="source-strip" aria-label="Data source posture">
            <span className="pill">GBIF Aves occurrence search</span>
            <span className="pill">NOAA server-side User-Agent</span>
            <span className="pill">iNaturalist planned</span>
            <span className="pill">No API keys required</span>
          </div>
        </div>
        <aside className="field-card" aria-label="Default field site">
          <div>
            <p className="eyebrow">Default expedition anchor</p>
          <h2>Sonoita Creek Preserve, Arizona</h2>
            <p>
              The default run uses the Patagonia-Sonoita Creek Preserve Visitor Center coordinate with a 25 km radius
              and a recent 90-day window. Move the pin, use browser location, or type coordinates to stage another point.
            </p>
          </div>
          <div className="radar-mark" />
        </aside>
      </section>

      <section className="query-panel" aria-label="Trip briefing query controls">
        <div className="panel-heading">
          <div>
            <p className="eyebrow">Briefing controls</p>
            <h2>Selected point and date window</h2>
          </div>
          <span className="sync-badge">Map, pin, and coordinate fields stay synchronized</span>
        </div>
        <form onSubmit={submit}>
          <div className="query-grid">
            <Input label="Latitude" name="lat" type="number" step={coordinateStep(coordinatePrecision)} value={form.lat} onChange={setFormValue} />
            <Input label="Longitude" name="lon" type="number" step={coordinateStep(coordinatePrecision)} value={form.lon} onChange={setFormValue} />
            <Input label="Radius km" name="radiusKm" type="number" step="1" value={form.radiusKm} onChange={setFormValue} />
            <Input label="From" name="from" type="date" value={form.from} onChange={setFormValue} />
            <Input label="To" name="to" type="date" value={form.to} onChange={setFormValue} />
            <div className="query-actions">
              <button className="primary-button" disabled={loadState === "loading"} type="submit">
                {loadState === "loading" ? "Scanning..." : "Run briefing"}
              </button>
            </div>
          </div>
          <div className="picker-tools" aria-label="Point selection fallback controls">
            <button className="secondary-button" type="button" onClick={useBrowserLocation}>
              Use browser location
            </button>
            <fieldset className="precision-control">
              <legend>Coordinate precision</legend>
              {[3, 4, 5].map((precision) => (
                <button
                  aria-pressed={coordinatePrecision === precision}
                  className="precision-button"
                  key={precision}
                  type="button"
                  onClick={() => updateCoordinatePrecision(precision as CoordinatePrecision)}
                >
                  {precision} decimals
                </button>
              ))}
            </fieldset>
          </div>
          <p className="hint" role="status">{locationStatus}</p>
          <p className="hint">
            Coordinates are queried as a bounded area. The MVP limits requests to {form.limit} loaded records to keep
            public APIs responsive; GBIF total matched remains visible separately.
          </p>
        </form>
        {error ? <div className="error-box">{error}</div> : null}
        {data?.warnings.length ? <div className="warning-box">{data.warnings.join(" ")}</div> : null}
      </section>

      {loadState === "idle" || (loadState === "loading" && !data) ? (
        <section className="empty-state">
          <p className="muted">Loading the first public-data scan...</p>
        </section>
      ) : null}

      {data ? (
        <>
          <ExpeditionMap data={data} selected={selectedPoint} onSelectPoint={setSelectedPoint} />
          <section className="briefing-strip" aria-label="Trip briefing summary">
            <article className="briefing-card briefing-card-strong">
              <p className="metric-label">Field window</p>
              <h2>{formatDateRange(data.query.from, data.query.to)}</h2>
              <p>Search center {data.query.latitude.toFixed(4)}, {data.query.longitude.toFixed(4)} across {data.query.radiusKm} km.</p>
            </article>
            <article className="briefing-card">
              <p className="metric-label">Likely scout list</p>
              <h2>{gbif?.topSpecies[0]?.label ?? "No species surfaced"}</h2>
              <p>{gbif?.topSpecies.length ? `${gbif.topSpecies.length} top species from loaded occurrence records.` : "Try another point or wider date window."}</p>
            </article>
            <article className="briefing-card">
              <p className="metric-label">Weather/daylight</p>
              <h2>{forecastLine(noaa ?? null)}</h2>
              <p>{noaa?.relativeLocation ?? "NOAA point metadata unavailable for this run."}</p>
            </article>
          </section>
          {hasPartialSourceIssue(data) ? (
            <section className="state-banner" aria-label="Partial source status">
              <strong>Partial source status.</strong>
              <span>One or more public sources returned a warning or error. Successful sources remain visible below with caveats.</span>
            </section>
          ) : null}
          {gbif && gbif.recordsLoaded === 0 ? (
            <section className="state-banner" aria-label="No GBIF occurrence records loaded">
              <strong>No loaded GBIF records for this scan.</strong>
              <span>Try widening the date window, increasing the radius, or staging a point closer to a known field area.</span>
            </section>
          ) : null}
          <section className="dashboard-grid" aria-label="Trip briefing details">
          <MetricCard
            label="GBIF matched"
            value={gbif?.totalMatched.toLocaleString() ?? "Unavailable"}
            note={`${gbif?.recordsLoaded.toLocaleString() ?? 0} records loaded for local analytics.`}
          />
          <MetricCard
            label="Species richness"
            value={gbif?.speciesRichness.toLocaleString() ?? "Unavailable"}
            note="Distinct scientific species names in the loaded result window."
          />
          <MetricCard
            label="Search radius"
            value={`${data.query.radiusKm} km`}
            note={`${data.query.latitude}, ${data.query.longitude} from ${data.query.from} to ${data.query.to}.`}
          />
          <article className="card span-3 noaa-card">
            <p className="metric-label">NOAA context</p>
            <p className="forecast-line">{forecastLine(noaa ?? null)}</p>
            <p className="metric-note">
              {noaa?.relativeLocation ?? "Location unavailable"}
              {noaa?.timeZone ? ` · ${noaa.timeZone}` : ""}
              {noaa?.radarStation ? ` · Radar ${noaa.radarStation}` : ""}
            </p>
          </article>

          <article className="card span-7">
            <div className="section-title">
              <h2>Likely birds from loaded records</h2>
              <span>Occurrence evidence, not abundance</span>
            </div>
            <BarList data={gbif?.topSpecies ?? []} emptyLabel="No species counts were available." />
          </article>

          <article className="card span-5">
            <div className="section-title">
              <h2>Seasonality signal</h2>
              <span>Event month</span>
            </div>
            <BarList data={gbif?.monthlyDistribution ?? []} emptyLabel="No dated records were available." />
          </article>

          <article className="card span-5">
            <div className="section-title">
              <h2>Basis of record</h2>
              <span>Source mix</span>
            </div>
            <BarList data={gbif?.basisOfRecord ?? []} emptyLabel="No basis-of-record data was available." />
          </article>

          <article className="card span-7">
            <div className="section-title">
              <h2>Loaded-sample grouping</h2>
              <span>{groupingLabel(analyticsGrouping)}</span>
            </div>
            <div className="control-row" aria-label="Analytics grouping controls">
              <Select label="Group loaded records by" name="analyticsGrouping" value={analyticsGrouping} onChange={(value) => setAnalyticsGrouping(value as AnalyticsGrouping)}>
                <option value="season">Season</option>
                <option value="month">Month</option>
                <option value="basis">Basis of record</option>
                <option value="dataset">GBIF dataset key</option>
                <option value="issues">Issue flags</option>
              </Select>
            </div>
            <BarList data={groupedAnalytics} emptyLabel="No loaded records were available for this grouping." />
            {(gbif?.partialDataNotes ?? []).map((note) => (
              <p className="metric-note" key={note}>{note}</p>
            ))}
          </article>

          <article className="card span-5">
            <div className="section-title">
              <h2>Source posture</h2>
              <span>{data.generatedAt.slice(0, 19).replace("T", " ")} UTC</span>
            </div>
            <div className="source-grid">
              {data.sources.map((source) => (
                <div className="source-item" key={source.name}>
                  <strong>{source.name}</strong>
                  <span className={sourceStatusClass(source.status)}>{source.status}</span>
                  <p className="muted">{source.detail}</p>
                </div>
              ))}
            </div>
          </article>

          <article className="card span-12">
            <div className="section-title">
              <h2>Recent records around the staged point</h2>
              <span>Loaded GBIF sample</span>
            </div>
            <div className="control-row" aria-label="Recent record filters">
              <Select label="Filter recent loaded records" name="recentFilter" value={recentFilter} onChange={(value) => setRecentFilter(value as RecentFilter)}>
                <option value="all">All recent loaded records</option>
                <option value="human">Human observations</option>
                <option value="with-issues">Records with listed issues</option>
                <option value="no-issues">Records without listed issues</option>
              </Select>
              <p className="metric-note">Filtering applies only to the {gbif?.recentObservations.length ?? 0} recent loaded records shown here.</p>
            </div>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Species</th>
                    <th>Location</th>
                    <th>Basis</th>
                    <th>License</th>
                    <th>Issues</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRecentObservations.map((record) => (
                    <tr key={record.key}>
                      <td>{record.eventDate ?? "Unknown"}</td>
                      <td>
                        <strong>{record.scientificName}</strong>
                        {record.commonName ? <div className="muted">{record.commonName}</div> : null}
                      </td>
                      <td>{record.locality ?? record.country ?? "Unknown"}</td>
                      <td>{record.basisOfRecord ?? "Unknown"}</td>
                      <td>{record.license ? compactLicense(record.license) : "Unknown"}</td>
                      <td>{record.issues.length ? record.issues.slice(0, 3).join(", ") : "None listed"}</td>
                    </tr>
                  ))}
                  {filteredRecentObservations.length === 0 ? (
                    <tr>
                      <td colSpan={6}>No recent loaded records matched this table filter.</td>
                    </tr>
                  ) : null}
                </tbody>
              </table>
            </div>
          </article>

          <article className="card span-12">
            <div className="section-title">
              <h2>Caveats</h2>
              <span>Do not overclaim</span>
            </div>
            {(gbif?.caveats ?? []).map((caveat) => (
              <p className="metric-note" key={caveat}>
                {caveat}
              </p>
            ))}
          </article>
          </section>
        </>
      ) : null}
    </main>
  );

  function setFormValue(name: keyof FormState, value: string) {
    setForm((current) => ({ ...current, [name]: value }));
  }

  function setSelectedPoint(latitude: number, longitude: number) {
    setForm((current) => ({ ...current, lat: latitude.toFixed(coordinatePrecision), lon: longitude.toFixed(coordinatePrecision) }));
    setLocationStatus("Selected point updated. Run the briefing to refresh public-data results for this coordinate.");
  }

  function updateCoordinatePrecision(nextPrecision: CoordinatePrecision) {
    setCoordinatePrecision(nextPrecision);
    setForm((current) => ({
      ...current,
      lat: formatCoordinate(parseCoordinate(current.lat, selectedPoint.latitude), nextPrecision),
      lon: formatCoordinate(parseCoordinate(current.lon, selectedPoint.longitude), nextPrecision),
    }));
  }

  function useBrowserLocation() {
    if (!("geolocation" in navigator)) {
      setLocationStatus("Browser geolocation is unavailable here. Use the map or coordinate fields instead.");
      return;
    }

    setLocationStatus("Requesting browser location...");
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setSelectedPoint(position.coords.latitude, position.coords.longitude);
        setLocationStatus(`Browser location staged at ${position.coords.latitude.toFixed(coordinatePrecision)}, ${position.coords.longitude.toFixed(coordinatePrecision)}. Run the briefing to query it.`);
      },
      (positionError) => {
        setLocationStatus(`Browser location not used: ${positionError.message}. Use the map or coordinate fields instead.`);
      },
      { enableHighAccuracy: false, maximumAge: 300_000, timeout: 8_000 },
    );
  }
}

function Select({
  children,
  label,
  name,
  value,
  onChange,
}: {
  children: ReactNode;
  label: string;
  name: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="field select-field">
      <label htmlFor={name}>{label}</label>
      <select id={name} name={name} value={value} onChange={(event) => onChange(event.target.value)}>
        {children}
      </select>
    </div>
  );
}

function Input({
  label,
  name,
  value,
  onChange,
  type = "text",
  step,
}: {
  label: string;
  name: keyof FormState;
  value: string;
  onChange: (name: keyof FormState, value: string) => void;
  type?: string;
  step?: string;
}) {
  return (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      <input id={name} name={name} step={step} type={type} value={value} onChange={(event) => onChange(name, event.target.value)} />
    </div>
  );
}

function MetricCard({ label, value, note }: { label: string; value: string; note: string }) {
  return (
    <article className="card span-3">
      <p className="metric-label">{label}</p>
      <p className="metric-value">{value}</p>
      <p className="metric-note">{note}</p>
    </article>
  );
}

function getDefaultForm(): FormState {
  const to = new Date();
  const from = new Date(to);
  from.setDate(from.getDate() - 90);

  return {
    lat: "31.5280",
    lon: "-110.7754",
    radiusKm: "25",
    from: toDateInputValue(from),
    to: toDateInputValue(to),
    limit: "180",
  };
}

function toSearchParams(form: FormState) {
  const params = new URLSearchParams({
    lat: form.lat,
    lon: form.lon,
    radiusKm: form.radiusKm,
    from: form.from,
    to: form.to,
    limit: form.limit,
  });

  return params.toString();
}

function toDateInputValue(date: Date) {
  return date.toISOString().slice(0, 10);
}

function parseCoordinate(value: string, fallback: number) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function validateForm(form: FormState) {
  const latitude = Number(form.lat);
  const longitude = Number(form.lon);
  const radiusKm = Number(form.radiusKm);

  if (!Number.isFinite(latitude) || latitude < -90 || latitude > 90) {
    return "Latitude must be between -90 and 90 before the briefing can run.";
  }

  if (!Number.isFinite(longitude) || longitude < -180 || longitude > 180) {
    return "Longitude must be between -180 and 180 before the briefing can run.";
  }

  if (!Number.isFinite(radiusKm) || radiusKm < 1 || radiusKm > 100) {
    return "Radius must be between 1 and 100 km for this MVP briefing.";
  }

  if (form.from > form.to) {
    return "From date must be before or equal to the to date.";
  }

  return null;
}

function formatCoordinate(value: number, precision: CoordinatePrecision) {
  return value.toFixed(precision);
}

function coordinateStep(precision: CoordinatePrecision) {
  return precision === 3 ? "0.001" : precision === 4 ? "0.0001" : "0.00001";
}

function formatDateRange(from: string, to: string) {
  return `${from} to ${to}`;
}

function hasPartialSourceIssue(data: AnalyticsResponse) {
  return data.sources.some((source) => source.status === "error" || source.status === "warning") || data.warnings.length > 0;
}

function groupingData(data: AnalyticsResponse | null, grouping: AnalyticsGrouping) {
  const gbif = data?.gbif;

  if (!gbif) {
    return [];
  }

  if (grouping === "month") {
    return gbif.monthlyDistribution;
  }

  if (grouping === "basis") {
    return gbif.basisOfRecord;
  }

  if (grouping === "dataset") {
    return gbif.datasetDistribution;
  }

  if (grouping === "issues") {
    return gbif.issueDistribution;
  }

  return gbif.seasonDistribution;
}

function groupingLabel(grouping: AnalyticsGrouping) {
  if (grouping === "month") {
    return "Event month";
  }

  if (grouping === "basis") {
    return "Source mix";
  }

  if (grouping === "dataset") {
    return "Dataset bucket";
  }

  if (grouping === "issues") {
    return "Quality flags";
  }

  return "Planning season";
}

function filterRecentObservations(data: AnalyticsResponse | null, filter: RecentFilter) {
  const records = data?.gbif?.recentObservations ?? [];

  if (filter === "human") {
    return records.filter((record) => record.basisOfRecord === "HUMAN_OBSERVATION");
  }

  if (filter === "with-issues") {
    return records.filter((record) => record.issues.length > 0);
  }

  if (filter === "no-issues") {
    return records.filter((record) => record.issues.length === 0);
  }

  return records;
}

function forecastLine(noaa: AnalyticsResponse["noaa"]) {
  if (!noaa) {
    return "NOAA unavailable";
  }

  if (!noaa.forecast) {
    return "Point located; forecast unavailable";
  }

  const parts = [noaa.forecast.shortForecast, noaa.forecast.temperature, noaa.forecast.windSpeed].filter(Boolean);
  return parts.join(" · ");
}

function sourceStatusClass(status: AnalyticsResponse["sources"][number]["status"]) {
  if (status === "error") {
    return "status-error";
  }

  if (status === "warning" || status === "planned") {
    return "status-warning";
  }

  return "status-ok";
}

function compactLicense(value: string) {
  return value.replace("http://creativecommons.org/licenses/", "CC ").replace("/legalcode", "");
}
