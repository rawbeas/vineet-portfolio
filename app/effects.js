"use client";
import { useEffect, useRef, useState } from "react";
import { FiCopy, FiCheck, FiPause, FiPlay } from "react-icons/fi";

export function CopyEmail({ email }) {
  const [msg, setMsg] = useState("Copy email");
  const copy = async () => {
    try { await navigator.clipboard.writeText(email); setMsg("Copied"); }
    catch { setMsg("Copy failed"); }
    setTimeout(() => setMsg("Copy email"), 1800);
  };
  return <button className="btn ghost" onClick={copy}>{msg === "Copied" ? <FiCheck /> : <FiCopy />} {msg}</button>;
}

export default function Effects() {
  const canvas = useRef(null), ring = useRef(null), bar = useRef(null), paused = useRef(false);
  const [off, setOff] = useState(false);
  useEffect(() => {
    const root = document.documentElement;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const c = canvas.current, ctx = c.getContext("2d");
    let stars = [], name = [], frame, start = 0, width = 0, dead = false;
    let x = -999, y = -999, rx = -999, ry = -999, grow = 1;
    const size = () => {
      c.width = innerWidth; c.height = innerHeight;
      if (width === innerWidth) return draw();
      width = innerWidth;
      stars = Array.from({ length: Math.min(130, innerWidth / 10) }, () => ({
        x: Math.random() * c.width, y: Math.random() * c.height,
        vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3 }));
      draw();
    };
    const line = (a, b, max, alpha) => {
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d > max) return;
      ctx.strokeStyle = `rgba(150,140,255,${(1 - d / max) * alpha})`;
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
    };
    function draw(now = 0) {
      ctx.clearRect(0, 0, c.width, c.height);
      ctx.fillStyle = "rgba(180,167,255,.6)";
      stars.forEach((s, i) => {
        if (!still && !paused.current) {
          s.x = (s.x + s.vx + c.width) % c.width;
          s.y = (s.y + s.vy + c.height) % c.height;
        }
        ctx.fillRect(s.x, s.y, 2, 2);
        for (let j = i + 1; j < stars.length; j++) line(s, stars[j], 110, 0.18);
        line(s, { x, y }, 170, 0.6);
      });
      if (!name.length) return;
      const t = (now - start) / 1000;
      const k = Math.min(1, Math.max(0, t / 1.7)), e = 1 - Math.pow(1 - k, 3);
      ctx.fillStyle = `rgba(180,167,255,${t < 1.9 ? 0.85 : Math.max(0, 0.85 - (t - 1.9) * 1.6)})`;
      for (const p of name) ctx.fillRect(p.sx + (p.tx - p.sx) * e, p.sy + (p.ty - p.sy) * e, 1.8, 1.8);
      if (t > 1.9) root.classList.add("ready");
      if (t > 2.5) name = [];
    }
    // sample the heading's pixels so particles can assemble into it
    const intro = async () => {
      await document.fonts.ready;
      if (dead) return;
      if (still || scrollY > 40) return root.classList.add("ready");
      const off = document.createElement("canvas");
      off.width = innerWidth; off.height = innerHeight;
      const o = off.getContext("2d", { willReadFrequently: true });
      document.querySelectorAll("h1 span").forEach((el) => {
        const r = el.getBoundingClientRect(), s = getComputedStyle(el);
        o.font = `${s.fontWeight} ${s.fontSize} ${s.fontFamily}`;
        o.letterSpacing = s.letterSpacing;
        o.textBaseline = "middle";
        o.fillText(el.textContent.toUpperCase(), r.left, r.top + r.height / 2);
      });
      const data = o.getImageData(0, 0, off.width, off.height).data;
      const gap = innerWidth < 700 ? 3 : 4;
      for (let py = 0; py < off.height; py += gap)
        for (let px = 0; px < off.width; px += gap)
          if (data[(py * off.width + px) * 4 + 3] > 128)
            name.push({ tx: px, ty: py, sx: Math.random() * off.width, sy: Math.random() * off.height });
      start = performance.now();
    };
    const loop = (now) => {
      draw(now);
      rx += (x - rx) * 0.15; ry += (y - ry) * 0.15;
      ring.current.style.transform = `translate(${rx - 16}px,${ry - 16}px) scale(${grow})`;
      frame = requestAnimationFrame(loop);
    };
    const move = (e) => {
      x = e.clientX; y = e.clientY;
      grow = e.target.closest("a,button") ? 1.6 : 1;
      const card = e.target.closest(".card");
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", x - r.left + "px");
        card.style.setProperty("--my", y - r.top + "px");
      }
    };
    const scroll = () => {
      name = [];
      if (scrollY > 40) root.classList.add("ready");
      const max = root.scrollHeight - innerHeight;
      bar.current.style.transform = `scaleX(${max ? scrollY / max : 0})`;
      let current = "";
      document.querySelectorAll("section[id]").forEach((s) => { if (s.getBoundingClientRect().top < innerHeight * 0.4) current = s.id; });
      document.querySelectorAll("nav a[href^='#']").forEach((a) => a.classList.toggle("on", a.hash === "#" + current));
    };
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }), { threshold: 0.12 });
    if (!still) {
      root.classList.add("anim");
      document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    }
    size(); intro();
    frame = requestAnimationFrame(loop);
    addEventListener("resize", size); addEventListener("pointermove", move); addEventListener("scroll", scroll);
    return () => {
      dead = true; cancelAnimationFrame(frame); io.disconnect();
      removeEventListener("resize", size); removeEventListener("pointermove", move); removeEventListener("scroll", scroll);
    };
  }, []);
  return (<>
    <canvas ref={canvas} className="stars" aria-hidden="true" />
    <div ref={ring} className="ring" aria-hidden="true" />
    <div ref={bar} className="progress" aria-hidden="true" />
    <button className="top" aria-label={off ? "Play animation" : "Pause animation"} onClick={() => { paused.current = !off; setOff(!off); }}>{off ? <FiPlay /> : <FiPause />}</button>
  </>);
}