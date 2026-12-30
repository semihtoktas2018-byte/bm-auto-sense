import { motion } from "framer-motion";

export default function Landing() {
  return (
    <main className="landing">
      <div className="landing-glow landing-glow-one" aria-hidden="true" />
      <div className="landing-glow landing-glow-two" aria-hidden="true" />

      <header className="landing-header">
        <a className="landing-brand" href="/" aria-label="B@M Auto Sense ana sayfa">
          <span className="landing-brand-mark">B@M</span>
          <span> AUTO SENSE</span>
        </a>
        <span className="landing-status"><i /> GELİŞTİRME SÜRÜYOR</span>
      </header>

      <section className="landing-hero">
        <motion.div
          className="landing-kicker"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          ARAÇ TANIMA VE DEĞERLEME PLATFORMU
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08, duration: 0.55 }}
        >
          Aracını tanımaya<br />
          <span>ilk adımı at.</span>
        </motion.h1>
        <p className="landing-lead">
          Aracının fotoğrafını çek veya yükle. Şu an fotoğraf alma ve önizleme
          adımları hazır; yapay zekâ ile araç tanıma ve piyasa verisi bağlantıları
          geliştirme aşamasındadır.
        </p>
        <div className="landing-actions">
          <a className="landing-button landing-button-primary" href="/">
            Fotoğrafla başla <span aria-hidden="true">↗</span>
          </a>
          <a className="landing-button landing-button-secondary" href="#features">
            Geliştirme planını gör
          </a>
        </div>
        <div className="landing-note">
          <span className="landing-note-dot" />
          Şeffaf geliştirme: Henüz bağlı olmayan özellikler aktifmiş gibi sunulmaz.
        </div>
      </section>

      <section className="landing-feature-section" id="features">
        <div className="landing-section-heading">
          <span>MEVCUT DURUM</span>
          <h2>Adım adım, doğrulanabilir geliştirme.</h2>
        </div>
        <div className="landing-feature-grid">
          <article className="landing-feature landing-feature-ready">
            <span className="landing-feature-icon" aria-hidden="true">▧</span>
            <span className="landing-feature-state">HAZIR · CİHAZ TESTİ BEKLİYOR</span>
            <h3>Fotoğraf alma ve yükleme</h3>
            <p>Kamera akışı ve JPG, PNG, WEBP fotoğraf seçimi için arayüz hazır. Gerçek cihaz testi henüz yapılmadı.</p>
          </article>
          <article className="landing-feature">
            <span className="landing-feature-icon" aria-hidden="true">⌕</span>
            <span className="landing-feature-state">SONRAKİ AŞAMA</span>
            <h3>Yapay zekâ ile araç tanıma</h3>
            <p>Marka, model, kasa ve yıl tespiti için gerçek bir tanıma servisi henüz bağlanmadı.</p>
          </article>
          <article className="landing-feature">
            <span className="landing-feature-icon" aria-hidden="true">₺</span>
            <span className="landing-feature-state">SONRAKİ AŞAMA</span>
            <h3>Türkiye piyasa verisi</h3>
            <p>Gerçek ilan kaynakları, tarih ve güven seviyesiyle fiyat aralığı sunma altyapısı henüz tamamlanmadı.</p>
          </article>
          <article className="landing-feature">
            <span className="landing-feature-icon" aria-hidden="true">♫</span>
            <span className="landing-feature-state">İLERİ AŞAMA</span>
            <h3>Motor sesi analizi</h3>
            <p>Ses kaydı üzerinden analiz şu an uygulamada bulunmuyor; ayrı bir geliştirme adımıdır.</p>
          </article>
        </div>
      </section>

      <footer className="landing-footer">
        <span>© {new Date().getFullYear()} B@M Auto Sense</span>
        <span>Gerçek veri. Açık durum. Kontrollü geliştirme.</span>
      </footer>
    </main>
  );
}
