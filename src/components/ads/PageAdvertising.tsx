"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import AdSlot from "./AdSlot";

type Boundary = { element: HTMLElement; y: number };
const minimumContent = 640;

function chooseMiddle(boundaries: Boundary[], start: number, end: number, count: number) {
  const valid = boundaries.filter((item) => item.y - start >= minimumContent && end - item.y >= minimumContent);
  if (!valid.length || !count) return [];
  if (count === 2) {
    let best: Boundary[] = [];
    let score = Infinity;
    for (let left = 0; left < valid.length; left++) {
      for (let right = left + 1; right < valid.length; right++) {
        if (valid[right].y - valid[left].y < minimumContent) continue;
        const distance = Math.abs(valid[left].y - (start + (end - start) / 3)) + Math.abs(valid[right].y - (start + 2 * (end - start) / 3));
        if (distance < score) { best = [valid[left], valid[right]]; score = distance; }
      }
    }
    if (best.length) return best;
  }
  return [valid.reduce((best, item) => Math.abs(item.y - (start + end) / 2) < Math.abs(best.y - (start + end) / 2) ? item : best)];
}

export default function PageAdvertising() {
  const [layout, setLayout] = useState<{ hosts: HTMLElement[]; ready: boolean }>({ hosts: [], ready: false });

  useEffect(() => {
    let cancelled = false;
    const inserted: HTMLElement[] = [];
    // 等字体完成后只排位一次；不用窗口缩放、滚动或定时器刷新广告。
    void document.fonts.ready.then(() => {
      if (cancelled) return;
      const main = document.querySelector("main");
      const hero = main?.querySelector<HTMLElement>("[data-page-hero]");
      const first = main?.querySelector<HTMLElement>('[data-ad-position="first"]');
      if (!main || !hero || !first) return;
      const start = first.getBoundingClientRect().bottom + window.scrollY;
      const content = Array.from(main.children).filter((element) => element !== hero && !element.matches('script, [data-ad-position], [data-ad-middle-host]') && !element.querySelector('[data-ad-position="first"]'));
      const end = Math.max(start, ...content.map((element) => element.getBoundingClientRect().bottom + window.scrollY));
      const requiredWidth = window.innerWidth > 768 ? 728 : 300;
      const boundary = (element: Element): Boundary | null => {
        if (!(element instanceof HTMLElement) || element.closest("aside, nav, [data-page-hero]")) return null;
        const parent = element.parentElement;
        if (!parent) return null;
        const style = getComputedStyle(parent);
        const usable = parent.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
        // PC 横幅必须完整显示；正文列太窄时只保留两个全宽端点广告。
        if (window.innerWidth > 768 && usable < requiredWidth) return null;
        const center = parent.getBoundingClientRect().left + parent.clientWidth / 2;
        if (window.innerWidth <= 768 && (center - 150 < 0 || center + 150 > window.innerWidth)) return null;
        return { element, y: element.getBoundingClientRect().bottom + window.scrollY };
      };

      let selected: Boundary[];
      if (window.location.pathname === "/") {
        const body = main.querySelector("[data-home-content]");
        const quick = main.querySelector('section[aria-label="Quick access"]');
        const rows = [...(quick ? [quick] : []), ...Array.from(body?.children ?? [])];
        selected = [];
        let previous = start;
        // 首页每两个完整整行板块才提供一个候选，且正文间隔必须达到 640px。
        rows.forEach((row, index) => {
          if ((index + 1) % 2 !== 0 || selected.length >= 4) return;
          const item = boundary(row);
          if (item && item.y - previous >= minimumContent && end - item.y >= minimumContent) {
            selected.push(item); previous = item.y;
          }
        });
      } else {
        const candidates = Array.from(main.querySelectorAll('article > section, main > section, main > div > section, main > div > article, section > div > article[id]'))
          .map(boundary).filter((item): item is Boundary => item !== null).sort((a, b) => a.y - b.y);
        const length = end - start;
        // 短页仅首尾；中等页中间一处；长页约 1/3、2/3 两处。
        selected = chooseMiddle(candidates, start, end, length >= 3200 ? 2 : length >= 1920 ? 1 : 0);
      }
      selected.forEach((item) => {
        const host = document.createElement("div");
        host.dataset.adMiddleHost = "true";
        host.dataset.contentBoundary = String(Math.round(item.y - start));
        item.element.after(host);
        inserted.push(host);
      });
      setLayout({ hosts: inserted, ready: true });
    });
    return () => { cancelled = true; inserted.forEach((host) => host.remove()); };
  }, []);

  return <><span hidden data-ad-layout-ready={layout.ready ? "true" : undefined} />{layout.hosts.map((host, index) => createPortal(<AdSlot position="middle" />, host, String(index)))}</>;
}
