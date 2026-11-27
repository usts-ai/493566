import React from 'react';
import { motion } from 'framer-motion';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { chartData, statutRepartition } from '../data/mock';

const ChartsPanel: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.6 }}
        className="lg:col-span-3 rounded-2xl p-4 sm:p-6"
        style={{
          background: '#fff',
          boxShadow: '0 4px 24px rgba(53,94,59,0.06)',
          border: '1px solid rgba(53,94,59,0.08)',
        }}
      >
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 mb-5">
          <div>
            <h3
              className="text-lg font-bold"
              style={{ color: '#1a2e1f', fontFamily: 'Syne, sans-serif' }}
            >
              Activité mensuelle
            </h3>
            <p className="text-xs mt-0.5" style={{ color: '#7D7D7D', fontFamily: 'Outfit, sans-serif' }}>
              Interventions, devis et volume sous séquestre
            </p>
          </div>
          <div className="flex flex-wrap gap-3 text-[11px]" style={{ fontFamily: 'Outfit, sans-serif' }}>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#4A90E2' }} />
              Interventions
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#D2B48C' }} />
              Devis
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#355E3B' }} />
              Revenus (k€)
            </span>
          </div>
        </div>
        <div className="h-56 sm:h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
              <defs>
                <linearGradient id="gInter" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#4A90E2" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="#4A90E2" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gDevis" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#D2B48C" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="#D2B48C" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gRev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#355E3B" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#355E3B" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(125,125,125,0.15)" />
              <XAxis dataKey="mois" tick={{ fill: '#7D7D7D', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#7D7D7D', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{
                  borderRadius: 12,
                  border: '1px solid rgba(53,94,59,0.1)',
                  fontFamily: 'Outfit, sans-serif',
                  fontSize: 12,
                }}
              />
              <Area type="monotone" dataKey="interventions" stroke="#4A90E2" strokeWidth={2.5} fill="url(#gInter)" />
              <Area type="monotone" dataKey="devis" stroke="#D2B48C" strokeWidth={2.5} fill="url(#gDevis)" />
              <Area type="monotone" dataKey="revenus" stroke="#355E3B" strokeWidth={2.5} fill="url(#gRev)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="lg:col-span-2 rounded-2xl p-4 sm:p-6"
        style={{
          background: '#fff',
          boxShadow: '0 4px 24px rgba(53,94,59,0.06)',
          border: '1px solid rgba(53,94,59,0.08)',
        }}
      >
        <h3
          className="text-lg font-bold mb-1"
          style={{ color: '#1a2e1f', fontFamily: 'Syne, sans-serif' }}
        >
          Répartition des statuts
        </h3>
        <p className="text-xs mb-4" style={{ color: '#7D7D7D', fontFamily: 'Outfit, sans-serif' }}>
          Pipeline interventions en cours
        </p>
        <div className="h-44 sm:h-48 relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={statutRepartition}
                cx="50%"
                cy="50%"
                innerRadius={52}
                outerRadius={78}
                paddingAngle={4}
                dataKey="value"
                stroke="none"
              >
                {statutRepartition.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  borderRadius: 12,
                  border: '1px solid rgba(53,94,59,0.1)',
                  fontFamily: 'Outfit, sans-serif',
                  fontSize: 12,
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="grid grid-cols-2 gap-2 mt-2">
          {statutRepartition.map((s) => (
            <div key={s.name} className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: s.color }} />
              <span className="text-xs truncate" style={{ color: '#7D7D7D', fontFamily: 'Outfit, sans-serif' }}>
                {s.name}
              </span>
              <span className="text-xs font-semibold ml-auto" style={{ color: '#1a2e1f', fontFamily: 'Outfit, sans-serif' }}>
                {s.value}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default ChartsPanel;
