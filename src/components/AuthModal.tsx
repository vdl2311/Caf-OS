/**
 * CAFÉ OS — Firebase Authentication & Cloud Sync Modal
 */

import React, { useState } from 'react';
import { useFarm } from '../context/FarmContext';
import { 
  X, 
  LogIn, 
  UserPlus, 
  Cloud, 
  CheckCircle2, 
  AlertCircle, 
  LogOut, 
  ShieldCheck, 
  Sparkles,
  Database,
  Mail,
  Lock,
  User,
  Key
} from 'lucide-react';

export interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
  const { 
    user, 
    firebaseUser, 
    syncStatus, 
    loginWithGoogleAccount, 
    loginWithEmailAccount, 
    registerWithEmailAccount, 
    logoutAccount,
    theme 
  } = useFarm();

  const [mode, setMode] = useState<'LOGIN' | 'REGISTER'>('LOGIN');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);
    setLoading(true);

    try {
      if (mode === 'REGISTER') {
        if (!displayName.trim()) {
          throw new Error('Informe seu nome completo ou da fazenda.');
        }
        await registerWithEmailAccount(email, password, displayName);
        setSuccessMsg('Conta criada e sincronizada com o Firebase com sucesso!');
        setTimeout(() => onClose(), 1200);
      } else {
        await loginWithEmailAccount(email, password);
        setSuccessMsg('Login realizado com sucesso! Dados sincronizados.');
        setTimeout(() => onClose(), 1200);
      }
    } catch (err: any) {
      console.error(err);
      if (err.code === 'auth/invalid-credential' || err.code === 'auth/user-not-found' || err.code === 'auth/wrong-password') {
        setErrorMsg('Email ou senha incorretos. Verifique suas credenciais.');
      } else if (err.code === 'auth/email-already-in-use') {
        setErrorMsg('Este email já está cadastrado. Tente fazer login.');
      } else if (err.code === 'auth/weak-password') {
        setErrorMsg('A senha deve ter pelo menos 6 caracteres.');
      } else {
        setErrorMsg(err.message || 'Erro ao processar autenticação.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setErrorMsg(null);
    setSuccessMsg(null);
    setLoading(true);
    try {
      await loginWithGoogleAccount();
      setSuccessMsg('Conectado com o Google com sucesso!');
      setTimeout(() => onClose(), 1000);
    } catch (err: any) {
      console.error(err);
      if (err.code !== 'auth/popup-closed-by-user') {
        setErrorMsg(err.message || 'Erro ao conectar via Google.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    setLoading(true);
    try {
      await logoutAccount();
      setSuccessMsg('Sessão encerrada com sucesso.');
      setTimeout(() => onClose(), 800);
    } catch (err: any) {
      setErrorMsg('Erro ao desconectar.');
    } finally {
      setLoading(false);
    }
  };

  const isDark = theme === 'dark';

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div 
        className={`w-full max-w-md rounded-3xl p-5 sm:p-6 shadow-2xl border transition-all relative ${
          isDark 
            ? 'bg-stone-900 border-stone-800 text-stone-100' 
            : 'bg-white border-slate-200 text-slate-900'
        }`}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className={`absolute top-4 right-4 p-2 rounded-xl transition-colors cursor-pointer ${
            isDark 
              ? 'hover:bg-stone-800 text-stone-400 hover:text-stone-100' 
              : 'hover:bg-slate-100 text-slate-500 hover:text-slate-900'
          }`}
          aria-label="Fechar"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Title */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-2xl bg-amber-500/20 text-amber-500 border border-amber-500/30 flex items-center justify-center font-black">
            <Cloud className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-black tracking-tight">
              {firebaseUser && !firebaseUser.isAnonymous ? 'Conta & Nuvem Firestore' : 'Conectar ao Firebase'}
            </h2>
            <div className="flex items-center gap-1.5 text-xs text-amber-600 font-semibold">
              <Database className="w-3.5 h-3.5" />
              <span>
                {syncStatus === 'synced' ? 'Sincronização Ativa' : syncStatus === 'syncing' ? 'Sincronizando...' : 'Conexão Pronta'}
              </span>
            </div>
          </div>
        </div>

        {/* Sync Status Banner */}
        <div 
          className={`p-3 rounded-2xl mb-4 border flex items-start gap-2.5 text-xs font-medium ${
            syncStatus === 'synced' 
              ? (isDark ? 'bg-emerald-950/40 border-emerald-800/60 text-emerald-300' : 'bg-emerald-50 border-emerald-200 text-emerald-800')
              : (isDark ? 'bg-amber-950/40 border-amber-800/60 text-amber-300' : 'bg-amber-50 border-amber-200 text-amber-800')
          }`}
        >
          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold">Persistência em Nuvem Firestore Ativa</p>
            <p className="opacity-90">
              Suas fazendas, talhões, anotações do diário e lançamentos financeiros são salvos em tempo real na nuvem do Google Firebase.
            </p>
          </div>
        </div>

        {/* Messages */}
        {errorMsg && (
          <div className="p-3 mb-4 rounded-xl bg-red-950/60 border border-red-800 text-red-300 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}
        {successMsg && (
          <div className="p-3 mb-4 rounded-xl bg-emerald-950/60 border border-emerald-800 text-emerald-300 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Logged in state */}
        {firebaseUser && !firebaseUser.isAnonymous ? (
          <div className="space-y-4">
            <div className={`p-4 rounded-2xl border ${isDark ? 'bg-stone-800/60 border-stone-700' : 'bg-slate-50 border-slate-200'}`}>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-amber-500/20 text-amber-500 flex items-center justify-center font-bold text-lg border border-amber-500/40">
                  {firebaseUser.photoURL ? (
                    <img src={firebaseUser.photoURL} alt="Avatar" className="w-full h-full rounded-full object-cover" />
                  ) : (
                    (firebaseUser.displayName || firebaseUser.email || 'P').charAt(0).toUpperCase()
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-bold text-sm truncate">{firebaseUser.displayName || 'Produtor Rural'}</p>
                  <p className="text-xs text-stone-400 truncate">{firebaseUser.email}</p>
                  <div className="flex items-center gap-1.5 mt-1 text-[11px] text-emerald-400 font-semibold">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Autenticado via Firebase Auth</span>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={handleLogout}
              disabled={loading}
              className="w-full py-2.5 px-4 rounded-xl border border-red-800/60 bg-red-950/40 hover:bg-red-900/50 text-red-300 font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>{loading ? 'Encerrando...' : 'Desconectar da Conta'}</span>
            </button>
          </div>
        ) : (
          /* Form for Login or Registration */
          <div className="space-y-4">
            {/* Google Sign-in Button */}
            <button
              onClick={handleGoogleLogin}
              disabled={loading}
              className={`w-full py-2.5 px-4 rounded-2xl border flex items-center justify-center gap-2.5 text-xs font-bold transition-all shadow-sm cursor-pointer ${
                isDark 
                  ? 'bg-stone-800 hover:bg-stone-750 border-stone-700 text-stone-100' 
                  : 'bg-slate-100 hover:bg-slate-200 border-slate-300 text-slate-800'
              }`}
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
              </svg>
              <span>{loading ? 'Conectando...' : 'Continuar com Conta Google'}</span>
            </button>

            <div className="flex items-center gap-2">
              <div className={`flex-1 h-px ${isDark ? 'bg-stone-800' : 'bg-slate-200'}`} />
              <span className="text-[11px] font-bold text-stone-500 uppercase">ou com e-mail</span>
              <div className={`flex-1 h-px ${isDark ? 'bg-stone-800' : 'bg-slate-200'}`} />
            </div>

            {/* Mode Switch Tabs */}
            <div className={`flex p-1 rounded-xl border ${isDark ? 'bg-stone-950 border-stone-800' : 'bg-slate-100 border-slate-200'}`}>
              <button
                type="button"
                onClick={() => setMode('LOGIN')}
                className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                  mode === 'LOGIN' 
                    ? 'bg-amber-500 text-stone-950 shadow-sm' 
                    : (isDark ? 'text-stone-400 hover:text-stone-200' : 'text-slate-600 hover:text-slate-900')
                }`}
              >
                Entrar
              </button>
              <button
                type="button"
                onClick={() => setMode('REGISTER')}
                className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                  mode === 'REGISTER' 
                    ? 'bg-amber-500 text-stone-950 shadow-sm' 
                    : (isDark ? 'text-stone-400 hover:text-stone-200' : 'text-slate-600 hover:text-slate-900')
                }`}
              >
                Criar Nova Conta
              </button>
            </div>

            <form onSubmit={handleEmailSubmit} className="space-y-3">
              {mode === 'REGISTER' && (
                <div>
                  <label className="block text-xs font-bold mb-1 opacity-80">Seu Nome / Nome da Fazenda</label>
                  <div className="relative">
                    <User className="w-4 h-4 absolute left-3 top-2.5 text-stone-400" />
                    <input
                      type="text"
                      required
                      placeholder="Ex: Ageu - Fazenda Cafezal"
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      className={`w-full text-xs rounded-xl pl-9 pr-3 py-2.5 border focus:outline-none focus:border-amber-500 transition-colors ${
                        isDark ? 'bg-stone-800 border-stone-700 text-stone-100' : 'bg-slate-50 border-slate-300 text-slate-900'
                      }`}
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold mb-1 opacity-80">E-mail</label>
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-3 top-2.5 text-stone-400" />
                  <input
                    type="email"
                    required
                    placeholder="seu.email@exemplo.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={`w-full text-xs rounded-xl pl-9 pr-3 py-2.5 border focus:outline-none focus:border-amber-500 transition-colors ${
                      isDark ? 'bg-stone-800 border-stone-700 text-stone-100' : 'bg-slate-50 border-slate-300 text-slate-900'
                    }`}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold mb-1 opacity-80">Senha</label>
                <div className="relative">
                  <Lock className="w-4 h-4 absolute left-3 top-2.5 text-stone-400" />
                  <input
                    type="password"
                    required
                    minLength={6}
                    placeholder="Pelo menos 6 caracteres"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={`w-full text-xs rounded-xl pl-9 pr-3 py-2.5 border focus:outline-none focus:border-amber-500 transition-colors ${
                      isDark ? 'bg-stone-800 border-stone-700 text-stone-100' : 'bg-slate-50 border-slate-300 text-slate-900'
                    }`}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-extrabold text-xs flex items-center justify-center gap-2 shadow-md shadow-amber-600/20 transition-all cursor-pointer"
              >
                {mode === 'LOGIN' ? <LogIn className="w-4 h-4" /> : <UserPlus className="w-4 h-4" />}
                <span>
                  {loading 
                    ? 'Processando...' 
                    : mode === 'LOGIN' 
                      ? 'Entrar e Sincronizar' 
                      : 'Cadastrar e Conectar'}
                </span>
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
