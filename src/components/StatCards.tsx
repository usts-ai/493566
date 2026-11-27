import React from 'react';
import { motion } from 'framer-motion';
import { StatItem } from '../data/mock';

interface StatCardsProps {
  stats: StatItem[];
}

const StatCards: React.FC<StatCardsProps> = ({ stats }) => {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
      {stats.map((stat, i) => (
        <motion.div
          key={stat.id}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 + i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -6, transition: { duration: 0.25 } }}
          className="relative overflow-hidden rounded-2xl p-4 sm:p-5 cursor-default"
          style={{
            background: '#fff',
            boxShadow: '0 4px 24px rgba(53,94,59,0.06)',
            border: '1px solid rgba(53,94,59,0.08)',
          }}
        >
          <div
            className="absolute top-0 right-0 w-20 h-20 rounded-full blur-2xl opacity-30"
            style={{ background: stat.accent, transform: 'translate(30%, -30%)' }}
          />
          <p
            className="text-[11px] sm:text-xs font-medium mb-2 truncate"
            style={{ color: '#7D7D7D', fontFamily: 'Outfit, sans-serif' }}
          >
            {stat.label}
          </p>
          <p
            className="text-2xl sm:text-3xl font-bold tracking-tight"
            style={{ color: '#1a2e1f', fontFamily: 'Syne, sans-serif' }}
          >
            {stat.value}
          </p>
          <div className="mt-2 flex items-center gap-1.5">
            <span
              className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] sm:text-xs font-semibold"
              style={{
                background: stat.positive ? 'rgba(53,94,59,0.12)' : 'rgba(198,40,40,0.1)',
                color: stat.positive ? '#355E3B' : '#C62828',
                fontFamily: 'Outfit, sans-serif',
              }}
            >
              {stat.delta}
            </span>
            <span className="text-[10px] hidden sm:inline" style={{ color: '#7D7D7D', fontFamily: 'Outfit, sans-serif' }}>
              vs mois dernier
            </span>
          </div>
          <motion.div
            className="absolute bottom-0 left-0 right-0 h-1"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.4 + i * 0.1, duration: 0.6 }}
            style={{ background: stat.accent, transformOrigin: 'left' }}
          />
        </motion.div>
      ))}
    </div>
  );
};

export default StatCards;
