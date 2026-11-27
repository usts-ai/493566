import React from 'react';
import { motion } from 'framer-motion';
import { Intervention } from '../data/mock';

interface InterventionListProps {
  items: Intervention[];
}

const urgenceStyle: Record<string, { bg: string; color: string; label: string }> = {
  faible: { bg: 'rgba(125,125,125,0.12)', color: '#7D7D7D', label: 'Faible' },
  moyenne: { bg: 'rgba(210,180,140,0.25)', color: '#8B6914', label: 'Moyenne' },
  haute: { bg: 'rgba(74,144,226,0.15)', color: '#2E6BB0', label: 'Haute' },
  critique: { bg: 'rgba(198,40,40,0.12)', color: '#C62828', label: 'Critique' },
};

const InterventionList: React.FC<InterventionListProps> = ({ items }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.55 }}
      className="rounded-2xl overflow-hidden"
      style={{
        background: '#fff',
        boxShadow: '0 4px 24px rgba(53,94,59,0.06)',
        border: '1px solid rgba(53,94,59,0.08)',
      }}
    >
      <div className="px-4 sm:px-6 py-4 sm:py-5 flex items-center justify-between" style={{ borderBottom: '1px solid rgba(53,94,59,0.08)' }}>
        <div>
          <h3 className="text-lg font-bold" style={{ color: '#1a2e1f', fontFamily: 'Syne, sans-serif' }}>
            Interventions récentes
          </h3>
          <p className="text-xs mt-0.5" style={{ color: '#7D7D7D', fontFamily: 'Outfit, sans-serif' }}>
            Suivi de bout en bout — matching, devis, séquestre
          </p>
        </div>
        <motion.button
          type="button"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          className="hidden sm:inline-flex px-4 py-2 rounded-full text-xs font-semibold text-white"
          style={{ background: 'linear-gradient(135deg, #355E3B, #4A90E2)', fontFamily: 'Outfit, sans-serif' }}
        >
          Nouvelle demande
        </motion.button>
      </div>

      <div className="divide-y" style={{ borderColor: 'rgba(53,94,59,0.06)' }}>
        {items.map((item, i) => {
          const urg = urgenceStyle[item.urgence];
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              whileHover={{ backgroundColor: 'rgba(74,144,226,0.04)' }}
              className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 px-4 sm:px-6 py-4 cursor-pointer"
            >
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden shrink-0">
                  <img src={item.image} alt={item.titre} className="w-full h-full object-cover" loading="lazy" />
                  <div
                    className="absolute inset-0"
                    style={{ background: 'linear-gradient(to top, rgba(26,46,31,0.35), transparent)' }}
                  />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[10px] font-mono" style={{ color: '#7D7D7D' }}>{item.id}</span>
                    <span
                      className="px-2 py-0.5 rounded-full text-[10px] font-semibold"
                      style={{ background: urg.bg, color: urg.color, fontFamily: 'Outfit, sans-serif' }}
                    >
                      {urg.label}
                    </span>
                  </div>
                  <p
                    className="font-semibold text-sm sm:text-base truncate"
                    style={{ color: '#1a2e1f', fontFamily: 'Outfit, sans-serif' }}
                  >
                    {item.titre}
                  </p>
                  <p className="text-xs truncate" style={{ color: '#7D7D7D', fontFamily: 'Outfit, sans-serif' }}>
                    {item.logement} · {item.type}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-4 sm:gap-6 pl-[68px] sm:pl-0">
                <div className="text-left sm:text-right">
                  <p className="text-xs font-medium" style={{ color: '#355E3B', fontFamily: 'Outfit, sans-serif' }}>
                    {item.statut}
                  </p>
                  <p className="text-[11px]" style={{ color: '#7D7D7D', fontFamily: 'Outfit, sans-serif' }}>
                    {item.prestataire}
                    {item.confiance > 0 ? ` · ${item.confiance}/5` : ''}
                  </p>
                </div>
                <div className="text-right min-w-[72px]">
                  <p className="text-sm font-bold" style={{ color: '#1a2e1f', fontFamily: 'Syne, sans-serif' }}>
                    {item.montant}
                  </p>
                  <p className="text-[11px]" style={{ color: '#7D7D7D', fontFamily: 'Outfit, sans-serif' }}>
                    {item.date}
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default InterventionList;
