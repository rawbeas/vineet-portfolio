"use client";
import { useEffect, useRef, useState } from "react";
import { FiCopy, FiCheck, FiArrowUp } from "react-icons/fi";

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
  const canvas = useRef(null), ring = useRef(null), bar = useRef(null);
  useEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const c = canvas.current, ctx = c.getContext("2d");
    let stars = [], frame, x = -99, y = -99, rx = -99, ry = -99;
    const size = () => {
      c.width = innerWidth; c.height = innerHeight;
      stars = Array.from({ length: Math.min(110, innerWidth / 12) }, () => ({
        x: Math.random() * c.width, y: Math.random() * c.height,
        r: Math.random() * 1.3 + 0.3, v: Math.random() * 0.15 + 0.03 }));
      draw();
    };
    function draw() {
      ctx.clearRect(0, 0, c.width, c.height);
      ctx.fillStyle = "rgba(180,167,255,.5)";
      for (const s of stars) {
        if (!still) s.y = (s.y - s.v + c.height) % c.height;
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 7); ctx.fill();
      }
    }
    const loop = () => {
      draw();
      rx += (x - rx) * 0.15; ry += (y - ry) * 0.15;
      ring.current.style.transform = `translate(${rx - 16}px,${ry - 16}px)`;
      frame = requestAnimationFrame(loop);
    };
    const move = (e) => { x = e.clientX; y = e.clientY; };
    const scroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      bar.current.style.transform = `scaleX(${max ? scrollY / max : 0})`;
      let current = "";
      document.querySelectorAll("section[id]").forEach((s) => { if (s.getBoundingClientRect().top < innerHeight * 0.4) current = s.id; });
      document.querySelectorAll("nav a[href^='#']").forEach((a) => a.classList.toggle("on", a.hash === "#" + current));
    };
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }), { threshold: 0.12 });
    if (!still) {
      document.documentElement.classList.add("anim");
      document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    }
    size(); scroll();
    if (!still) loop();
    addEventListener("resize", size); addEventListener("pointermove", move); addEventListener("scroll", scroll);
    return () => {
      cancelAnimationFrame(frame); io.disconnect();
      removeEventListener("resize", size); removeEventListener("pointermove", move); removeEventListener("scroll", scroll);
    };
  }, []);
  return (<>
    <canvas ref={canvas} className="stars" aria-hidden="true" />
    <div ref={ring} className="ring" aria-hidden="true" />
    <div ref={bar} className="progress" aria-hidden="true" />
    <button className="top" aria-label="Back to top" onClick={() => scrollTo({ top: 0 })}><FiArrowUp /></button>
  </>);
}