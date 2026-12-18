"use client";

import { EntryForm } from "./EntryForm";
import { EntryHistory } from "./EntryHistory";
import { IntakeChart } from "./IntakeChart";
import { useWater } from "./useWater";

export function WaterDashboard() {
  const water = useWater();
  return (
    <main className="shell dashboard">
      <div className="overview-heading">
        <h1>Hydration overview</h1>
        <p className="muted">Log your water intake and compare it with your daily goal.</p>
      </div>
      {water.loadError && <div className="feedback failure" role="alert">{water.loadError}<button className="button" type="button" disabled={!!water.busy} onClick={() => void water.refresh()}>Try again</button></div>}
      {water.actionError && <div className="feedback failure" role="alert">{water.actionError}</div>}
      {water.notice && <div className="feedback success" role="status">{water.notice}</div>}
      <div className="dashboard-grid">
        <EntryForm today={water.today} busy={water.busy} add={water.add} />
        <IntakeChart totals={water.overview?.totals} failed={!!water.loadError} />
      </div>
      <EntryHistory entries={water.overview?.entries} failed={!!water.loadError} busy={water.busy} remove={water.remove} />
    </main>
  );
}
