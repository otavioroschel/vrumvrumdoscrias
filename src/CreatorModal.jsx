import React from 'react';
import { X, Trophy, Car } from 'lucide-react';

// ==========================================
// FUNÇÕES DE CORES (Idênticas ao CarCard)
// ==========================================
const getTierColor = (tier) => {
  const colors = {
    'S+': 'bg-red-800 text-white',
    'S': 'bg-red-300 text-red-900',
    'A': 'bg-orange-300 text-orange-900',
    'B': 'bg-yellow-300 text-yellow-900',
    'C': 'bg-gray-300 text-gray-900',
  };
  return colors[tier] || 'bg-gray-700 text-white';
};

const classColors = {
  'D': 'bg-gray-500 text-white',
  'C': 'bg-blue-500 text-white',
  'B': 'bg-orange-500 text-white',
  'A': 'bg-red-600 text-white',
  'S1': 'bg-purple-600 text-white',
  'S2': 'bg-teal-500 text-white',
  'X': 'bg-green-700 text-white',
};

const getRaceTypeColor = (type) => {
  const safeType = type ? type.trim().toUpperCase() : "";
  const colors = {
    'ROAD': 'bg-[#165EB1] text-white',
    'DIRT': 'bg-[#753C13] text-white',
    'CROSS COUNTRY': 'bg-[#FDE093] text-[#56492F]',
    'OUTRO': 'bg-[#683F92] text-white',
  };
  return colors[safeType] || 'bg-gray-900 text-gray-300';
};

export default function CreatorModal({ isOpen, onClose, creatorName, allCars }) {
  if (!isOpen) return null;

  // Filtra apenas os carros que foram adicionados por esse criador específico
  const creatorCars = allCars.filter(car => 
    car['Adicionado por:'] && 
    car['Adicionado por:'].toLowerCase() === creatorName.toLowerCase()
  );

  return (
    <div className="fixed inset-0 bg-black/80 z-[70] flex items-center justify-center p-4 backdrop-blur-sm animate-fadeIn" onClick={onClose}>
      <div 
        className="bg-gray-900 border border-gray-700 rounded-xl p-6 max-w-2xl w-full relative shadow-2xl flex flex-col max-h-[85vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors bg-gray-800 rounded-full p-1"
        >
          <X size={20} />
        </button>

        {/* Cabeçalho do Modal */}
        <div className="flex items-center gap-4 mb-6 border-b border-gray-800 pb-5">
          <div className="bg-blue-600/20 p-3 rounded-xl text-blue-500 border border-blue-500/30 shadow-[0_0_15px_rgba(37,99,235,0.2)]">
            <Trophy size={28} />
          </div>
          <div>
            <h2 className="text-2xl font-black text-white uppercase tracking-wider">
              Garagem do <span className="text-blue-500">{creatorName}</span>
            </h2>
            <p className="text-gray-400 font-bold text-sm tracking-widest mt-1">
              TOTAL DE CONTRIBUIÇÕES: <span className="text-white bg-gray-800 px-2 py-0.5 rounded ml-1 border border-gray-700">{creatorCars.length}</span>
            </p>
          </div>
        </div>

        {/* Lista Compacta de Carros */}
        <div className="overflow-y-auto pr-2 space-y-2 custom-scrollbar">
          {creatorCars.map((car, idx) => (
            <div key={idx} className="flex items-center justify-between bg-gray-800 p-3 rounded-lg border border-gray-700 hover:border-blue-500/50 transition-colors group">
              
              {/* Nome do Carro */}
              <div className="flex items-center gap-3 overflow-hidden">
                <Car size={16} className="text-gray-500 group-hover:text-blue-400 shrink-0 transition-colors" />
                <span className="font-bold text-white uppercase truncate text-sm">
                  {car['CARRO']}
                </span>
              </div>
              
              {/* Tags com as Cores Oficiais */}
              <div className="flex items-center gap-1.5 shrink-0 ml-4">
                <span className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase tracking-wider shadow-sm ${classColors[car['CLASSE']] || 'bg-gray-600 text-white'}`}>
                  {car['CLASSE']}
                </span>
                
                <span className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase tracking-wider shadow-sm hidden sm:inline-block ${getRaceTypeColor(car['TIPO DE CORRIDA'])}`}>
                  {car['TIPO DE CORRIDA']}
                </span>
                
                <span className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase tracking-wider shadow-sm ${getTierColor(car['AVALIAÇÃO 1'])}`}>
                  Tier {car['AVALIAÇÃO 1']}
                </span>
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
}