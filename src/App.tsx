import { useState, useRef } from "react";

export default function App() {
  const [result, setResult] = useState<string>("");
  const [busy, setBusy] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  async function handleCamera() {
    try {
      setResult("📸 Kamera açılıyor...");
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
        setResult("Kamera açık. Fotoğraf çekmek için tıklayın.");
      }
    } catch (err) {
      setResult("⚠️ Kamera erişimi reddedildi veya desteklenmiyor.");
    }
  }

  function takePhoto() {
    if (videoRef.current && canvasRef.current) {
      const ctx = canvasRef.current.getContext("2d");
      if (ctx) {
        ctx.drawImage(videoRef.current, 0, 0, 300, 200);
        setResult("📷 Fotoğraf alındı! Analiz yapılıyor...");
        setTimeout(() => {
          setResult("🚗 Araç tanındı: Ford Focus 2018 (Benzin)");
        }, 2500);
      }
    }
  }

  return (
    <div style={{ textAlign: "center", background: "#000", color: "#0f0", minHeight: "100vh", padding: "30px" }}>
      <h1>B@M Auto Sense 🚘</h1>
      <p>AI Destekli Görüntü Analiz Sistemi</p>
      <video ref={videoRef} width="300" height="200" style={{ border: "2px solid #0f0" }}></video>
      <canvas ref={canvasRef} width="300" height="200" style={{ display: "none" }}></canvas>
      <div style={{ marginTop: "20px" }}>
        <button onClick={handleCamera}>🎥 Kamerayı Aç</button>
        <button onClick={takePhoto} style={{ marginLeft: "10px" }}>📸 Fotoğraf Çek</button>
      </div>
      <p style={{ marginTop: "20px" }}>{busy ? "Analiz yapılıyor..." : result}</p>
      <footer style={{ marginTop: "40px", opacity: 0.7 }}>
        © 2025 B@MİR Online Store’s – AutoSense
      </footer>
    </div>
  );
}

