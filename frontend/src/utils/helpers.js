export const DEFAULT_AVATAR =
  'https://icon-library.com/images/no-profile-picture-icon/no-profile-picture-icon-15.jpg';

export function isVideoUrl(url) {
  if (!url) return false;
  return /\.(mp4|mov|webm)(\?|$)/i.test(url) || url.includes('/video/upload/');
}

export function timeAgo(isoString) {
  if (!isoString) return '';
  const date = new Date(isoString);
  const diffMs = Date.now() - date.getTime();
  const diffSec = Math.floor(diffMs / 1000);
  if (diffSec < 60) return 'now';
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin}m`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h`;
  const diffDay = Math.floor(diffHr / 24);
  if (diffDay < 7) return `${diffDay}d`;
  return date.toLocaleDateString();
}
