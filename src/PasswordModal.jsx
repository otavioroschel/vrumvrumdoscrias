import React, { useState } from 'react';
import { KeyRound, X, AlertCircle } from 'lucide-react';

export default function PasswordModal({ isOpen, onClose, onConfirm, title }) {
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState(""); // ✅ Novo estado para o erro
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!senha.trim()) return;
    
    setErro(""); // Limpa o erro anterior
    setLoading(true);

    try {
      // ✅ Agora o modal espera a resposta do backend
      await onConfirm(senha); 
      setSenha(""); 
      // Se deu certo, o componente pai (App ou AddCar) vai fechar o modal.
    } catch (err) {
      setErro(err.message); // ❌ Se deu erro (senha errada), mostra na tela!
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setSenha("");
    setErro("");
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/80 z-[60] flex items-center justify-center p-4 backdrop-blur-sm animate-fadeIn">
      <div 
        className="bg-gray-900 border border-gray-700 rounded-xl p-6 max-w-sm w-full relative shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={handleClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors"
        >
          <X size={20} />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="bg-blue-600/20 p-2 rounded-lg text-blue-500">
            <KeyRound size={24} />
          </div>
          <h2 className="text-xl font-bold text-white uppercase tracking-wider">
            {title || "Autenticação"}
          </h2>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-gray-400 text-xs font-bold uppercase tracking-widest mb-2">
              Senha dos Crias
            </label>
            <input 
              type="password" 
              autoFocus
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              placeholder="••••••••"
              className={`w-full bg-gray-800 border rounded-lg px-4 py-3 text-white focus:outline-none transition-colors ${
                erro ? 'border-red-500 focus:border-red-500' : 'border-gray-700 focus:border-blue-500'
              }`}
            />
            {/* ✅ Mensagem de erro vermelha aparece aqui */}
            {erro && (
              <div className="flex items-center gap-1.5 mt-2 text-red-500 animate-pulse">
                <AlertCircle size={14} />
                <span className="text-xs font-bold uppercase tracking-wide">{erro}</span>
              </div>
            )}
          </div>

          <div className="flex gap-3 mt-6">
            <button 
              type="button"
              onClick={handleClose}
              className="flex-1 bg-gray-800 hover:bg-gray-700 text-white font-bold py-3 rounded-lg uppercase tracking-widest transition-colors text-sm"
            >
              Cancelar
            </button>
            <button 
  type="submit"
  disabled={loading}
  className="flex-1 bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-lg uppercase tracking-widest transition-colors shadow-[0_0_15px_rgba(37,99,235,0.3)] text-sm disabled:opacity-70 flex items-center justify-center gap-2"
>
  {loading ? (
    <>
      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
      
    </>
  ) : (
    'Confirmar'
  )}
</button>
          </div>
        </form>
      </div>
    </div>
  );
}