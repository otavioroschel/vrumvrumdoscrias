import React from 'react';
import { X, Info } from 'lucide-react';

export default function TierInfoModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  // Array com os dados exatos da sua planilha, usando as cores do CarCard
  const tiers = [
    { tier: 'S+', color: 'bg-red-800 text-white', desc: 'Extremamente broken. Deve existir apenas 1 por Classe e Tipo de Corrida.' },
    { tier: 'S', color: 'bg-red-300 text-red-900', desc: 'Meta. Consegue vitórias com frequência mas pode variar de acordo com o layout da pista.' },
    { tier: 'A', color: 'bg-orange-300 text-orange-900', desc: 'Viável. Pode possuir características mais fortes (ex: manuseio > velocidade).' },
    { tier: 'B', color: 'bg-yellow-300 text-yellow-900', desc: 'Inviável. Consegue ser relativamente competitivo, mas deixa a desejar em alguma característica.' },
    { tier: 'C', color: 'bg-gray-300 text-gray-900', desc: 'Uma bosta.' },
  ];

  return (
    <div className="fixed inset-0 bg-black/80 z-[60] flex items-center justify-center p-4 backdrop-blur-sm animate-fadeIn" onClick={onClose}>
      <div 
        className="bg-gray-900 border border-gray-700 rounded-xl p-6 max-w-lg w-full relative shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors"
        >
          <X size={20} />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="bg-blue-600/20 p-2 rounded-lg text-blue-500">
            <Info size={24} />
          </div>
          <h2 className="text-xl font-bold text-white uppercase tracking-wider">
            Critérios de Avaliação
          </h2>
        </div>

        <div className="space-y-3">
          {tiers.map((t, idx) => (
            <div key={idx} className="flex items-start gap-4 p-3 bg-gray-800 border border-gray-700 rounded-lg hover:border-gray-600 transition-colors">
              <div className={`w-12 shrink-0 py-1 text-center font-bold rounded shadow-sm ${t.color}`}>
                {t.tier}
              </div>
              <p className="text-gray-300 text-sm leading-snug pt-0.5">
                {t.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}