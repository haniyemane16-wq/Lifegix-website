"use client";

export default function UitlogKnop() {
  async function uitloggen() {
    try {
      await fetch("/api/uitloggen", { method: "POST" });
    } finally {
      window.location.assign("/");
    }
  }
  return (
    <button type="button" onClick={uitloggen} className="text-sm text-white/50 hover:text-white transition-colors">
      Uitloggen
    </button>
  );
}
