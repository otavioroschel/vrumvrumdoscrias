import React, { useState } from 'react';
import { Copy, Check, User, Pencil, Trash2, Heart } from 'lucide-react'; 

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

const getFeatureColor = (feature) => {
  const safeFeature = feature ? feature.trim().toUpperCase() : "";
  const colors = {
    'ALL AROUND': 'bg-[#185ABC] text-white',
    'ARRANCADA': 'bg-[#126773] text-white',
    'VELOCIDADE FINAL': 'bg-[#673AB7] text-white',
    'HANDLING': 'bg-[#0D7E45] text-white',
    'DIFÍCIL DE GUIAR': 'bg-[#B31412] text-white',
  };
  return colors[safeFeature] || 'bg-gray-700 text-white';
};

const formatShareCode = (code) => {
  if (!code) return '';
  return code.toString().replace(/\s/g, '').replace(/(.{3})/g, '$1 ').trim();
};

export default function CarCard({ car, onEdit, onDelete, onCreatorClick, isFavorited, onFavoriteClick }) {
  const [copied, setCopied] = useState(false);

  const carId = car['ID'] || car['id'];

  const handleCopyCode = () => {
    if (car['CÓDIGO 1']) {
      navigator.clipboard.writeText(formatShareCode(car['CÓDIGO 1']));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="bg-gray-800 rounded-xl overflow-hidden shadow-lg border border-gray-700 hover:border-blue-500 transition-colors flex flex-col h-full relative group/card">

      {/* Imagem */}
      <div className="h-40 w-full overflow-hidden bg-gray-900 border-b border-gray-700 shrink-0 relative">
        {car['Link Imagem'] ? (
          <img src={car['Link Imagem']} alt={car['CARRO']} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-500 text-sm">[Sem Imagem]</div>
        )}

        <div className="absolute top-2 left-2 z-10">
          <button
            onClick={() => onFavoriteClick(carId)}
            className={`p-1.5 rounded-md backdrop-blur-md transition-all border ${
              isFavorited 
                ? 'bg-red-600/20 border-red-500 text-red-500 shadow-[0_0_10px_rgba(239,68,68,0.3)]' 
                : 'bg-black/40 border-white/10 text-gray-400 hover:text-red-500 hover:bg-black/60'
            }`}
            title={isFavorited ? "Remover dos favoritos" : "Adicionar aos favoritos"}
          >
            <Heart size={16} className={isFavorited ? "fill-red-500 animate-scaleUp" : ""} />
          </button>
        </div>

        <div className="absolute top-2 right-2 flex gap-1">
          <button
            onClick={() => onEdit(car)}
            title="Editar"
            className="bg-black/60 hover:bg-blue-600 text-white p-1.5 rounded transition-colors"
          >
            <Pencil size={14} />
          </button>
          <button
            onClick={() => onDelete(carId)}
            title="Deletar"
            className="bg-black/60 hover:bg-red-600 text-white p-1.5 rounded transition-colors"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      <div className="p-4 flex flex-col flex-1">
        <div className="flex justify-between items-start mb-2 gap-2">
          <h2 className="text-xl font-bold text-white uppercase leading-tight">{car['CARRO']}</h2>
          <span className={`px-2 py-1 rounded text-sm font-bold shadow shrink-0 ${classColors[car['CLASSE']] || 'bg-gray-600'}`}>
            {car['CLASSE']}
          </span>
        </div>
        
        <div className="mb-4">
          <div className={`inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-wider shadow-sm ${getRaceTypeColor(car['TIPO DE CORRIDA'])}`}>
            {car['TIPO DE CORRIDA']}
          </div>
        </div>

        <div className="bg-gray-900 p-3 rounded-lg space-y-3 border border-gray-700 flex flex-col justify-center">
          <div className="flex justify-between items-center">
            <span className="text-gray-400 text-sm">Código:</span>
            <button 
              onClick={handleCopyCode}
              title="Clique para copiar"
              className={`flex items-center gap-2 px-2 py-1 rounded transition-all border ${
                copied 
                  ? 'bg-green-900/30 border-green-500/50 text-green-400' 
                  : 'bg-gray-800 border-gray-700 hover:border-blue-500 hover:bg-gray-700 text-blue-400'
              }`}
            >
              <span className="font-mono font-bold tracking-wide">
                {formatShareCode(car['CÓDIGO 1'])}
              </span>
              {copied ? <Check size={14} /> : <Copy size={14} className="opacity-70" />}
            </button>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-gray-400 text-sm">Tier:</span>
            <span className={`px-2 py-0.5 rounded font-bold text-sm ${getTierColor(car['AVALIAÇÃO 1'])}`}>
              {car['AVALIAÇÃO 1']}
            </span>
          </div>

          <div className="flex justify-between items-start">
            <span className="text-gray-400 text-sm mt-0.5 shrink-0">Foco:</span>
            <div className="flex flex-wrap justify-end gap-1.5 pl-4">
              {car['CARACTERÍSTICA 1'] ? (
                car['CARACTERÍSTICA 1'].split(',').map((feat, index) => {
                  const nomeLimpo = feat.trim();
                  if (!nomeLimpo) return null;
                  return (
                    <span 
                      key={index} 
                      className={`text-[11px] px-2 py-0.5 rounded-full font-bold tracking-wide shadow-sm ${getFeatureColor(nomeLimpo)}`}
                    >
                      {nomeLimpo}
                    </span>
                  );
                })
              ) : (
                <span className="text-gray-600 text-sm">-</span>
              )}
            </div>
          </div>

          {/* ✅ Renderização parcial ajustada para NUNCA sumir com a linha */}
          <div className="flex justify-between items-center border-t border-gray-800 pt-2 mt-2">
            <span className="text-gray-500 text-xs uppercase tracking-wider font-bold">Por:</span>
            
            {car['Adicionado por:'] ? (
              <button 
                onClick={() => onCreatorClick(car['Adicionado por:'])}
                title={`Ver todos os carros de ${car['Adicionado por:']}`}
                className="flex items-center gap-1.5 bg-gray-800 hover:bg-gray-700 hover:border-blue-500/50 text-gray-300 hover:text-white transition-all text-xs px-2 py-1 rounded-md border border-gray-700 cursor-pointer"
              >
                <User size={12} className="text-blue-500" />
                <span className="font-semibold">{car['Adicionado por:']}</span>
              </button>
            ) : (
              <span className="flex items-center justify-center w-8 bg-gray-800/50 text-gray-600 text-xs px-2 py-1 rounded-md border border-gray-700/50">
                <span className="font-semibold">-</span>
              </span>
            )}
          </div>
          
        </div>

        <div className="mt-auto pt-4">
          <div className="text-sm text-gray-400 italic border-t border-gray-700 pt-3 min-h-[36px]">
            {car['NOTAS/INFORMAÇÕES'] ? `"${car['NOTAS/INFORMAÇÕES']}"` : ""}
          </div>
        </div>
      </div>
    </div>
  );
}