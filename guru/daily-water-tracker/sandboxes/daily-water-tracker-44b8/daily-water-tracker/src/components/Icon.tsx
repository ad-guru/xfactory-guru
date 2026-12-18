const paths = {
  drop: "M12 3c2.9 4 6 7.5 6 11a6 6 0 0 1-12 0c0-3.5 3.1-7 6-11Z",
  plus: "M12 5v14M5 12h14",
  chart: "M3 4v16h18M7 14l4-4 4 3 5-6",
  history: "M3 12a9 9 0 1 1 3 6.7M3 6v6h6m3-5v5l3 2",
  trash: "M4 7h16M9 7V4h6v3m3 0-1 13H7L6 7m4 4v5m4-5v5",
};

export function Icon({ name, size = 20 }: { name: keyof typeof paths; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg>;
}
