import React from 'react';
import { motion } from 'framer-motion';

const socials = [
  { label: 'LinkedIn', href: '#' },
  { label: 'X', href: '#' },
  { label: 'Instagram', href: '#' },
  { label: 'YouTube', href: '#' },
];

const liens = [
  { label: 'Mentions légales', href: '#' },
  { label: 'Politique de confidentialité', href: '#' },
  { label: 'CGU', href: '#' },
  { label: 'RGPD', href: '#' },
  { label: 'Contact', href: '#' },
];

const Footer: React.FC = () => {
  return (
    <footer
      className="relative mt-16 overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #1a2e1f 0%, #355E3B 45%, #2a4a8a 100%)' }}
    >
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 50%, #4A90E2 0%, transparent 40%), radial-gradient(circle at 80% 20%, #D2B48C 0%, transparent 35%)',
        }}
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          <div>
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="inline-flex items-center gap-2 mb-4"
            >
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: 'rgba(255,255,255,0.15)' }}
              >
                <span className="text-white font-bold text-lg" style={{ fontFamily: 'Syne, sans-serif' }}>Y</span>
              </div>
              <span className="text-2xl font-extrabold text-white" style={{ fontFamily: 'Syne, sans-serif' }}>
                Yanxy
              </span>
            </motion.div>
            <p className="text-sm leading-relaxed max-w-xs" style={{ color: 'rgba(255,255,255,0.7)', fontFamily: 'Outfit, sans-serif' }}>
              La plateforme qui connecte agences, particuliers et artisans pour des interventions fluides, sécurisées et traçables.
            </p>
          </div>

          <div>
            <h4
              className="text-xs uppercase tracking-[0.2em] mb-4"
              style={{ color: '#D2B48C', fontFamily: 'Outfit, sans-serif' }}
            >
              Légal
            </h4>
            <ul className="space-y-2.5">
              {liens.map((l) => (
                <li key={l.label}>
                  <motion.a
                    href={l.href}
                    whileHover={{ x: 6, color: '#fff' }}
                    className="inline-block text-sm"
                    style={{ color: 'rgba(255,255,255,0.65)', fontFamily: 'Outfit, sans-serif' }}
                  >
                    {l.label}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4
              className="text-xs uppercase tracking-[0.2em] mb-4"
              style={{ color: '#D2B48C', fontFamily: 'Outfit, sans-serif' }}
            >
              Réseaux
            </h4>
            <div className="flex flex-wrap gap-3">
              {socials.map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  whileHover={{ y: -4, scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-4 py-2 rounded-full text-sm font-medium"
                  style={{
                    background: 'rgba(255,255,255,0.1)',
                    color: '#fff',
                    border: '1px solid rgba(255,255,255,0.2)',
                    fontFamily: 'Outfit, sans-serif',
                  }}
                >
                  {s.label}
                </motion.a>
              ))}
            </div>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="mt-6 p-4 rounded-2xl"
              style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)' }}
            >
              <p className="text-xs mb-1" style={{ color: '#D2B48C', fontFamily: 'Outfit, sans-serif' }}>
                Pilote Toulouse
              </p>
              <p className="text-sm text-white font-medium" style={{ fontFamily: 'Outfit, sans-serif' }}>
                Lancement prévu — mai 2027
              </p>
            </motion.div>
          </div>
        </div>

        <div
          className="mt-12 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3"
          style={{ borderTop: '1px solid rgba(255,255,255,0.12)' }}
        >
          <p className="text-xs" style={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'Outfit, sans-serif' }}>
            © 2026 Yanxy. Tous droits réservés. Hébergement UE · conforme RGPD.
          </p>
          <p className="text-xs" style={{ color: 'rgba(255,255,255,0.4)', fontFamily: 'Outfit, sans-serif' }}>
            Séquestre · Signature électronique · KYC/KYB
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
