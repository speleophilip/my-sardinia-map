export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-sky-100 to-green-100 flex flex-col items-center justify-center">
      <h1 className="text-5xl font-bold text-green-800 mb-4">
        🏝️ My-Sardinia-Map
      </h1>

      <p className="text-xl text-gray-700 mb-8">
        La tua mappa personale della Sardegna
      </p>

      <button className="bg-green-700 hover:bg-green-800 text-white px-8 py-4 rounded-xl text-lg shadow-lg transition">
        Entra
      </button>

      <div className="mt-16 border-4 border-dashed border-green-400 rounded-2xl w-11/12 max-w-5xl h-96 flex items-center justify-center text-gray-500 text-xl">
        🗺️ Qui comparirà la mappa della Sardegna
      </div>
    </main>
  );
}