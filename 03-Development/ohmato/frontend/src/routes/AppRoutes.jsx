import { BrowserRouter, Routes, Route } from "react-router-dom";
import { motion } from "motion/react";
import { Zap, Store } from "lucide-react";
import { BRAND_ASSETS } from "../assets/assets";

function UnderDevelopmentPage() {
  return (
    <div className="ohmato-page">
      <div className="ohmato-grid-overlay" aria-hidden="true" />

      {/* Compact Top Header */}
      <header className="ohmato-header">
        <div className="ohmato-container">
          <motion.div
            className="ohmato-header-inner"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <a href="/" className="ohmato-brand-link" aria-label="Ohmato Home">
              <img
                src={BRAND_ASSETS.fullLogo}
                alt="Ohmato"
                className="ohmato-full-logo"
              />
            </a>

            <div className="ohmato-status-pill">
              <span className="ohmato-pulse-dot" />
              <span>Under Development · 2027</span>
            </div>
          </motion.div>
        </div>
      </header>

      {/* Compact Single-Screen Main Section */}
      <main className="ohmato-main">
        <div className="ohmato-container">
          <section className="ohmato-hero">
            <motion.div
              className="ohmato-badge-halo"
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
            >
              <img
                src={BRAND_ASSETS.omegaBadge}
                alt="Ohmato Omega Badge"
                className="ohmato-badge-img"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.06 }}
            >
              <h1 className="ohmato-title">
                Next-Gen Electric Innovation.{" "}
                <span className="ohmato-title-accent">Growing Big in 2027.</span>
              </h1>

              <p className="ohmato-subtitle">
                We are actively building high-quality electric &amp; revolutionary DC
                products—powered by two focused platforms:
              </p>
            </motion.div>

            {/* Two Short, Smart Core Cards: Ohmato & Ohmato Plus */}
            <motion.div
              className="ohmato-dual-grid"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.14 }}
            >
              <article className="ohmato-card">
                <div className="ohmato-card-top">
                  <div className="ohmato-card-icon">
                    <Zap size={20} strokeWidth={2.2} />
                  </div>
                  <span className="ohmato-card-tag">Direct to Customer</span>
                </div>
                <h2 className="ohmato-card-title">Ohmato</h2>
                <p className="ohmato-card-desc">
                  High-quality electric products delivered directly to everyday customers.
                </p>
              </article>

              <article className="ohmato-card ohmato-card-plus">
                <div className="ohmato-card-top">
                  <div className="ohmato-card-icon">
                    <Store size={20} strokeWidth={2.2} />
                  </div>
                  <span className="ohmato-card-tag">Wholesale B2B</span>
                </div>
                <h2 className="ohmato-card-title">Ohmato Plus</h2>
                <p className="ohmato-card-desc">
                  Our wholesale network connecting and supplying retail stores directly.
                </p>
              </article>
            </motion.div>
          </section>
        </div>
      </main>

      {/* Minimal Footer */}
      <footer className="ohmato-footer">
        <div className="ohmato-container ohmato-footer-inner">
          <span>© OHMATO · Electric &amp; DC Technology</span>
          <span>Currently Under Development · Scaling in 2027</span>
        </div>
      </footer>
    </div>
  );
}

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<UnderDevelopmentPage />} />
        <Route path="*" element={<UnderDevelopmentPage />} />
      </Routes>
    </BrowserRouter>
  );
}
