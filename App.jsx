import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';

const LoginPage = () => {
  const navigate = useNavigate();

  return (
    <div className="relative flex h-screen w-full items-center justify-center bg-[#050505] overflow-hidden font-sans">
      <div className="absolute top-[-10%] left-[-10%] h-[500px] w-[500px] rounded-full bg-blue-600/20 blur-[120px]"></div>
      <div className="absolute bottom-[-10%] right-[-10%] h-[500px] w-[500px] rounded-full bg-cyan-600/20 blur-[120px]"></div>

      <div className="z-10 w-full max-w-[400px] px-6">
        <div className="rounded-[32px] border border-white/10 bg-white/5 p-10 backdrop-blur-xl shadow-2xl">
          <div className="mb-10 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 shadow-lg shadow-cyan-500/20">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" className="w-8 h-8">
                <path fillRule="evenodd" d="M12 1.5a5.25 5.25 0 0 0-5.25 5.25v3a3 3 0 0 0-3 3v6.75a3 3 0 0 0 3 3h10.5a3 3 0 0 0 3-3v-6.75a3 3 0 0 0-3-3v-3c0-2.9-2.35-5.25-5.25-5.25Zm3.75 8.25v-3a3.75 3.75 0 1 0-7.5 0v3h7.5Z" clipRule="evenodd" />
              </svg>
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-white">Bem-vindo</h2>
            <p className="text-sm text-gray-400 mt-2">Acesse sua conta para continuar</p>
          </div>

          <form className="space-y-5">
            <div>
              <input 
                type="email" 
                placeholder="Email" 
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-white placeholder:text-gray-500 outline-none transition-all focus:border-cyan-500/50 focus:bg-white/10" 
              />
            </div>
            <div>
              <input 
                type="password" 
                placeholder="Senha" 
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-white placeholder:text-gray-500 outline-none transition-all focus:border-cyan-500/50 focus:bg-white/10" 
              />
            </div>
            <button 
              type="button"
              onClick={() => navigate('/dashboard')}
              className="w-full rounded-2xl bg-white py-4 font-bold text-black transition-all hover:bg-cyan-400 hover:scale-[1.02] active:scale-[0.98]"
            >
              Entrar
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
const DashboardPage = () => {
  return (
    <div className="flex h-screen bg-[#080808] text-gray-300 font-sans">
      {/* Sidebar Elegante */}
      <aside className="w-72 border-r border-white/5 bg-[#0a0a0a] p-8 hidden lg:flex flex-col">
        <div className="mb-12 flex items-center gap-3">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-tr from-cyan-500 to-blue-500"></div>
          <span className="text-xl font-bold text-white tracking-tight">System.io</span>
        </div>
        
        <nav className="flex-1 space-y-2">
          {['Dashboard', 'Analytics', 'Reports', 'Settings'].map((item, i) => (
            <button key={item} className={`w-full text-left px-4 py-3 rounded-xl transition-all ${i === 0 ? 'bg-white/5 text-white border border-white/10' : 'hover:bg-white/5 hover:text-white'}`}>
              {item}
            </button>
          ))}
        </nav>
      </aside>

  
      <main className="flex-1 overflow-y-auto p-12">
        <div className="max-w-6xl mx-auto">
          <header className="mb-12">
            <h1 className="text-4xl font-bold text-white tracking-tight">Visão Geral</h1>
            <p className="text-gray-500 mt-1">Aqui está o que está acontecendo hoje.</p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { label: 'Receita', value: 'R$ 14.200', color: 'text-emerald-400' },
              { label: 'Usuários', value: '1.240', color: 'text-cyan-400' },
              { label: 'Conversão', value: '3.2%', color: 'text-blue-400' }
            ].map((card) => (
              <div key={card.label} className="group rounded-[28px] border border-white/5 bg-[#0f0f0f] p-8 transition-all hover:border-white/20">
                <p className="text-sm font-medium text-gray-500 uppercase tracking-widest">{card.label}</p>
                <p className={`text-4xl font-bold mt-4 ${card.color}`}>{card.value}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-[32px] border border-white/5 bg-[#0f0f0f] p-10">
            <div className="h-72 w-full rounded-2xl bg-[#141414] border border-white/5 flex items-center justify-center">
               <span className="text-gray-600 font-mono tracking-tighter">ESTATÍSTICAS_DE_PERFORMANCE.EXE</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
      </Routes>
    </Router>
  );
}