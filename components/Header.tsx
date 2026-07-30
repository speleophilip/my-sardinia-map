export default function Header() {
  return (
    <header className="bg-green-800 text-white h-16 flex items-center justify-between px-6 shadow-md">
      <div className="flex items-center gap-3">
        <span className="text-2xl">🏝️</span>

        <div>
          <h1 className="text-xl font-bold">
            My-Sardinia-Map
          </h1>

          <p className="text-xs text-green-200">
            La tua Sardegna, tutta in un'unica mappa
          </p>
        </div>
      </div>

      <div className="text-sm">
        👤 Profilo
      </div>
    </header>
  );
}