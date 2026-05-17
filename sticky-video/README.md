# WPJ Sticky Video

**Version:** 1.0.10
**Author:** WPJohnny

## Description

Display video embeds (e.g. YouTube/Vimeo) in a small "sticky" video player, fixed to page corner during scroll. Allowing visitors to watch/listen to videos while scrolling down the page. Increasing site engagement time and overall user experience.

FREE version is powerful enough for anyone, while Sticky Video PRO has extra features and customizations for more demanding sites. Built by WPJohnny, you know this plugin is clean-coded, ultra-lightweight, and fast performance.

## How It Works
Add any YouTube or Vimeo embed to your page/post. As the visitor scrolls past the video, it automatically "sticks" to a corner of the screen — so they can keep watching while browsing the rest of your content.

## FREE Features

- **YT/Vimeo compatible** - automatically detects YouTube & Vimeo embedded videos.
- **Customizable** - adjust default sticky player size & position for all screen sizes (desktop, tablet, mobile).
- **Auto Play** - choose whether sticky videos play immediately on page load. (Sound starts muted for browser compatibility).
- **Closeable** - users can X-close the sticky video player.
- **Fast Performance** - ultra-lightweight (\~11.9kb total CSS/JS) only loads on pages with video embeds. Option to unload plugin CSS and manually enqueue in theme CSS.

## PRO Features

- **Multiple Videos** - allow multiple videos per page in sticky position (via slideshow layout & dot/arrow navigation), FREE version only allows 1st video embed on each page.
- **Visitor Resize** - visitors can resize sticky video player.
- **Visitor Reposition** - visitors can reposition sticky video.
- **Theme options** - choose custom colors for sticky video player border & icons.
- **Additional networks** - support more video networks (Daily Motion, Wistia, Facebook, X/Twitter, TikTok, HTML 5).
Upgrade to <a href="https://wpjohnny.com/downloads/wpj-sticky-video-pro/">WPJ Sticky Video Pro</a>

## Installation

1. Install easily from your dashboard Add Plugins page or manually download the plugin and upload the extracted archive to the `/wp-content/plugins/` directory.
2. Activate the plugin through the "Plugins" page in Dashboard.
3. Configure settings in Dashboard under Settings → Sticky Video.
4. Add YouTube or Vimeo videos to your posts/pages.
5. Videos will automatically become sticky when users scroll past them.

## Supported Video Platforms (FREE)

- ✅ YouTube
- ✅ Vimeo
- ✅ Generic video embeds (iframe-based)
- ✅ WordPress video blocks

## Technical Details
### Before (v1.0):
	Page Load → Scripts Load (ALL pages) → JavaScript checks for videos

### After (v1.0 - FREE):
	Page Load → PHP checks content → Videos found? → YES: Load scripts / NO: Skip

**Result:** Faster page loads, better performance, lower resource usage!

### Conditional Loading Logic
The plugin checks post content for:
- YouTube URLs (youtube.com, youtu.be, youtube-nocookie.com)
- Vimeo URLs (vimeo.com)
- Generic iframe embeds containing "embed" or "video"
- WordPress video blocks (wp-block-embed, wp-block-video)

For singular pages (posts, pages, and other single post types), scripts only load if videos are detected in the main content.
Archive, category, tag, search, and blog index listings do not load the sticky scripts by default.

## Changelog

### Version 1.0.10 (2026-05-11)

- Update plugin name, description.
- Do not enqueue on archive/category listing templates by default.
- Install note: avoid double-nested folders in the zip so WordPress finds `sticky-video.php` correctly.

### Version 1.0.9 (2026-04-29)

- WordPress.org review hardening: `wpjsv_` prefixed options, script/style handles, localized `wpjsv_css_prop`, nonces + POST sanitization, escaped CSS preview output.

### Version 1.0.8 (2026-04-14)
- ✨ NEW: Conditional loading - scripts only load when videos present
- ✨ NEW: Timing optimization - server-side detection
- 🚀 IMPROVED: Performance optimization for faster page loads
- 🧹 CLEANED: Removed deprecated code
- 📝 UPDATED: Version numbering and documentation

### Version 1.0.0
- Initial release
- Basic sticky video functionality
- Responsive settings
- Admin panel

## Support

For support, feature requests, or bug reports:
- Visit: https://wpjohnny.com/sticky-video
- Contact: WPJohnny

## License

This plugin is licensed under the GPL v2 or later.

---

**Developed by WPJohnny** | [wpjohnny.com][1]

[1]:	https://wpjohnny.com