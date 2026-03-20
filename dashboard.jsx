export default function Dashboard() {
  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar - Largura fixa no desktop */}
      <aside className="hidden w-64 flex-col bg-indigo-900 text-white md:flex">
        <div className="p-6 text-2xl font-bold italic">LogoApp</div>
        <nav className="flex-1 px-4 space-y-2">
          <a href="#" className="block rounded-lg bg-indigo-800 px-4 py-2 text-white">Dashboard</a>
          <a href="#" className="block rounded-lg px-4 py-2 text-indigo-200 hover:bg-indigo-800 transition">Projetos</a>
          <a href="#" className="block rounded-lg px-4 py-2 text-indigo-200 hover:bg-indigo-800 transition">Equipe</a>
          <a href="#" className="block rounded-lg px-4 py-2 text-indigo-200 hover:bg-indigo-800 transition">Configurações</a>
        </nav>
      </aside>

      {/* Área Principal */}
      <main className="flex-1 overflow-y-auto p-8">
        <header className="mb-8 flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
          <div className="h-10 w-10 rounded-full bg-gray-300"></div>
        </header>

        {/* Grid de Cards - Responsivo: 1 coluna no mobile, 3 no desktop */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-40 rounded-xl bg-white p-6 shadow-sm border border-gray-100 flex flex-col justify-between">
              <div className="h-4 w-24 bg-gray-200 rounded"></div>
              <div className="h-8 w-full bg-blue-50 rounded"></div>
              <div className="h-4 w-16 bg-gray-100 rounded"></div>
            </div>
          ))}
        </div>

        {/* Card Grande Inferior */}
        <div className="mt-8 h-64 rounded-xl bg-white p-6 shadow-sm border border-gray-100">
          <div className="h-6 w-48 bg-gray-200 rounded mb-4"></div>
          <div className="h-full w-full bg-gray-50 rounded-lg border-2 border-dashed border-gray-200 flex items-center justify-center text-gray-400">
            Gráfico de Atividade
          </div>
        </div>
      </main>
    </div>
  );
}