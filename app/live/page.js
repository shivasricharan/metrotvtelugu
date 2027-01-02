import LivePlayerWrapper from "./LivePlayerWrapper";

export const metadata = {
  title: "Live TV – Metro TV Telugu",
  description: "Watch Metro TV Telugu live stream online.",
};

export default function LivePage() {
  return (
    <main style={{ background: "var(--bg)", minHeight: "100vh", padding: "24px 16px" }}>
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        <div
          className="flex items-center gap-3 mb-4"
          style={{ borderBottom: "1px solid var(--border)", paddingBottom: "16px" }}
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
          <h1 className="text-lg font-black" style={{ color: "var(--text)" }}>
            Metro TV Telugu — Live Stream
          </h1>
        </div>

        <LivePlayerWrapper />
      </div>

      <style>{`
        @keyframes livepulse {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0.3; }
        }
      `}</style>
    </main>
  );
}
