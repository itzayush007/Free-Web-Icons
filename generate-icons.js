/**
 * Script to scan the directory and generate/update icons.json
 * Run via: node generate-icons.js
 */

const fs = require('fs');
const path = require('path');

const NEW_ICONS = new Set([
  // Arrows & Nav (10)
  'arrow-up.svg', 'arrow-down.svg', 'arrow-left.svg', 'arrow-right.svg', 'arrow-up-right.svg',
  'chevron-down.svg', 'chevron-right.svg', 'refresh-cw.svg', 'menu-bars.svg', 'external-link.svg',
  // Media & Audio (10)
  'play-circle.svg', 'pause-circle.svg', 'volume-high.svg', 'volume-mute.svg', 'camera.svg',
  'video-cam.svg', 'image-gallery.svg', 'microphone.svg', 'music-note.svg', 'headphones.svg',
  // Files & Cloud (10)
  'cloud-upload.svg', 'cloud-download.svg', 'folder-open.svg', 'file-text.svg', 'download-tray.svg',
  'upload-tray.svg', 'database.svg', 'paperclip.svg', 'archive-box.svg', 'trash-bin.svg',
  // Users & Alerts (10)
  'user-circle.svg', 'users-group.svg', 'user-plus.svg', 'bell-ring.svg', 'bell-off.svg',
  'heart-outline.svg', 'star-outline.svg', 'bookmark.svg', 'alert-triangle.svg', 'info-circle.svg',
  // UI, Time & Weather (10)
  'sun-light.svg', 'moon-dark.svg', 'clock-time.svg', 'calendar-date.svg', 'lock-closed.svg',
  'unlock-open.svg', 'eye-visible.svg', 'eye-hidden.svg', 'lightning-bolt.svg', 'rocket-launch.svg'
]);

function formatDisplayName(file) {
  let baseName = file
    .replace(/\.svg$/i, '')
    .replace(/-svgrepo-com/gi, '')
    .replace(/\((\d+)\)/g, ' $1')
    .replace(/terminl/gi, 'terminal');

  return baseName
    .replace(/[-_]+/g, ' ')
    .replace(/([a-zA-Z])(\d+)/g, '$1 $2')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\b\w/g, c => c.toUpperCase());
}

function categorize(file) {
  const lower = file.toLowerCase();

  if (/^(arrow-|chevron-|refresh-cw|menu-bars|external-link)/.test(lower)) {
    return 'Arrows & Nav';
  }
  if (/^(play-circle|pause-circle|volume-|camera|video-cam|image-gallery|microphone|music-note|headphones)/.test(lower)) {
    return 'Media & Audio';
  }
  if (/^(cloud-|folder-|file-text|download-tray|upload-tray|database|paperclip|archive-box|trash-bin)/.test(lower)) {
    return 'Files & Cloud';
  }
  if (/^(user-|users-|bell-|heart-|star-|bookmark|alert-|info-circle)/.test(lower)) {
    return 'Users & Alerts';
  }
  if (/^(sun-light|moon-dark|clock-time|calendar-date|lock-closed|unlock-open|eye-|lightning-bolt|rocket-launch)/.test(lower)) {
    return 'UI & Time';
  }
  if (/discord|github|instagram|linkedin|telegram|twitter|youtube|chrome|facebook|whatsapp|tiktok|reddit/.test(lower)) {
    return 'Social';
  }
  if (/qr|scan|barcode|search-/.test(lower)) {
    return 'Search & QR';
  }
  if (/code-|terminal|terminl|bug-/.test(lower)) {
    return 'Dev & Code';
  }
  if (/location|map-|pin-/.test(lower)) {
    return 'Location & Maps';
  }
  if (/customer-service|help-|mail-|home-|language|share-/.test(lower)) {
    return 'Support & Comm';
  }
  if (/cart-|shop-/.test(lower)) {
    return 'Commerce';
  }
  if (/security|lock|unlock|shield/.test(lower)) {
    return 'Security';
  }
  if (/books|seed|sprout|file-pencil/.test(lower)) {
    return 'Books & Nature';
  }
  if (/setting|gear|config|tool|option|tick-/.test(lower)) {
    return 'System';
  }
  return 'General';
}

function scanIcons(dir = '.') {
  const files = fs.readdirSync(dir);
  const svgIcons = [];

  for (const file of files) {
    if (file.toLowerCase().endsWith('.svg')) {
      const fullPath = path.join(dir, file);
      const stat = fs.statSync(fullPath);

      svgIcons.push({
        filename: file,
        name: formatDisplayName(file),
        size: (stat.size / 1024).toFixed(2) + ' KB',
        category: categorize(file),
        isNew: NEW_ICONS.has(file),
        updatedAt: stat.mtime.toISOString().split('T')[0]
      });
    }
  }

  // Sort new icons first, then alphabetically
  svgIcons.sort((a, b) => {
    if (a.isNew !== b.isNew) return a.isNew ? -1 : 1;
    return a.name.localeCompare(b.name);
  });

  const jsonContent = JSON.stringify(svgIcons, null, 2);
  fs.writeFileSync('icons.json', jsonContent);

  const cats = {};
  for (const icon of svgIcons) {
    cats[icon.category] = (cats[icon.category] || 0) + 1;
  }
  console.log(`Successfully indexed ${svgIcons.length} SVG icon(s) (${svgIcons.filter(i => i.isNew).length} new) into icons.json`);
  console.log('Categories:', cats);
}

scanIcons();
