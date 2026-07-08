import { useState, useEffect, useMemo } from 'react';
import Papa from 'papaparse'; 
import CarCard from './CarCard'; 
import AddCarModal from './AddCarModal';
import PasswordModal from './PasswordModal';
import imagemTutuba from './assets/tutuba.webp';
import { Search, X, Plus, Info, Heart } from 'lucide-react'; 
import TierInfoModal from './TierInfoModal'; 
import CreatorModal from './CreatorModal'; 

const GOOGLE_SHEETS_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vRJtj8oy7g5LhmpBbKFdwCzu0E9VW1hYWxYsPsXdRwC6lVbbmOz0YpkUzex3eKpS37wZ8WUh2idoavB/pub?gid=0&single=true&output=csv";

const classColors = {
  'Todas': 'bg-gray-700',
  'D': 'bg-gray-500',
  'C': 'bg-blue-500',
  'B': 'bg-orange-500',
  'A': 'bg-red-600',
  'S1': 'bg-purple-600',
  'S2': 'bg-teal-500',
  'X': 'bg-green-700',
};

const tierColors = {
  'Todos': 'bg-gray-700',
  'S+': 'bg-red-900',
  'S': 'bg-red-500',
  'A': 'bg-orange-500',
  'B': 'bg-yellow-500',
  'C': 'bg-gray-400',
};

const raceTypeColors = {
  'Todos': 'bg-gray-700 text-white',
  'ROAD': 'bg-[#165EB1] text-white',
  'DIRT': 'bg-[#753C13] text-white',
  'CROSS COUNTRY': 'bg-[#FDE093] text-[#56492F]',
  'OUTRO': 'bg-[#683F92] text-white',
};

function App() {
  const [isTierInfoOpen, setIsTierInfoOpen] = useState(false);
  const [creatorModal, setCreatorModal] = useState({ isOpen: false, name: "" }); 
  
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('vrum_favorites');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

  const [cars, setCars] = useState([]);
  const [search, setSearch] = useState("");
  const [filterClass, setFilterClass] = useState("Todas");
  const [filterTier, setFilterTier] = useState("Todos");
  const [filterRaceType, setFilterRaceType] = useState("Todos");
  
  const [deleteAuth, setDeleteAuth] = useState({ isOpen: false, idToDelete: null });
  
  const [isTubaModalOpen, setIsTubaModalOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [carToEdit, setCarToEdit] = useState(null);
  
  const [tubaKey, setTubaKey] = useState(Date.now());

  useEffect(() => {
    localStorage.setItem('vrum_favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    const urlSempreNova = GOOGLE_SHEETS_CSV_URL + "&timestamp=" + Date.now();
    Papa.parse(urlSempreNova, {
      download: true,
      header: true,
      complete: (results) => {
        const validData = results.data.filter(car => car['CARRO']);
        setCars(validData);
      }
    });
  }, []);

  const handleEdit = (car) => {
    setCarToEdit(car);
    setIsEditModalOpen(true);
  };

  const handleToggleFavorite = (id) => {
    if (!id) return;
    setFavorites(prev => 
      prev.includes(id.toString())
        ? prev.filter(favId => favId !== id.toString())
        : [...prev, id.toString()]
    );
  };

  const API_URL = "https://script.google.com/macros/s/AKfycby0QcyctM34ewyVNu4VLKeUfe2cyimNe10QnywnD9SUh0r7D0z4AT7VxwbIM-56yHbgiw/exec";

  const handleDeleteClick = (id) => {
    setDeleteAuth({ isOpen: true, idToDelete: id });
  };

  const executeDelete = async (senha) => {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" }, 
      body: JSON.stringify({ 
        action: 'delete', 
        id: deleteAuth.idToDelete,
        passcode: senha 
      })
    });

    const data = await response.json();

    if (data.status === 'error') {
      throw new Error(data.message); 
    }

    setDeleteAuth({ isOpen: false, idToDelete: null });
    setTimeout(() => window.location.reload(), 1000);
  };

  useEffect(() => {
    let interval;
    if (isTubaModalOpen) {
      interval = setInterval(() => {
        setTubaKey(Date.now());
      }, 5000); 
    }
    return () => clearInterval(interval);
  }, [isTubaModalOpen]);

  const filteredCars = useMemo(() => {
    return cars.filter(car => {
      const carId = (car['ID'] || car['id'])?.toString();
      
      if (showFavoritesOnly && (!carId || !favorites.includes(carId))) {
        return false;
      }

      const termoBusca = search.toLowerCase();
      const matchNomeCarro = car['CARRO'] ? car['CARRO'].toLowerCase().includes(termoBusca) : false;
      const matchCriador = car['Adicionado por:'] ? car['Adicionado por:'].toLowerCase().includes(termoBusca) : false;
      const matchSearch = matchNomeCarro || matchCriador;

      const matchClass = filterClass === "Todas" || car['CLASSE'] === filterClass;
      const matchTier = filterTier === "Todos" || car['AVALIAÇÃO 1'] === filterTier;
      const safeRaceType = car['TIPO DE CORRIDA'] ? car['TIPO DE CORRIDA'].trim().toUpperCase() : "";
      const matchRaceType = filterRaceType === "Todos" || safeRaceType === filterRaceType;
      
      return matchSearch && matchClass && matchTier && matchRaceType;
    });
  }, [cars, search, filterClass, filterTier, filterRaceType, showFavoritesOnly, favorites]);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white p-4 md:p-8 font-sans relative">
      <header className="max-w-7xl mx-auto mb-8 flex flex-col items-center">
        
        {/* ✅ Nova Barra Superior (Título no centro, Botão na direita) */}
        <div className="w-full flex flex-col md:flex-row items-center justify-between mb-8 gap-4 relative">
          
          {/* Espaçador invisível pra manter o título perfeitamente no centro no PC */}
          <div className="hidden md:block w-48"></div> 

          <h1 className="text-3xl font-black italic uppercase tracking-tighter text-white text-center">
            VRUMVRUM <span className="text-blue-500">FORZA H6 DOS CRIAS</span>
          </h1>

          {/* Botão Minha Garagem no Canto Direito */}
          <div className="w-full md:w-48 flex justify-end">
            <button 
              onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
              className={`w-full md:w-auto border px-4 py-2.5 rounded-lg text-sm font-bold uppercase transition-all flex items-center justify-center gap-2 ${
                showFavoritesOnly 
                  ? 'bg-red-600/10 border-red-500 text-red-500 shadow-[0_0_15px_rgba(239,68,68,0.2)]' 
                  : 'bg-gray-900 border-gray-700 text-gray-400 hover:text-white hover:border-red-500'
              }`}
              title={showFavoritesOnly ? "Mostrar todos os carros" : "Ver meus favoritos"}
            >
              <Heart size={18} className={showFavoritesOnly ? "fill-red-500" : ""} />
              <span>Minha Garagem</span>
            </button>
          </div>

        </div>

        {/* ✅ Barra de Pesquisa volta a ficar centralizada e clean */}
        <div className="w-full max-w-2xl relative mb-8">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input 
            type="text" 
            placeholder="PESQUISAR CARRO OU CRIADOR..." 
            className="w-full bg-gray-900/50 border-b-2 border-gray-700 px-12 py-4 text-xl focus:outline-none focus:border-blue-500 transition-all uppercase placeholder:text-gray-600"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button onClick={() => setSearch("")} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white">
              <X size={20} />
            </button>
          )}
        </div>

        <div className="w-full max-w-4xl mb-6">
          <p className="text-xs font-bold text-gray-500 uppercase mb-2 tracking-widest text-center">Filtrar por Classe</p>
          <div className="flex flex-wrap justify-center gap-2 items-center">
            {Object.keys(classColors).map((c) => (
              <button
                key={c}
                onClick={() => setFilterClass(c)}
                className={`
                  px-4 py-1 rounded-sm font-black text-sm transition-all transform
                  ${filterClass === c ? 'ring-2 ring-white scale-110 z-10' : 'opacity-50 hover:opacity-100'}
                  ${classColors[c]}
                `}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="w-full max-w-4xl mb-12 flex flex-col md:flex-row gap-8 justify-center">
          <div className="flex-1">
            <div className="flex justify-center mb-2">
              <button 
                onClick={() => setIsTierInfoOpen(true)}
                className="flex items-center gap-1.5 text-xs font-bold text-gray-500 hover:text-blue-400 uppercase tracking-widest transition-colors group"
                title="Entenda nossos critérios de avaliação"
              >
                Filtrar por Avaliação
                <Info size={14} className="group-hover:scale-110 transition-transform" />
              </button>
            </div>

            <div className="flex flex-wrap justify-center gap-2">
              {Object.keys(tierColors).map((t) => (
                <button
                  key={t}
                  onClick={() => setFilterTier(t)}
                  className={`
                    px-4 py-1 rounded-sm font-black text-sm transition-all
                    ${filterTier === t ? 'ring-2 ring-white scale-110 z-10' : 'opacity-40 hover:opacity-100'}
                    ${tierColors[t]}
                    ${t === 'C' ? 'text-black' : 'text-white'}
                  `}
                >
                  {t === 'Todos' ? 'TODOS' : t}
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1">
            <p className="text-xs font-bold text-gray-500 uppercase mb-2 tracking-widest text-center">Tipo de Corrida</p>
            <div className="flex flex-wrap justify-center gap-2">
              {Object.keys(raceTypeColors).map((rt) => (
                <button
                  key={rt}
                  onClick={() => setFilterRaceType(rt)}
                  className={`
                    px-3 py-1 rounded-full font-bold text-sm transition-all
                    ${filterRaceType === rt ? 'ring-2 ring-white scale-105 z-10' : 'opacity-50 hover:opacity-100'}
                    ${raceTypeColors[rt]}
                  `}
                >
                  {rt === 'Todos' ? 'TODOS' : rt}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredCars.length > 0 ? (
            filteredCars.map((car, index) => {
              const carId = (car['ID'] || car['id'])?.toString();
              return (
                <CarCard 
                  key={`${car['ID'] || 'vrum'}-${index}`}
                  car={car} 
                  onEdit={handleEdit} 
                  onDelete={handleDeleteClick} 
                  onCreatorClick={(name) => setCreatorModal({ isOpen: true, name })} 
                  isFavorited={favorites.includes(carId)} 
                  onFavoriteClick={handleToggleFavorite}  
                />
              );
            })
          ) : (
            <div className="col-span-full text-center py-20 bg-gray-900/30 rounded-xl border-2 border-dashed border-gray-800">
              <p className="text-gray-500 font-bold uppercase tracking-widest">
                {showFavoritesOnly ? "Sua Garagem de Favoritos está vazia" : "Nenhum VrumVrum encontrado"}
              </p>
            </div>
          )}
        </div>
      </main>

      <button
        onClick={() => setIsAddModalOpen(true)}
        className="fixed bottom-8 right-8 z-40 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-5 py-4 md:px-6 md:py-4 rounded-full shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_30px_rgba(37,99,235,0.7)] transition-all transform hover:scale-105 font-black uppercase tracking-widest border border-blue-400/30 group"
        title="Adicionar novo carro"
      >
        <Plus size={24} className="group-hover:rotate-90 transition-transform duration-300" />
        <span className="hidden md:inline">Add VrumVrum</span>
      </button>

      <AddCarModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        carToEdit={null}
      />

      <AddCarModal
        isOpen={isEditModalOpen}
        onClose={() => { setIsEditModalOpen(false); setCarToEdit(null); }}
        carToEdit={carToEdit}
      />

      <PasswordModal 
        isOpen={deleteAuth.isOpen}
        onClose={() => setDeleteAuth({ isOpen: false, idToDelete: null })}
        onConfirm={executeDelete}
        title="Senha para Excluir"
      />

      <TierInfoModal 
        isOpen={isTierInfoOpen} 
        onClose={() => setIsTierInfoOpen(false)} 
      />

      <CreatorModal 
        isOpen={creatorModal.isOpen} 
        onClose={() => setCreatorModal({ isOpen: false, name: "" })} 
        creatorName={creatorModal.name}
        allCars={cars}
      />

    </div>
  );
}

export default App;