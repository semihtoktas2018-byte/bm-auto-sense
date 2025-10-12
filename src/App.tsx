import React, { useState, useRef } from "react";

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
        await videoRef.current.play();
        setResult("Kamera açık. Fotoğraf çekmek için tıklayın.");
      }
    } catch (err) {
      setResult("⚠️ Kamera erişimi reddedildi veya desteklenmiyor.");
    }
  }

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-[#050A0F] text-white">
      <h1 className="text-3xl font-bold mb-4">B@MİR Auto Sense</h1>
      <button
        onClick={handleCamera}
        className="bg-blue-500 px-4 py-2 rounded-lg hover:bg-blue-600"
      >
        Kamerayı Aç
      </button>
      <video ref={videoRef} className="mt-4 w-80 rounded-lg" />
      <p className="mt-2 text-gray-400">{result}</p>
    </div>
  );
}

