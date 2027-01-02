"use client";

import { useEffect, useRef } from "react";

const HLS_URL = "https://ingest1.ottlive.co.in/metrotv/metrotv/index.m3u8";

export default function LivePlayer() {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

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
        borderRadius: "12px",
        display: "block",
      }}
    />
  );
}
