import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import catalog from "../api/demo-recommend/catalog.json";

const bikes = [
  ["MTB", catalog.mtb],
  ["Folding Bike", catalog.folding_bike],
  ["Road Bike", catalog.road_bike],
  ["Fixie", catalog.fixie],
  ["26 Classic", catalog.classic_26],
] as const;

function cycle(index: number, direction: number) {
  return (index + direction + bikes.length) % bikes.length;
}

export default function StudioBikeCarousel() {
  const region = useRef<HTMLDivElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = region.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.intersectionRatio >= 0.4), {
      threshold: 0.4,
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || hovered || focused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timeout = window.setTimeout(() => setActive(cycle(active, 1)), 3000);
    return () => window.clearTimeout(timeout);
  }, [active, focused, hovered, visible]);

  function move(direction: number) {
    setActive(index => cycle(index, direction));
  }

  return (
    <div ref={region} role="region" aria-label="Pilihan sepeda Bike Studio" className="studio-bike-carousel"
      onPointerEnter={event => { if (event.pointerType === "mouse") setHovered(true); }}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}
      onKeyDown={event => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        move(event.key === "ArrowRight" ? 1 : -1);
      }}>
      <button type="button" className="studio-bike-arrow studio-bike-prev"
        aria-label="Sepeda sebelumnya" onClick={() => move(-1)}>
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
          <path d="m15 5-7 7 7 7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <div className="studio-bike-slides"
        onTouchStart={event => {
          const touch = event.touches[0];
          touchStart.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
        }}
        onTouchCancel={() => { touchStart.current = null; }}
        onTouchEnd={event => {
          const start = touchStart.current;
          touchStart.current = null;
          if (!start || event.touches.length > 0) return;
          const end = event.changedTouches[0];
          const horizontal = end.clientX - start.x;
          if (Math.abs(horizontal) >= 40 && Math.abs(horizontal) > Math.abs(end.clientY - start.y)) {
            move(horizontal < 0 ? 1 : -1);
          }
        }}>
        {bikes.map(([name, profile], index) => {
          const color = Object.entries(profile.colors).find(([id]) => id === profile.defaultColor)?.[1];
          return <Image key={profile.profileId} src={profile.previewUrl} fill unoptimized
            draggable={false} sizes="(max-width: 640px) 91vw, 62vw"
            alt={name + (color ? " warna " + color.label.toLowerCase() : "")}
            aria-hidden={index !== active} data-active={index === active} />;
        })}
      </div>
      <button type="button" className="studio-bike-arrow studio-bike-next"
        aria-label="Sepeda berikutnya" onClick={() => move(1)}>
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
          <path d="m9 5 7 7-7 7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <p className="studio-bike-name" aria-live={focused ? "polite" : "off"}>{bikes[active][0]}</p>
    </div>
  );
}
