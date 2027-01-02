"use client";

import { useEffect, useRef, Component } from "react";
import Image from "next/image";

const HLS_URL = "https://ingest1.ottlive.co.in/metrotv/metrotv/index.m3u8";

class StreamErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (this.state.failed) {
      return (
        <div
          style={{
            width: "100%", aspectRatio: "16/9", background: "#000",
            borderRadius: "10px", display: "flex", alignItems: "center",
            justifyContent: "center", flexDirection: "column", gap: "12px",
          }}
        >
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" fill="rgba(255,255,255,0.08)" />
            <polygon points="10,8 16,12 10,16" fill="rgba(255,255,255,0.6)" />
          </svg>
          <span style={{ color: "rgba(255,255,255,0.5)", fontSize: "12px" }}>
            Live stream unavailable on this device
          </span>
        </div>
      );
    }
    return this.props.children;
  }
}

const youtubeChannels = [
  {
    label:  "Entertainment",
    name:   "Metro Entertainment TV",
    url:    "https://www.youtube.com/@MetroEntertainmentTv",
    banner: "/metro-entertainment.jpg",
    color:  "#f59e0b",
    border: "rgba(245,158,11,0.25)",
  },
  {
    label:  "Digital",
    name:   "Metro TV Digital Telugu News",
    url:    "https://www.youtube.com/@MetroTvDigitalTeluguNews",
    banner: "/metro-news.jpg",
    color:  "#ff4444",
    border: "rgba(232,0,29,0.30)",
  },
  {
    label:  "News",
    name:   "Metro TV Telugu News",
    url:    "https://www.youtube.com/@MetroTvNewsTelugu",
    banner: "/metro-news.jpg",
    color:  "#ff4444",
    border: "rgba(232,0,29,0.30)",
  },
];

const socials = [
  {
    href:   "https://www.instagram.com/metrotv_telugu?igsh=MXoyNXY0YmY1YXZm",
    src:    "/instagram.png",
    label:  "Instagram",
    name:   "@metrotv_telugu",
    color:  "rgba(225,48,108,0.12)",
    border: "rgba(225,48,108,0.25)",
  },
  {
    href:   "https://www.facebook.com/share/1DipSWBgGs/?mibextid=wwXIfr",
    src:    "/facebook.png",
    label:  "Facebook",
    name:   "Metro TV Telugu",
    color:  "rgba(24,119,242,0.12)",
    border: "rgba(24,119,242,0.25)",
  },
];

function LivePlayer() {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // iOS / Safari support HLS natively — no hls.js needed
    if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = HLS_URL;
      video.play().catch(() => {});
      return;
    }

    let hls;
    import("hls.js").then(({ default: Hls }) => {
      if (!Hls.isSupported()) return;
      hls = new Hls({ lowLatencyMode: true });
      hls.loadSource(HLS_URL);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        video.play().catch(() => {});
      });
    });

    return () => hls?.destroy();
  }, []);

  return (
    <video
      ref={videoRef}
      autoPlay
      muted
      playsInline
      controls
      style={{
        width: "100%",
        aspectRatio: "16/9",
        background: "#000",
        borderRadius: "10px",
        display: "block",
      }}
    />
  );
}

export default function LiveStreamBox() {
  return (
    <div className="flex flex-col" style={{ background: "var(--bg-card)", height: "100%" }}>
      {/* Header bar */}
      <div
        className="flex items-center justify-end px-5 py-3"
        style={{ borderBottom: "1px solid var(--border)" }}
      >
        <span
          className="inline-flex items-center gap-2 rounded px-3 py-1 text-xs font-black text-white"
          style={{ background: "var(--red)", letterSpacing: "0.14em" }}
        >
          <span
            className="inline-block h-2 w-2 rounded-full bg-white"
            style={{ animation: "livepulse 1.4s infinite" }}
          />
          LIVE
        </span>
      </div>

      {/* HLS live stream — Metro TV's own feed, no third-party branding */}
      <div className="p-4">
        <StreamErrorBoundary>
          <LivePlayer />
        </StreamErrorBoundary>
      </div>

      {/* YouTube channels */}
      <div className="px-4 pb-3 flex flex-col gap-2">
        <div className="text-xs font-black uppercase tracking-[0.18em]" style={{ color: "var(--muted)" }}>
          Follow Us on YouTube
        </div>
        <div className="grid grid-cols-2 gap-2">
          {youtubeChannels.map((ch) => (
            <a
              key={ch.label}
              href={ch.url}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl overflow-hidden transition-opacity hover:opacity-80"
              style={{ border: `1px solid ${ch.border}`, textDecoration: "none", display: "block" }}
            >
              <div className="relative w-full flex items-center justify-center" style={{ height: "72px", background: ch.banner ? undefined : `linear-gradient(135deg, rgba(232,0,29,0.18) 0%, rgba(120,0,0,0.28) 100%)` }}>
                {ch.banner
                  ? <Image src={ch.banner} alt={ch.name} fill className="object-cover" />
                  : <svg viewBox="0 0 24 24" width="28" height="28" fill="none"><rect x="2" y="3" width="20" height="14" rx="2" fill="rgba(255,255,255,0.12)"/><polygon points="10,8 16,10 10,12" fill="rgba(255,255,255,0.70)"/><rect x="7" y="19" width="10" height="2" rx="1" fill="rgba(255,255,255,0.18)"/></svg>
                }
              </div>
              <div
                className="flex items-center justify-between px-3 py-1.5"
                style={{ background: "var(--bg-card)" }}
              >
                <div className="text-xs font-black" style={{ color: ch.color }}>{ch.label}</div>
                <span
                  className="inline-flex items-center justify-center rounded flex-shrink-0"
                  style={{ background: "#ff0000", width: "18px", height: "13px" }}
                >
                  <svg viewBox="0 0 24 24" width="8" height="8" fill="white"><polygon points="9,7 19,12 9,17" /></svg>
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Facebook & Instagram */}
      <div className="px-4 pb-4 flex flex-col gap-2">
        <div className="text-xs font-black uppercase tracking-[0.18em]" style={{ color: "var(--muted)" }}>
          Follow Us on Social
        </div>
        <div className="grid grid-cols-2 gap-2">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-xl px-3 py-2.5 transition-opacity hover:opacity-80"
              style={{ background: s.color, border: `1px solid ${s.border}`, textDecoration: "none" }}
            >
              <Image src={s.src} alt={s.label} width={24} height={24} className="object-contain flex-shrink-0" />
              <div>
                <div className="text-xs font-black" style={{ color: "var(--text)" }}>{s.label}</div>
                <div className="text-xs leading-4" style={{ color: "var(--muted)" }}>{s.name}</div>
              </div>
            </a>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes livepulse {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0.3; }
        }
      `}</style>
    </div>
  );
}
