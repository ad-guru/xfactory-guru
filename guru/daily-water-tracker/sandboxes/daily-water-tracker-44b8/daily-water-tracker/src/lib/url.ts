const MOUNT = /^.*?\/(?:sandboxes|deployments|projects)\/[^/]+\/app(?:\/\d+)?(?=\/|$)/;

export function apiUrl(path: string): URL {
  const match = window.location.pathname.match(MOUNT);
  return new URL(path.replace(/^\/+/, ""), window.location.origin + (match ? `${match[0]}/` : "/"));
}
