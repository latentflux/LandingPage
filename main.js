(() => {
  const ACCENT = "#5daae7";
  const canvas = document.getElementById("starfield");
  const ctx = canvas.getContext("2d", { alpha: true });
  const glow = document.getElementById("cursor-glow");

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);
  let raf;
  const velocity = { vx: 0, vy: 0 };
  let stars = [];

  function resetStars() {
    const count = Math.min(300, Math.floor((width * height) / 6000));
    const hue = 205; // near #5daae7
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      z: 0.2 + Math.random() * 0.8,
      r: Math.random() * 1.2 + 0.3,
      h: hue + (Math.random() - 0.5) * 8,
    }));
  }

  function onResize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    resetStars();
  }

  function onMove(e) {
    const x = e.clientX / width - 0.5;
    const y = e.clientY / height - 0.5;
    velocity.vx = x * 0.6;
    velocity.vy = y * 0.6;
    glow.style.left = `${e.clientX}px`;
    glow.style.top = `${e.clientY}px`;
    const spotlight = document.getElementById('spotlight');
    if (spotlight) {
      spotlight.style.background = `radial-gradient(180px 180px at ${e.clientX}px ${e.clientY}px, rgba(255,255,255,0.08), rgba(0,0,0,0) 60%)`;
    }
  }

  function tick() {
    const { vx, vy } = velocity;
    ctx.clearRect(0, 0, width, height);
    for (const s of stars) {
      s.x += vx * s.z * 2;
      s.y += vy * s.z * 2;
      if (s.x < 0) s.x += width;
      if (s.x > width) s.x -= width;
      if (s.y < 0) s.y += height;
      if (s.y > height) s.y -= height;

      const alpha = 0.4 + s.z * 0.6;
      ctx.beginPath();
      ctx.fillStyle = `hsla(${s.h}, 80%, 70%, ${alpha})`;
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    raf = requestAnimationFrame(tick);
  }

  window.addEventListener("resize", onResize);
  window.addEventListener("mousemove", onMove, { passive: true });
  window.addEventListener("touchmove", (e) => {
    const t = e.touches[0];
    if (!t) return;
    onMove({ clientX: t.clientX, clientY: t.clientY });
  }, { passive: true });
  resetStars();
  tick();

  // island compress on scroll
  const island = document.getElementById("dynamic-island");
  const onScroll = () => {
    island.style.height = window.scrollY > 12 ? "40px" : "48px";
  };
  window.addEventListener("scroll", onScroll, { passive: true });

  // Waitlist form handling
  const form = document.getElementById("waitlist-form");
  const status = document.getElementById("waitlist-status");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    if (!data.name || !data.email) {
      status.textContent = "Please enter your name and a valid email.";
      return;
    }
    status.textContent = "Joining…";
    try {
      // Demo-only: simulate success and store locally
      const list = JSON.parse(localStorage.getItem("adflow_waitlist") || "[]");
      list.push({ ...data, ts: Date.now() });
      localStorage.setItem("adflow_waitlist", JSON.stringify(list));
      status.textContent = "You’re on the list! We’ll be in touch soon.";
      form.reset();
    } catch (err) {
      status.textContent = "Something went wrong. Please try again.";
    }
  });

  // year
  document.getElementById("year").textContent = String(new Date().getFullYear());
})();


