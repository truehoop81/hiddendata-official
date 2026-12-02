/**
 * HiddenData Official Website - Pure Release Notes HTML Renderer
 * DOM-free ES Module shared by Node static SEO builder and browser runtime.
 */

const VALID_PLATFORMS = new Set(["all", "android", "chrome"]);

export function normalizePlatformFilter(rawPlatform) {
  const normalized = typeof rawPlatform === "string" ? rawPlatform.trim().toLowerCase() : "";
  return VALID_PLATFORMS.has(normalized) ? normalized : "all";
}

export function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function filterReleases(releases, platform = "all") {
  if (!Array.isArray(releases)) return [];
  const target = normalizePlatformFilter(platform);
  if (target === "all") return releases;
  return releases.filter((item) => item && item.platform === target);
}

function renderCategoryGroup(items, label, modifierClass) {
  if (!Array.isArray(items) || items.length === 0) return "";
  const listItems = items
    .map((entry) => `<li>${escapeHtml(entry)}</li>`)
    .join("");
  return [
    `<div class="release-cat-group">`,
    `  <span class="release-cat-badge ${modifierClass}">${escapeHtml(label)}</span>`,
    `  <ul class="release-items">${listItems}</ul>`,
    `</div>`,
  ].join("\n");
}

function renderLinks(links, uiDict) {
  if (!Array.isArray(links) || links.length === 0) return "";
  const anchors = links
    .map((link) => {
      const label = (uiDict && uiDict[link.labelKey]) || link.labelKey;
      const attrs = link.external
        ? ' target="_blank" rel="noopener noreferrer"'
        : "";
      return `<a href="${escapeHtml(link.url)}" class="release-action-link"${attrs}>${escapeHtml(label)}</a>`;
    })
    .join("");
  return `<div class="release-card-links">${anchors}</div>`;
}

export function renderReleaseCard(release, uiDict, lang = "en") {
  const dict = uiDict || {};
  const highlights = (release.highlights && (release.highlights[lang] || release.highlights.en)) || {
    title: "",
    added: [],
    improved: [],
    fixed: [],
  };

  const platformLabel = release.platform === "android"
    ? (dict.platformAndroid || "Android")
    : (dict.platformChrome || "Chrome Extension");
  const platformClass = release.platform === "android" ? "platform-android" : "platform-chrome";

  const isBeta = release.channel === "beta";
  const channelLabel = isBeta
    ? (dict.badgeBeta || "Early Access")
    : (dict.badgeStable || "Stable");
  const channelClass = isBeta ? "channel-beta" : "channel-stable";

  const latestBadge = release.isLatest
    ? `<span class="release-latest-badge">${escapeHtml(dict.badgeLatest || "Latest")}</span>`
    : "";

  const versionCodeSuffix = Number.isInteger(release.versionCode)
    ? ` <span class="release-version-code">(Build ${release.versionCode})</span>`
    : "";

  const addedHtml = renderCategoryGroup(highlights.added, dict.catAdded || "Added", "cat-added");
  const improvedHtml = renderCategoryGroup(highlights.improved, dict.catImproved || "Improved", "cat-improved");
  const fixedHtml = renderCategoryGroup(highlights.fixed, dict.catFixed || "Fixed", "cat-fixed");
  const linksHtml = renderLinks(release.links, dict);

  return [
    `<article class="release-card" id="${escapeHtml(release.id)}" data-platform="${escapeHtml(release.platform)}" data-channel="${escapeHtml(release.channel)}">`,
    `  <div class="release-card-header">`,
    `    <div class="release-meta-left">`,
    `      <span class="release-platform-badge ${platformClass}">${escapeHtml(platformLabel)}</span>`,
    `      <span class="release-version">v${escapeHtml(release.version)}${versionCodeSuffix}</span>`,
    `      <span class="release-channel-badge ${channelClass}">${escapeHtml(channelLabel)}</span>`,
    latestBadge ? `      ${latestBadge}` : "",
    `    </div>`,
    `    <time class="release-date" datetime="${escapeHtml(release.releaseDate)}">${escapeHtml(release.releaseDate)}</time>`,
    `  </div>`,
    `  <h2 class="release-card-title">${escapeHtml(highlights.title)}</h2>`,
    `  <div class="release-categories">`,
    addedHtml,
    improvedHtml,
    fixedHtml,
    `  </div>`,
    linksHtml,
    `</article>`,
  ]
    .filter(Boolean)
    .join("\n");
}

export function renderReleaseNotesList(releases, uiDict, lang = "en") {
  const dict = uiDict || {};
  if (!Array.isArray(releases) || releases.length === 0) {
    return `<div class="release-empty">${escapeHtml(dict.rnEmptyMsg || "No releases found for the selected platform.")}</div>`;
  }
  return releases.map((item) => renderReleaseCard(item, dict, lang)).join("\n");
}
