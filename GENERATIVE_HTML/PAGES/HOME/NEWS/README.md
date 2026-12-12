# HOME / NEWS

Remote GoDaddy news/release section. Initial content and styling preserve the supplied 0.9.1 section; this is a migration, not a release-status update. CONTENT.json defines the label, title, status array, paragraphs and buttons. Buttons use position before/after and type appstore/guide. Optional image {url,alt} and footer fields are supported. STYLE.css defines the appearance; ENGINE.js constructs the section safely using textContent. The GoDaddy loader fetches the engine from this directory and mounts it. Changes are visible on reload subject to browser/CDN caching. Only trusted maintainers should write to this directory. No secrets. Verify live rendering before retiring the original embed.

The optional `news` array adds announcement articles beneath the release panel, with label, title, status, intro, heading, features (title and description), and footer. Preserve the distinction between submitted and released versions.
