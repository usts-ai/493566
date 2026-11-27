import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Profil, profilLabels } from '../data/mock';

interface HeroBannerProps {
  profil: Profil;
}

const titres: Record<Profil, { titre: string; sous: string }> = {
  agence: {
    titre: 'Pilotage locatif intelligent',
    sous: 'Gérez les interventions de votre parc, du matching au paiement sous séquestre.',
  },
  prestataire: {
    titre: 'Vos missions, simplifiées',
    sous: 'Recevez les demandes adaptées à votre métier, envoyez devis et planifiez en un clic.',
  },
  particulier: {
    titre: 'Votre logement entre de bonnes mains',
    sous: 'Créez une demande, comparez les devis et suivez l\'intervention en toute transparence.',
  },
};

const HeroBanner: React.FC<HeroBannerProps> = ({ profil }) => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 300], [0, 80]);
  const opacity = useTransform(scrollY, [0, 250], [1, 0.4]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const content = titres[profil];

  return (
    <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl mb-6 sm:mb-8">
      <motion.div style={{ y: mounted ? y : 0 }} className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1400&q=80"
          alt="Immeuble moderne"
          className="w-full h-full object-cover scale-110"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(135deg, rgba(26,46,31,0.92) 0%, rgba(53,94,59,0.75) 45%, rgba(74,144,226,0.55) 100%)',
          }}
        />
      </motion.div>

      <motion.div
        style={{ opacity: mounted ? opacity : 1 }}
        className="relative px-5 sm:px-8 lg:px-12 py-10 sm:py-14 lg:py-16"
      >
        <motion.div
          key={profil}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <motion.span
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[11px] font-semibold mb-4"
            style={{
              background: 'rgba(255,255,255,0.15)',
              color: '#D2B48C',
              border: '1px solid rgba(255,255,255,0.2)',
              fontFamily: 'Outfit, sans-serif',
              backdropFilter: 'blur(8px)',
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#4A90E2' }} />
            Espace {profil} · {profilLabels[profil]}
          </motion.span>

          <h1
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white max-w-2xl leading-[1.1]"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            {content.titre.split(' ').map((word, i) => (
              <motion.span
                key={`${profil}-${word}-${i}`}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.08, duration: 0.45 }}
                className="inline-block mr-[0.3em]"
              >
                {word}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.55 }}
            className="mt-3 sm:mt-4 text-sm sm:text-base max-w-xl leading-relaxed"
            style={{ color: 'rgba(255,255,255,0.78)', fontFamily: 'Outfit, sans-serif' }}
          >
            {content.sous}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="mt-6 flex flex-wrap gap-3"
          >
            <motion.button
              type="button"
              whileHover={{ scale: 1.04, boxShadow: '0 8px 30px rgba(74,144,226,0.4)' }}
              whileTap={{ scale: 0.97 }}
              className="px-5 py-2.5 rounded-full text-sm font-semibold text-white"
              style={{ background: '#4A90E2', fontFamily: 'Outfit, sans-serif' }}
            >
              Créer une intervention
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ scale: 1.04, backgroundColor: 'rgba(255,255,255,0.2)' }}
              whileTap={{ scale: 0.97 }}
              className="px-5 py-2.5 rounded-full text-sm font-semibold text-white"
              style={{
                background: 'rgba(255,255,255,0.1)',
                border: '1px solid rgba(255,255,255,0.3)',
                fontFamily: 'Outfit, sans-serif',
              }}
            >
              Voir le matching
            </motion.button>
          </motion.div>
        </motion.div>

        <div className="hidden lg:flex absolute right-10 bottom-8 gap-3">
          {['KYC/KYB', 'Séquestre', 'E-signature'].map((tag, i) => (
            <motion.span
              key={tag}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 + i * 0.1 }}
              className="px-3 py-1.5 rounded-lg text-[11px] font-medium text-white/90"
              style={{
                background: 'rgba(255,255,255,0.12)',
                backdropFilter: 'blur(6px)',
                fontFamily: 'Outfit, sans-serif',
              }}
            >
              {tag}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default HeroBanner;
