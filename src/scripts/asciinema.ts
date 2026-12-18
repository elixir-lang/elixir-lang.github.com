// Self-hosted asciinema players: third-party embeds break under COEP require-corp.
async function mountPlayers() {
  const els = document.querySelectorAll<HTMLElement>(
    "[data-asciinema]:not([data-mounted])",
  );
  if (els.length === 0) return;

  const [{ create }] = await Promise.all([
    import("asciinema-player"),
    import("asciinema-player/dist/bundle/asciinema-player.css"),
  ]);

  for (const el of els) {
    const src = el.dataset.asciinema;
    if (!src) continue;
    el.dataset.mounted = "";
    el.replaceChildren();
    create(src, el, { fit: "width", poster: el.dataset.poster });
  }
}

document.addEventListener("astro:page-load", mountPlayers);
