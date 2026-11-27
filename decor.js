(() => {
  const shell = document.querySelector(".myfeed-shell");
  const column = shell?.querySelector(".myfeed-public-header");
  if (!column) {
    console.error("Background decoration requires the MyFeed shell.");
    return;
  }

  const headerImage = new Image();
  headerImage.onload = () => column.classList.add("myfeed-public-header--image-loaded");
  headerImage.onerror = () => console.error("Could not load the MyFeed header image.");
  headerImage.src = "/assets/theme/header.webp";

  let sequence = 0;
  let decor;

  function hash(seed, index, kind) {
    return (Math.imul(seed, 0x9e3779b9) +
      Math.imul(index, 0x85ebca6b) +
      Math.imul(kind, 0xc2b2ae35)) >>> 0;
  }

  function nextTick() {
    sequence = (sequence + 1) >>> 0 || 1;
    let state = (sequence + 0xa5a51234) >>> 0;
    let seed = "";
    for (let i = 0; i < 8; i++) {
      state = (Math.imul(state, 0x9e3779b9) + 0x517cc911) >>> 0;
      seed += (state >>> 24).toString(16).padStart(2, "0");
    }
    let tick = 0;
    for (const char of seed) {
      tick = (Math.imul(tick, 0x9e3779b9) + char.charCodeAt(0)) >>> 0;
    }
    return tick || 1;
  }

  function createDecor() {
    const layer = document.createElement("div");
    layer.className = "theme-decor";
    layer.setAttribute("aria-hidden", "true");
    const markField = document.createElement("div");
    markField.className = "theme-decor__mark-field";

    const items = [];
    for (const [kind, count] of [[0, 7], [1, 6]]) {
      for (let index = 0; index < count; index++) {
        const element = document.createElement("span");
        element.className = kind ? "theme-decor__mark" : "theme-decor__crab";
        if (kind) {
          const image = document.createElement("img");
          image.src = "/assets/theme/rangular-logo.png";
          image.alt = "";
          element.append(image);
        } else {
          element.textContent = "🦀";
        }
        if (index % 2 === 0) {
          element.style.animationDelay = kind ? "-2.4s" : "-1.4s";
        }
        if (index % 3 === 2) {
          element.style.animationDuration = kind ? "5.4s" : "4.6s";
        }
        (kind ? markField : layer).append(element);
        items.push({ element, index, kind });
      }
    }
    layer.append(markField);
    document.body.append(layer);
    return { layer, items };
  }

  function positionItems(tick, initial) {
    for (const { element, index, kind } of decor.items) {
      const h = kind && !initial
        ? (Math.imul(tick, 0x9e3779b9) +
          Math.imul(index, 0x517cc911) + 0xc2b2ae35) >>> 0
        : hash(tick, index, kind);
      const x = kind ? ((h >>> (initial ? 3 : 2)) % 86) : h % 86;
      const y = kind ? ((h >>> (initial ? 11 : 10)) % 80) : ((h >>> 8) % 80);
      const rotation = ((h >>> 16) % 80) - 40;
      const scale = kind ? 0.65 + ((h >>> 24) % 35) / 100 : 0.85 + ((h >>> 24) % 30) / 100;
      element.style.left = `${x + 4}%`;
      element.style.top = `${y + 6}%`;
      element.style.transform = `rotate(${rotation}deg) scale(${scale})`;
    }
  }

  decor = createDecor();
  positionItems(0, true);

  document.addEventListener("click", (event) => {
    if (event.target !== document.body && event.target !== document.documentElement && event.target !== shell) {
      return;
    }
    const bounds = column.getBoundingClientRect();
    if (event.clientX >= bounds.left && event.clientX <= bounds.right) {
      return;
    }
    decor.layer.classList.add("theme-decor--shuffle");
    positionItems(nextTick(), false);
  });
})();
