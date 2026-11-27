import React from 'react';
import { motion } from 'framer-motion';
import { Prestataire } from '../data/mock';

interface MatchingPanelProps {
  items: Prestataire[];
}

const MatchingPanel: React.FC<MatchingPanelProps> = ({ items }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.55 }}
    >
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 mb-4">
        <div>
          <h3 className="text-lg font-bold" style={{ color: '#1a2e1f', fontFamily: 'Syne, sans-serif' }}>
            Matching automatique
          </h3>
          <p className="text-xs mt-0.5" style={{ color: '#7D7D7D', fontFamily: 'Outfit, sans-serif' }}>
            Métier · zone · disponibilité · indice de confiance
          </p>
        </div>
        <div className="flex gap-2">
          <span
            className="px-3 py-1.5 rounded-full text-[11px] font-semibold"
            style={{ background: 'rgba(74,144,226,0.12)', color: '#4A90E2', fontFamily: 'Outfit, sans-serif' }}
          >
            Appel d&apos;offres · 3 devis
          </span>
          <span
            className="px-3 py-1.5 rounded-full text-[11px] font-semibold"
            style={{ background: 'rgba(210,180,140,0.25)', color: '#8B6914', fontFamily: 'Outfit, sans-serif' }}
          >
            Choix direct
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4">
        {items.map((p, i) => (
          <motion.article
            key={p.id}
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.45 }}
            whileHover={{ y: -8, transition: { duration: 0.25 } }}
            className="group rounded-2xl overflow-hidden cursor-pointer"
            style={{
              background: '#fff',
              boxShadow: '0 4px 24px rgba(53,94,59,0.06)',
              border: '1px solid rgba(53,94,59,0.08)',
            }}
          >
            <div className="relative h-36 overflow-hidden">
              <motion.img
                src={p.image}
                alt={p.nom}
                className="w-full h-full object-cover"
                loading="lazy"
                whileHover={{ scale: 1.08 }}
                transition={{ duration: 0.5 }}
              />
              <div
                className="absolute inset-0"
                style={{ background: 'linear-gradient(to top, rgba(26,46,31,0.75), transparent 60%)' }}
              />
              <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
                <span
                  className="text-[10px] uppercase tracking-wider font-semibold text-white/90"
                  style={{ fontFamily: 'Outfit, sans-serif' }}
                >
                  {p.metier}
                </span>
                <span
                  className="px-2 py-0.5 rounded-full text-[11px] font-bold"
                  style={{ background: 'rgba(255,255,255,0.95)', color: '#355E3B', fontFamily: 'Outfit, sans-serif' }}
                >
                  {p.confiance}/5
                </span>
              </div>
            </div>
            <div className="p-4">
              <h4 className="font-bold text-sm" style={{ color: '#1a2e1f', fontFamily: 'Syne, sans-serif' }}>
                {p.nom}
              </h4>
              <p className="text-xs mt-1" style={{ color: '#7D7D7D', fontFamily: 'Outfit, sans-serif' }}>
                {p.zone}
              </p>
              <p className="text-xs mt-0.5 font-medium" style={{ color: '#4A90E2', fontFamily: 'Outfit, sans-serif' }}>
                {p.disponibilite}
              </p>
              <div className="mt-3 flex items-center justify-between">
                <span className="text-[11px]" style={{ color: '#7D7D7D', fontFamily: 'Outfit, sans-serif' }}>
                  {p.avis} avis
                </span>
                <motion.span
                  whileHover={{ scale: 1.05 }}
                  className="text-[11px] font-semibold px-3 py-1 rounded-full text-white opacity-90 group-hover:opacity-100"
                  style={{ background: '#355E3B', fontFamily: 'Outfit, sans-serif' }}
                >
                  Contacter
                </motion.span>
              </div>
              <div className="mt-3 h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(53,94,59,0.1)' }}>
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${(p.confiance / 5) * 100}%` }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.1, duration: 0.8 }}
                  className="h-full rounded-full"
                  style={{ background: 'linear-gradient(90deg, #355E3B, #4A90E2)' }}
                />
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </motion.div>
  );
};

export default MatchingPanel;
