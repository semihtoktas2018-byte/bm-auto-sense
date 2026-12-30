import { useEffect, useRef, useState } from "react";
import type { ChangeEvent } from "react";

const MAX_FILE_SIZE = 12 * 1024 * 1024;
const MAX_IMAGE_PIXELS = 40_000_000;
const ALLOWED_IMAGE_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);

export default function App() {
  const [preview, setPreview] = useState("");
  const [status, setStatus] = useState("Aracın fotoğrafını yükleyin veya kamerayla çekin.");
  const [cameraOpen, setCameraOpen] = useState(false);
  const [cameraLoading, setCameraLoading] = useState(false);
  const [cameraReady, setCameraReady] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const cameraRequestRef = useRef(0);
  const previewUrlRef = useRef<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  function setImagePreview(blob: Blob) {
    const nextUrl = URL.createObjectURL(blob);
    const previousUrl = previewUrlRef.current;
    previewUrlRef.current = nextUrl;
    if (previousUrl) URL.revokeObjectURL(previousUrl);
    setPreview(nextUrl);
  }

  function clearImagePreview() {
    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current);
      previewUrlRef.current = null;
    }
    setPreview("");
  }

  function stopCamera() {
    cameraRequestRef.current += 1;
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    setCameraLoading(false);
    setCameraReady(false);
    setCameraOpen(false);
  }

  useEffect(() => {
    if (!cameraOpen) return;

    const video = videoRef.current;
    const stream = streamRef.current;
    if (!video || !stream) {
      setCameraOpen(false);
      setStatus("Kamera başlatılamadı. Tekrar deneyin veya fotoğraf yükleyin.");
      return;
    }

    let cancelled = false;
    video.srcObject = stream;

    void video.play().then(() => {
      if (!cancelled) {
        setCameraReady(true);
        setStatus("Kamera hazır. Aracı kadraja alın ve fotoğraf çekin.");
      }
    }).catch(() => {
      if (!cancelled) {
        stopCamera();
        setStatus("Kamera görüntüsü başlatılamadı. Kamera iznini kontrol edin veya fotoğraf yükleyin.");
      }
    });

    return () => {
      cancelled = true;
      video.pause();
      if (video.srcObject === stream) video.srcObject = null;
    };
  }, [cameraOpen]);

  useEffect(() => () => {
    cameraRequestRef.current += 1;
    streamRef.current?.getTracks().forEach((track) => track.stop());
    if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
  }, []);

  async function openCamera() {
    if (cameraLoading || cameraOpen) return;
    if (!navigator.mediaDevices?.getUserMedia) {
      setStatus("Bu tarayıcı kamera erişimini desteklemiyor. Fotoğraf yüklemeyi deneyin.");
      return;
    }

    const requestId = cameraRequestRef.current + 1;
    cameraRequestRef.current = requestId;
    setCameraLoading(true);
    setStatus("Kamera izni bekleniyor...");
    let acquiredStream: MediaStream | null = null;

    try {
      acquiredStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: "environment" } },
        audio: false,
      });

      if (requestId !== cameraRequestRef.current) {
        acquiredStream.getTracks().forEach((track) => track.stop());
        return;
      }

      clearImagePreview();
      if (fileRef.current) fileRef.current.value = "";
      streamRef.current = acquiredStream;
      setCameraOpen(true);
      setStatus("Kamera başlatılıyor...");
    } catch {
      acquiredStream?.getTracks().forEach((track) => track.stop());
      if (requestId !== cameraRequestRef.current) return;
      if (streamRef.current === acquiredStream) streamRef.current = null;
      setCameraOpen(false);
      setStatus("Kamera açılamadı. Tarayıcı kamera iznini kontrol edin veya fotoğraf yükleyin.");
    } finally {
      if (requestId === cameraRequestRef.current) setCameraLoading(false);
    }
  }

  function takePhoto() {
    const video = videoRef.current;
    if (!video || !video.videoWidth || !video.videoHeight || !cameraReady) {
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
    canvas.toBlob((blob) => {
      if (!blob) {
        setStatus("Fotoğraf oluşturulamadı. Tekrar deneyin.");
        return;
      }
      setImagePreview(blob);
      stopCamera();
      setStatus("Fotoğraf hazır. Gerçek araç analizi henüz bu sürüme bağlanmadı.");
    }, "image/jpeg", 0.88);
  }

  function handleFile(event: ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget;
    const file = input.files?.[0];
    if (!file) return;

    if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
      setStatus("Yalnızca JPG, PNG veya WEBP biçiminde bir görsel seçin.");
      input.value = "";
      return;
    }

    if (file.size === 0 || file.size > MAX_FILE_SIZE) {
      setStatus("Görsel boş olamaz ve en fazla 12 MB olabilir.");
      input.value = "";
      return;
    }

    const probeUrl = URL.createObjectURL(file);
    const image = new Image();

    image.onload = () => {
      URL.revokeObjectURL(probeUrl);
      const pixelCount = image.naturalWidth * image.naturalHeight;
      if (!image.naturalWidth || !image.naturalHeight || pixelCount > MAX_IMAGE_PIXELS) {
        setStatus("Görsel boyutları desteklenen sınırı aşıyor. Daha küçük bir fotoğraf seçin.");
        input.value = "";
        return;
      }

      setImagePreview(file);
      stopCamera();
      setStatus("Fotoğraf yüklendi. Gerçek araç analizi henüz bu sürüme bağlanmadı.");
    };

    image.onerror = () => {
      URL.revokeObjectURL(probeUrl);
      setStatus("Dosya geçerli bir görsel olarak okunamadı. Başka bir fotoğraf deneyin.");
      input.value = "";
    };

    image.src = probeUrl;
  }

  function clearPhoto() {
    clearImagePreview();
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
            <button className="button button-primary" onClick={openCamera} disabled={cameraLoading}>
              {cameraLoading ? "Kamera açılıyor..." : "Kamerayı aç"}
            </button>
          ) : (
            <>
              <button className="button button-primary" onClick={takePhoto} disabled={!cameraReady}>Fotoğraf çek</button>
              <button className="button button-secondary" onClick={stopCamera}>Kamerayı kapat</button>
            </>
          )}
          <button className="button button-secondary" onClick={() => fileRef.current?.click()}>Fotoğraf yükle</button>
          <input ref={fileRef} className="file-input" type="file" accept="image/jpeg,image/png,image/webp" onChange={handleFile} />
        </div>

        {preview && <button className="text-button" onClick={clearPhoto}>Fotoğrafı kaldır ve yeniden başla</button>}

        <div className="notice" role="status" aria-live="polite">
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
