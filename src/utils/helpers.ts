export function resolveAssetPath(url?: string): string {
  if (!url) return '/img/destinations/sigiriya-rock-fortress.jpg';
  if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('//') || url.startsWith('data:')) {
    return url;
  }
  const clean = url.replace(/^\/+/, '');
  return `/${clean}`;
}

export function formatDistrictName(nameOrId?: string): string {
  if (!nameOrId) return '';
  if (nameOrId.toLowerCase().includes('district')) {
    return nameOrId;
  }
  const formatted = nameOrId
    .split('-')
    .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
    .join(' ');
  return `${formatted} District`;
}

export function formatProvinceName(id?: string): string {
  if (!id) return '';
  return id
    .split('-')
    .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
    .join(' ');
}
