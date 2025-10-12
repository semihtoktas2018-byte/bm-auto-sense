import { useState } from "react";

export default function App() {
  const [result, setResult] = useState<string>("");
  const [busy, setBusy] = useState(false);

  async function handlePhoto() {
    setBusy(true);
    setResult("📸 Fotoğraf alındı. Araç analizi yapılıyor...");
    setTimeout(() => {
      setBusy(false);
      setResult("✅ Ford Focus 2018 · Benzin · ₺650.000 (tahmini)");
    }, 2000);
  }

  async function handleAudio() {
    setBusy(true);
    setResult("🎙 Motor sesi kaydı başlatıldı...");
    setTimeout(() => {
      setBusy(false);
      setResult("✅ Ses analizi tamamlandı: Dizel (Scania R500, 2019–2022 tahmini)");
    }, 3000);
  }

  return (
    <div
      style={{
        backgroundColor: "#0d0d0d",
        color: "#00ffcc",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "Arial",
        textAlign: "center",
        padding: "20px",
      }}
    >
      <h1>B@M Auto Sense 🚗</h1>
      <p>AI Destekli Görüntü ve Ses Analiz Sistemi</p>

      <div style={{ marginTop: "30px" }}>
        <button
          onClick={handlePhoto}
          disabled={busy}
          style={{
            margin: "10px",
            padding: "12px 20px",
            backgroundColor: "#222",
            border: "1px solid #00ffcc",
            color: "#00ffcc",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          📷 Fotoğraf Analizi
        </button>

        <button
          onClick={handleAudio}
          disabled={busy}
          style={{
            margin: "10px",
            padding: "12px 20px",
            backgroundColor: "#222",
            border: "1px solid #00ffcc",
            color: "#00ffcc",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          🎧 Ses Analizi
        </button>
      </div>

      <p style={{ marginTop: "20px", fontSize: "1.1em" }}>
        {result || "Bir analiz türü seçin"}
      </p>

      <footer style={{ marginTop: "50px", fontSize: "0.8em", color: "#666" }}>
        © 2025 B@MİR Online Store’s — AutoSense System
      </footer>
    </div>
  );
}

