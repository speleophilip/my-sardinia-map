export default function Sidebar() {
  const menu = [
    "Dashboard",
    "🗺️ Mappa",
    "🚵 Percorsi",
    "📍 Waypoint",
    "📷 Foto",
    "🍷 Cantine",
    "🍽️ Ristoranti",
    "🍺 Birrifici",
    "🏕️ Campeggi",
    "🏖️ Spiagge",
    "⚙️ Impostazioni",
  ];

  return (
    <aside className="w-64 bg-white border-r h-[calc(100vh-64px)] p-4">
      <ul className="space-y-3">
        {menu.map((item) => (
          <li
            key={item}
            className="cursor-pointer rounded-lg p-2 hover:bg-green-100"
          >
            {item}
          </li>
        ))}
      </ul>
    </aside>
  );
}