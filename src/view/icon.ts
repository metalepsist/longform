export const ICON_NAME = "longform";

// Drawn on a 24x24 grid like Obsidian's own Lucide icons, then scaled up because
// addIcon() puts the content in a 100x100 viewBox. There is deliberately no
// stroke-width: it is inherited from Obsidian's `--icon-stroke`, so the icon
// keeps the same line weight as its neighbors in any theme.
export const ICON_SVG =
  '<g transform="scale(4.16667)" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">' +
  '<path d="M12 21V8c1.7-2.2 3.7-3.9 6-5v9.5c-2.3 1-4.3 2.5-6 4.5"/>' +
  '<path d="M12 8C9.5 6.7 6.5 6.2 3 6.6a1 1 0 0 0-1 1V19a1 1 0 0 0 1 1c3.5-.3 6.5 0 9 1 2.5-1 5.5-1.3 9-1a1 1 0 0 0 1-1V7"/>' +
  "</g>";
