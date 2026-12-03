import { useEffect, useRef, useState } from "react";
import type { ChangeEvent } from "react";

export default function App() {
  const [preview, setPreview] = useState("");
  const [status, setStatus] = useState("Aracın fotoğrafını yükleyin veya kamerayla çekin.");
  const [cameraOpen, setCameraOpen] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  function stopCamera() {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    setCameraOpen(false);
  }

  useEffect(() => () => {
    streamRef.current?.getTracks().forEach((track) => track.stop());
  }, []);

  async function openCamera() {
    if (!navigator.mediaDevices?.getUserMedia) {
      setStatus("Bu tarayıcı kamera erişimini desteklemiyor. Fotoğraf yüklemeyi deneyin.");
      return;
    }
    try {
      setStatus("Kamera açılıyor...");
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: "environment" } },
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      setCameraOpen(true);
      setStatus("Kamera hazır. Aracı kadraja alın ve fotoğraf çekin.");
    } catch {
      setStatus("Kamera açılamadı. Tarayıcı kamera iznini kontrol edin veya fotoğraf yükleyin.");
    }
  }

  function takePhoto() {
    const video = videoRef.current;
    if (!video || !video.videoWidth || !video.videoHeight) {
      setStatus("Kamera görüntüsü henüz hazır değil. Birkaç saniye bekleyin.");
      return;
    }
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const context = canvas.getContext("2d");
    if (!context) {
      setStatus("Fotoğraf oluşturulamadı. Tekrar deneyin.");
      return;
    }
    context.drawImage(video, 0, 0, canvas.width, canvas.height);
    setPreview(canvas.toDataURL("image/jpeg", 0.88));
    stopCamera();
    setStatus("Fotoğraf hazır. Gerçek araç analizi henüz bu sürüme bağlanmadı.");
  }

  function handleFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setStatus("Lütfen JPG, PNG veya WEBP biçiminde bir görsel seçin.");
      return;
    }
    if (file.size > 12 * 1024 * 1024) {
      setStatus("Görsel en fazla 12 MB olabilir.");
      event.target.value = "";
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setPreview(reader.result);
        stopCamera();
        setStatus("Fotoğraf yüklendi. Gerçek araç analizi henüz bu sürüme bağlanmadı.");
      }
    };
    reader.onerror = () => setStatus("Fotoğraf okunamadı. Başka bir görsel deneyin.");
    reader.readAsDataURL(file);
  }

  function clearPhoto() {
    setPreview("");
    if (fileRef.current) fileRef.current.value = "";
    setStatus("Yeni bir araç fotoğrafı yükleyebilir veya çekebilirsiniz.");
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand-mark">B@M</div>
        <div>
          <p className="eyebrow">BAMIR TECHNOLOGY</p>
          <h1>Auto Sense</h1>
        </div>
        <span className="status-pill"><span /> ÖN İNCELEME</span>
      </header>

      <section className="hero">
        <p className="eyebrow">ARAÇ GÖRÜNTÜLEME PLATFORMU</p>
        <h2>Aracını görüntüle.<br /><span>Analize hazırlan.</span></h2>
        <p className="hero-copy">Araç fotoğrafını kamerayla çek veya cihazından yükle. Bu sürüm fotoğraf alma ve önizleme akışını sunar.</p>
      </section>

      <section className="workspace">
        <div className="section-heading">
          <div>
            <p className="eyebrow">01 / GÖRSEL GİRİŞİ</p>
            <h3>Araç fotoğrafı</h3>
          </div>
          <span className="step-number">01</span>
        </div>

        <div className="preview-frame">
          {preview ? (
            <img className="vehicle-preview" src={preview} alt="Yüklenen araç önizlemesi" />
          ) : cameraOpen ? (
            <video ref={videoRef} className="camera-preview" autoPlay playsInline muted />
          ) : (
            <div className="empty-state">
              <div className="camera-icon">⌁</div>
              <strong>Henüz fotoğraf eklenmedi</strong>
              <span>Aracın mümkünse önden veya çapraz açıdan fotoğrafını kullanın.</span>
            </div>
          )}
        </div>

        <div className="action-row">
          {!cameraOpen ? (
            <button className="button button-primary" onClick={openCamera}>Kamerayı aç</button>
          ) : (
            <>
              <button className="button button-primary" onClick={takePhoto}>Fotoğraf çek</button>
              <button className="button button-secondary" onClick={stopCamera}>Kamerayı kapat</button>
            </>
          )}
          <button className="button button-secondary" onClick={() => fileRef.current?.click()}>Fotoğraf yükle</button>
          <input ref={fileRef} className="file-input" type="file" accept="image/jpeg,image/png,image/webp" onChange={handleFile} />
        </div>

        {preview && <button className="text-button" onClick={clearPhoto}>Fotoğrafı kaldır ve yeniden başla</button>}

        <div className="notice" role="status">
          <span className="notice-dot" />
          <p>{status}</p>
        </div>
      </section>

      <section className="analysis-card">
        <div className="section-heading">
          <div>
            <p className="eyebrow">02 / ANALİZ MOTORU</p>
            <h3>Akıllı araç analizi</h3>
          </div>
          <span className="coming-soon">BAĞLANTI BEKLİYOR</span>
        </div>
        <p className="analysis-copy">Marka, model, model yılı ve araç değer tahmini henüz bir yapay zekâ servisine bağlı değil. Bu nedenle şu anda analiz sonucu üretilmiyor.</p>
      </section>

      <footer>© 2026 BAMIR · AUTO SENSE <span>Güvenli önizleme sürümü</span></footer>
    </main>
  );
}
