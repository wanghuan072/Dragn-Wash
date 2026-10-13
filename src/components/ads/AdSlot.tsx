"use client";

import { useEffect, useRef } from "react";
import styles from "@/style/components/advertising.module.css";

const banners = {
  desktop: { key: "8f0b718a1efbdfda407935037d50b8b7", width: 728, height: 90 },
  mobile: { key: "ebad93de754eef3b0e2b5286421f0ba1", width: 300, height: 250 },
};

export default function AdSlot({ position = "middle" }: { position?: "first" | "middle" | "last" }) {
  const frame = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const iframe = frame.current;
    if (!iframe) return;
    // PC 和移动端各加载自己的 Banner，同一广告位只加载一份代码。
    const banner = window.innerWidth > 768 ? banners.desktop : banners.mobile;
    iframe.style.width = `${banner.width}px`;
    iframe.style.height = `${banner.height}px`;
    iframe.parentElement!.dataset.adFormat = `${banner.width}x${banner.height}`;
    // 独立文档隔离 atOptions，直接使用平台代码，不添加加载状态或错误处理。
    const code = `<!doctype html><html><head><style>html,body{margin:0;padding:0;background:transparent;overflow:hidden}</style></head><body><script>atOptions={key:'${banner.key}',format:'iframe',height:${banner.height},width:${banner.width},params:{}};</script><script src="https://www.highrevenueformat.com/${banner.key}/invoke.js"></script></body></html>`;
    if (iframe.srcdoc !== code) iframe.srcdoc = code;
  }, []);

  return (
    <div className={styles.slot} data-ad-slot="banner" data-ad-position={position} role="complementary" aria-label="Advertisement">
      {/* 固定预留 PC 90px、移动端 250px 高度，无可见标题。 */}
      <iframe ref={frame} title="Sponsored advertisement" loading="lazy" width="728" height="90" className={`${styles.frame} ${styles.bannerFrame}`} />
    </div>
  );
}
