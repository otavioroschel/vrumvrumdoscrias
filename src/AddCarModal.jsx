import React, { useState, useEffect } from 'react';
import { X, Send } from 'lucide-react';
import PasswordModal from './PasswordModal';
import carrosData from './carrosForza.json';

const FEATURE_OPTIONS = [
  'All Around',
  'Arrancada',
  'Velocidade Final',
  'Handling',
  'Difícil de Guiar'
];

const API_URL = "https://script.google.com/macros/s/AKfycby0QcyctM34ewyVNu4VLKeUfe2cyimNe10QnywnD9SUh0r7D0z4AT7VxwbIM-56yHbgiw/exec";

const FORM_VAZIO = {
  carro: '',
  classe: 'A',
  tipo: 'ROAD',
  codigo: '',
  avaliacao: 'A',
  caracteristica: [],
  notas: '',
  criador: '',
};

const raridadeColors = {
  'COMMON': 'bg-gray-600',
  'RARE': 'bg-blue-600',
  'EPIC': 'bg-purple-600',
  'LEGENDARY': 'bg-yellow-600',
  'FORZA EDITION': 'bg-teal-500'
};

const classColors = {
  'D': 'bg-gray-500',
  'C': 'bg-blue-500',
  'B': 'bg-orange-500',
  'A': 'bg-red-600',
  'S1': 'bg-purple-600',
  'S2': 'bg-teal-500',
  'X': 'bg-green-700',
};

export default function AddCarModal({ isOpen, onClose, carToEdit }) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState(FORM_VAZIO);
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  // Estados para o Autocomplete
  const [sugestoes, setSugestoes] = useState([]);
  const [mostrarSugestoes, setMostrarSugestoes] = useState(false);

  // Efeito para preencher o formulário caso seja uma Edição
  useEffect(() => {
    if (carToEdit) {
      setFormData({
        carro: carToEdit['CARRO'] || '',
        classe: carToEdit['CLASSE'] || 'A',
        tipo: carToEdit['TIPO DE CORRIDA'] || 'ROAD',
        codigo: carToEdit['CÓDIGO 1'] || '',
        avaliacao: carToEdit['AVALIAÇÃO 1'] || 'A',
        caracteristica: carToEdit['CARACTERÍSTICA 1'] ? carToEdit['CARACTERÍSTICA 1'].split(',').map(s => s.trim()) : [],
        notas: carToEdit['NOTAS/INFORMAÇÕES'] || '',
        criador: carToEdit['Adicionado por:'] || '',
      });
    } else {
      setFormData(FORM_VAZIO);
    }
  }, [carToEdit, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  // Função do Autocomplete ao digitar
  const handleCarroChange = (e) => {
    const valor = e.target.value;
    
    setFormData(prev => ({ ...prev, carro: valor }));
    setMostrarSugestoes(true);

    if (valor.length < 2) {
      setSugestoes([]);
      return;
    }

    const termo = valor.toLowerCase();
    const resultados = carrosData
      .filter(item => item.carro.toLowerCase().includes(termo))
      .slice(0, 10);

    setSugestoes(resultados);
  };

  // Função ao clicar na sugestão da lista
  const selecionarCarro = (carroObj) => {
    setFormData(prev => ({
      ...prev,
      carro: carroObj.carro,
      // Se o carro no JSON tiver classe, ele já troca o select pra você!
      classe: carroObj.classe || prev.classe 
    }));
    
    setSugestoes([]); 
    setMostrarSugestoes(false);
  };

  const toggleFeature = (feat) => {
    setFormData(prev => {
      const atuais = prev.caracteristica;
      if (atuais.includes(feat)) {
        return { ...prev, caracteristica: atuais.filter(f => f !== feat) };
      } else {
        return { ...prev, caracteristica: [...atuais, feat] };
      }
    });
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setIsAuthOpen(true); 
  };

  const executeSave = async (senha) => {
    setLoading(true);
    try {
      const isEditing = !!carToEdit;

      // Pega o ID com todas as letras possíveis pra evitar erro de maiúscula/minúscula do CSV
      const carId = isEditing 
        ? (carToEdit['ID'] || carToEdit['id'] || carToEdit['Id']) 
        : crypto.randomUUID();

      // A TRAVA: Se for edição e o ID sumiu, o sistema te avisa e barra o erro de CORS
      if (isEditing && !carId) {
        alert("O React perdeu o ID desse carro! Aperte F5 na página para forçar a leitura da planilha e tente editar de novo.");
        setLoading(false);
        return;
      }

      const dadosParaEnviar = {
        passcode: senha, 
        action: isEditing ? 'update' : 'create',
        id: carId, // Envia o ID garantido
        ...formData,
        caracteristica: formData.caracteristica.join(', '),
      };

      // Dedo-duro: Aperte F12 e olhe a aba Console para ver exatamente o pacote indo pro Google
      console.log("Pacote indo pro Google:", dadosParaEnviar);

      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(dadosParaEnviar),
      });

      const data = await response.json();

      if (data.status === 'error') {
        throw new Error(data.message);
      }

      setIsAuthOpen(false);
      onClose();
      setTimeout(() => window.location.reload(), 1000);
    } catch (error) {
      setLoading(false);
      alert("Erro ao salvar: " + error.message);
      console.error("Crashou aqui:", error);
    }
  };

  const isEditing = !!carToEdit;

  return (
    <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-fadeIn">
      <div className="bg-gray-900 border border-gray-700 rounded-xl p-6 max-w-lg w-full relative shadow-2xl max-h-[90vh] overflow-y-auto">
        
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors">
          <X size={24} />
        </button>

        <h2 className="text-2xl font-black text-white uppercase italic mb-6">
          {isEditing ? 'Editar' : 'Cadastrar'} <span className="text-blue-500">VrumVrum</span>
        </h2>

        <form onSubmit={handleFormSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            
            {/* INPUT DO CARRO COM AUTOCOMPLETE */}
            <div className="col-span-2 relative">
              <label className="text-xs font-bold text-gray-500 uppercase block mb-1">Nome do Carro</label>
              <input
                required
                name="carro"
                value={formData.carro}
                autoComplete="off" 
                onChange={handleCarroChange}
                onFocus={() => { if (sugestoes.length > 0) setMostrarSugestoes(true); }}
                onBlur={() => setMostrarSugestoes(false)}
                className="w-full bg-gray-800 text-white rounded p-2 outline-none focus:border-blue-500 border border-gray-700 uppercase relative z-10"
                placeholder="Ex: JIMMY 1970 GMC"
              />
              
              {/* CAIXA DE SUGESTÕES ESTILIZADA */}
              {mostrarSugestoes && sugestoes.length > 0 && (
  <ul className="absolute left-0 top-[100%] z-50 w-full bg-gray-800 border border-gray-600 rounded-b mt-[-2px] max-h-48 overflow-y-auto shadow-2xl [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-gray-800 [&::-webkit-scrollbar-thumb]:bg-gray-600">
    {sugestoes.map((sugestao, index) => (
      <li
        key={index}
        onMouseDown={() => selecionarCarro(sugestao)}
        className="px-3 py-2 hover:bg-gray-700 border-b border-gray-700/50 last:border-0 cursor-pointer flex justify-between items-center group transition-colors"
      >
        <span className="font-bold text-gray-200 group-hover:text-white uppercase text-sm truncate pr-2">
          {sugestao.carro}
        </span>
        
        <div className="flex items-center gap-1.5 shrink-0">
          {/* Raridade com cor dinâmica */}
          {sugestao.raridade && (
            <span className={`text-[9px] text-white uppercase font-bold px-1.5 rounded ${raridadeColors[sugestao.raridade] || 'bg-gray-700'}`}>
              {sugestao.raridade}
            </span>
          )}
          
          {/* Classe com as cores do seu Filtro */}
          {sugestao.classe && (
            <span className={`text-[10px] px-1.5 py-0.5 rounded font-black shadow-sm text-white ${classColors[sugestao.classe] || 'bg-gray-600'}`}>
              {sugestao.classe}
            </span>
          )}
          
          {/* PI mantendo o padrão azul */}
          {sugestao.pi && (
            <span className="text-[10px] font-mono font-bold text-blue-400 bg-blue-900/30 px-1 py-0.5 rounded border border-blue-500/30">
              {sugestao.pi}
            </span>
          )}
        </div>
      </li>
    ))}
  </ul>
)}
            </div>

            <div>
              <label className="text-xs font-bold text-gray-500 uppercase block mb-1">Classe</label>
              <select name="classe" value={formData.classe} onChange={handleChange} className="w-full bg-gray-800 text-white rounded p-2 outline-none border border-gray-700">
                <option value="D">D</option>
                <option value="C">C</option>
                <option value="B">B</option>
                <option value="A">A</option>
                <option value="S1">S1</option>
                <option value="S2">S2</option>
                <option value="X">X</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-gray-500 uppercase block mb-1">Tipo de Corrida</label>
              <select name="tipo" value={formData.tipo} onChange={handleChange} className="w-full bg-gray-800 text-white rounded p-2 outline-none border border-gray-700">
                <option value="ROAD">ROAD</option>
                <option value="DIRT">DIRT</option>
                <option value="CROSS COUNTRY">CROSS COUNTRY</option>
                <option value="OUTRO">OUTRO</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-gray-500 uppercase block mb-1">Cód. Compartilhamento</label>
              <input
                name="codigo"
                maxLength={9}
                value={formData.codigo}
                onChange={handleChange}
                className="w-full bg-gray-800 text-white rounded p-2 outline-none focus:border-blue-500 border border-gray-700 tracking-widest font-mono"
                placeholder="123456789"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-gray-500 uppercase block mb-1">Avaliação (Tier)</label>
              <select name="avaliacao" value={formData.avaliacao} onChange={handleChange} className="w-full bg-gray-800 text-white rounded p-2 outline-none border border-gray-700">
                <option value="S+">S+</option>
                <option value="S">S</option>
                <option value="A">A</option>
                <option value="B">B</option>
                <option value="C">C</option>
              </select>
            </div>

            <div className="col-span-2">
              <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">Características (Foco)</label>
              <div className="flex flex-wrap gap-2">
                {FEATURE_OPTIONS.map((feat) => {
                  const isSelected = formData.caracteristica.includes(feat);
                  return (
                    <button
                      key={feat}
                      type="button"
                      onClick={() => toggleFeature(feat)}
                      className={`px-3 py-1.5 rounded text-[11px] font-bold tracking-wide uppercase transition-all border ${
                        isSelected
                          ? 'bg-blue-600 border-blue-500 text-white shadow-md'
                          : 'bg-gray-800 border-gray-700 text-gray-400 hover:border-gray-500 hover:text-gray-300'
                      }`}
                    >
                      {feat}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="col-span-2">
              <label className="text-xs font-bold text-gray-500 uppercase block mb-1">Adicionado por</label>
              <select name="criador" value={formData.criador} onChange={handleChange} className="w-full bg-gray-800 text-white rounded p-2 outline-none border border-gray-700">
                <option value="" disabled>-- SELECIONE --</option>
                <option value="Altafin">Altafin</option>
                <option value="Ana Lumi">Ana Lumi</option>
                <option value="Gudz">Gudz</option>
                <option value="Jojo">Jojo</option>
                <option value="Mama">Mama</option>
                <option value="Nagata">Nagata</option>
                <option value="Tavas">Tavas</option>
                <option value="Tutuba">Tutuba</option>
                <option value="Vinnas">Vinnas</option>
                <option value="Vitinho">Vitinho</option>
              </select>
            </div>

            <div className="col-span-2">
              <label className="text-xs font-bold text-gray-500 uppercase block mb-1">Notas / Informações</label>
              <textarea
                name="notas"
                value={formData.notas}
                onChange={handleChange}
                className="w-full bg-gray-800 text-white rounded p-2 outline-none border border-gray-700 text-sm"
                placeholder="Detalhes sobre o comportamento do carro..."
                rows="2"
              />
            </div>
          </div>

          <button
            disabled={loading}
            type="submit"
            className="w-full mt-4 bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-6 rounded flex items-center justify-center gap-2 uppercase tracking-widest transition-colors disabled:opacity-50 relative z-0"
          >
            {loading ? 'Salvando...' : <><Send size={18} /> {isEditing ? 'Salvar Alterações' : 'Salvar VrumVrum'}</>}
          </button>
        </form>
      </div>

      <PasswordModal 
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onConfirm={executeSave}
        title={isEditing ? "Senha para Editar" : "Senha para Adicionar"}
      />

    </div>
  );
}