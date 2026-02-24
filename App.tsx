/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, ChangeEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  AlertTriangle, 
  Brain, 
  CheckCircle2, 
  CircleHelp, 
  Hand, 
  Info, 
  Lightbulb, 
  Navigation, 
  RefreshCcw, 
  Smile, 
  Zap,
  Trophy,
  Languages,
  Activity,
  MessageSquare,
  ArrowRight
} from 'lucide-react';

export default function App() {
  const [activePage, setActivePage] = useState("home");
  const [clickCount, setClickCount] = useState(0);
  const [showWarning, setShowWarning] = useState(false);
  const [danielStatus, setDanielStatus] = useState("Sucht gerade seine Socken");
  const [brainPower, setBrainPower] = useState(5);
  const [translationInput, setTranslationInput] = useState("");
  const [translatedText, setTranslatedText] = useState("");
  
  const statuses = [
    "Sucht gerade seine Socken",
    "Versucht eine Tür zu ziehen, an der 'Drücken' steht",
    "Starrt eine Wand an",
    "Hat vergessen, warum er diesen Tab geöffnet hat",
    "Denkt angestrengt nach (es raucht schon)",
    "Fragt sich, ob Fische Durst haben",
    "Versucht, die Sonne auszupusten",
    "Glaubt, dass WLAN aus der Steckdose kommt",
    "Versucht, ein GIF auszudrucken",
    "Wartet darauf, dass das Internet voll wird"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setDanielStatus(statuses[Math.floor(Math.random() * statuses.length)]);
      setBrainPower(Math.floor(Math.random() * 15));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleTranslate = (e: ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setTranslationInput(val);
    if (!val) {
      setTranslatedText("");
      return;
    }
    const words = ["Duh", "Buh", "Häh?", "Waffel!", "Glitzer!", "Socken?", "Daniel!", "Blubb", "Keks", "Dingens"];
    const result = val.split(" ").map(() => words[Math.floor(Math.random() * words.length)]).join(" ");
    setTranslatedText(result);
  };

  const handleBigButtonClick = () => {
    setClickCount(prev => prev + 1);
    if (clickCount + 1 >= 5) {
      setShowWarning(true);
      setTimeout(() => setShowWarning(false), 3000);
      setClickCount(0);
    }
  };

  const renderPage = () => {
    switch (activePage) {
      case "home": return <HomePage danielStatus={danielStatus} brainPower={brainPower} handleBigButtonClick={handleBigButtonClick} clickCount={clickCount} />;
      case "academy": return <AcademyPage />;
      case "museum": return <MuseumPage />;
      case "translator": return <TranslatorPage translationInput={translationInput} translatedText={translatedText} handleTranslate={handleTranslate} />;
      case "safety": return <SafetyPage />;
      case "shop": return <ShopPage />;
      default: return <HomePage danielStatus={danielStatus} brainPower={brainPower} handleBigButtonClick={handleBigButtonClick} clickCount={clickCount} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#FFD700]">
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 bg-black text-white p-6 flex flex-col gap-8 md:sticky md:top-0 md:h-screen border-r-4 border-black">
        <div className="flex flex-col gap-1">
          <h1 className="font-display text-4xl leading-none tracking-tighter text-[#FFD700]">DANIEL-OS</h1>
          <p className="text-[10px] font-mono opacity-50 uppercase tracking-widest">System v2.4.0-stupid</p>
        </div>

        <nav className="flex flex-col gap-2 flex-1">
          {[
            { id: 'home', label: 'Dashboard', icon: Activity },
            { id: 'academy', label: 'Akademie', icon: Brain },
            { id: 'museum', label: 'Museum', icon: Trophy },
            { id: 'translator', label: 'Übersetzer', icon: Languages },
            { id: 'safety', label: 'Sicherheit', icon: AlertTriangle },
            { id: 'shop', label: 'Daniel-Shop', icon: Zap },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              className={`flex items-center gap-3 p-3 font-black uppercase text-sm transition-all border-2 ${
                activePage === item.id 
                  ? 'bg-[#FFD700] text-black border-black translate-x-1 translate-y-1' 
                  : 'bg-zinc-900 border-zinc-800 hover:bg-zinc-800'
              }`}
            >
              <item.icon size={18} />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="mt-auto flex flex-col gap-4">
          <div className="brutal-border bg-zinc-900 p-3 text-[10px] font-mono">
            <div className="flex justify-between mb-1">
              <span>CPU TEMP:</span>
              <span className="text-red-500">98°C</span>
            </div>
            <div className="flex justify-between">
              <span>IQ LEVEL:</span>
              <span className="text-green-500">ROOM TEMP</span>
            </div>
          </div>
          <Smile className="self-center text-[#FFD700]" size={32} />
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-4 md:p-12 overflow-y-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Global Warning Overlay */}
      <AnimatePresence>
        {showWarning && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            className="fixed inset-0 flex items-center justify-center z-50 p-4 pointer-events-none"
          >
            <div className="brutal-border bg-red-600 text-white p-8 flex flex-col items-center gap-4 max-w-md text-center pointer-events-auto">
              <AlertTriangle size={64} />
              <h2 className="text-4xl font-black uppercase">DANIEL STOPP!</h2>
              <p className="text-xl font-bold">Dein Gehirn überhitzt! Bitte 5 Minuten lang eine Wand anstarren zur Abkühlung.</p>
              <button 
                onClick={() => setShowWarning(false)}
                className="brutal-btn text-black mt-4"
              >
                OK, VERSTANDEN
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* --- Page Components --- */

function HomePage({ danielStatus, brainPower, handleBigButtonClick, clickCount }: any) {
  return (
    <div className="flex flex-col gap-8 max-w-5xl">
      <header className="flex flex-col gap-2">
        <h2 className="font-display text-6xl md:text-8xl uppercase leading-none tracking-tighter">DASHBOARD</h2>
        <p className="font-black uppercase opacity-50">Willkommen zurück, Daniel. Bitte nichts kaputt machen.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <section className="md:col-span-2 brutal-border bg-white p-8 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-bold uppercase opacity-50">
              <Navigation size={16} /> Aktueller Standort / Zustand
            </div>
            <div className="text-xs font-mono bg-red-100 px-2 py-1 text-red-600 animate-pulse">LIVE</div>
          </div>
          <div className="text-4xl md:text-6xl font-black italic">"{danielStatus}"</div>
        </section>

        <section className="brutal-border bg-white p-8 flex flex-col gap-4">
          <div className="flex items-center gap-2 text-sm font-bold uppercase opacity-50">
            <Brain size={16} /> Gehirn-Status
          </div>
          <div className="flex-1 flex flex-col items-center justify-center gap-4">
            <div className="relative w-32 h-32 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-gray-200" />
                <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="12" fill="transparent" strokeDasharray={364} strokeDashoffset={364 - (364 * brainPower) / 100} className="text-red-500 transition-all duration-1000" />
              </svg>
              <span className="absolute font-black text-2xl">{brainPower}%</span>
            </div>
            <p className="text-center font-bold text-xs uppercase">Aktuelle Auslastung</p>
          </div>
        </section>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex flex-col gap-4">
          <div className="font-bold uppercase flex items-center gap-2"><Hand size={20} /> Wichtiger Button</div>
          <button onClick={handleBigButtonClick} className="brutal-btn h-48 flex flex-col items-center justify-center gap-2 bg-red-500 text-white">
            <Zap size={48} fill="currentColor" /> NICHT DRÜCKEN!
          </button>
          <p className="text-sm font-mono text-center">Bisher {clickCount} mal ignoriert.</p>
        </div>

        <div className="brutal-border bg-blue-400 p-8 flex flex-col gap-4 text-white">
          <div className="font-bold uppercase flex items-center gap-2"><CheckCircle2 size={20} /> Tagesplan</div>
          <ul className="flex flex-col gap-4 text-2xl font-bold">
            <li className="flex items-center gap-3 line-through opacity-50"><div className="w-8 h-8 border-4 border-white flex items-center justify-center">✓</div> Aufwachen</li>
            <li className="flex items-center gap-3"><div className="w-8 h-8 border-4 border-white"></div> Atmen</li>
            <li className="flex items-center gap-3"><div className="w-8 h-8 border-4 border-white"></div> Nicht hinfallen</li>
            <li className="flex items-center gap-3"><div className="w-8 h-8 border-4 border-white"></div> Hose anziehen</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function AcademyPage() {
  const lessons = [
    { title: "Lektion 1", topic: "Links vs. Rechts", desc: "Der Daumen ist immer innen. Außer wenn nicht.", color: "bg-green-400" },
    { title: "Lektion 2", topic: "Türen öffnen", desc: "Drücken heißt wegschieben. Ziehen heißt herholen.", color: "bg-purple-400" },
    { title: "Lektion 3", topic: "Essen kauen", desc: "Zähne benutzen, nicht nur schlucken wie eine Ente.", color: "bg-orange-400" },
    { title: "Lektion 4", topic: "Farben lernen", desc: "Das Gelbe ist die Sonne. Das Blaue ist Wasser (nass!).", color: "bg-blue-400" },
  ];

  return (
    <div className="flex flex-col gap-8 max-w-5xl">
      <header className="flex flex-col gap-2">
        <h2 className="font-display text-6xl md:text-8xl uppercase leading-none tracking-tighter">AKADEMIE</h2>
        <p className="font-black uppercase opacity-50">Hier lernst du die Grundlagen des Überlebens.</p>
      </header>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {lessons.map((lesson, i) => (
          <div key={i} className={`brutal-border ${lesson.color} p-8 flex flex-col gap-4`}>
            <div className="bg-black text-white px-3 py-1 self-start font-black text-sm uppercase">{lesson.title}</div>
            <h3 className="text-4xl font-black uppercase">{lesson.topic}</h3>
            <p className="text-xl font-bold leading-tight">{lesson.desc}</p>
            <button className="brutal-btn bg-white text-black text-sm py-2 px-4 mt-4 self-start">Lektion starten</button>
          </div>
        ))}
      </div>
    </div>
  );
}

function MuseumPage() {
  const items = [
    { title: "Der erste Kreis", date: "Januar 2026", desc: "Fast rund. Ein Meisterwerk der Geometrie.", img: "https://picsum.photos/seed/circle/400/400" },
    { title: "Socke (Links)", date: "Gestern", desc: "Gefunden unter dem Kühlschrank. Ein historischer Fund.", img: "https://picsum.photos/seed/sock/400/400" },
    { title: "Brot mit Loch", date: "Heute Morgen", desc: "Daniel hat versucht, ein Fenster in seinen Toast zu beißen.", img: "https://picsum.photos/seed/toast/400/400" },
    { title: "Selbstporträt", date: "2025", desc: "Ein Strichmännchen mit drei Beinen. Avantgarde.", img: "https://picsum.photos/seed/art/400/400" },
  ];

  return (
    <div className="flex flex-col gap-8 max-w-5xl">
      <header className="flex flex-col gap-2">
        <h2 className="font-display text-6xl md:text-8xl uppercase leading-none tracking-tighter">MUSEUM</h2>
        <p className="font-black uppercase opacity-50">Die größten Errungenschaften der Daniel-Geschichte.</p>
      </header>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {items.map((item, i) => (
          <div key={i} className="brutal-border bg-white overflow-hidden flex flex-col">
            <img src={item.img} alt={item.title} className="w-full h-64 object-cover border-b-4 border-black" referrerPolicy="no-referrer" />
            <div className="p-6 flex flex-col gap-2">
              <div className="flex justify-between items-center">
                <h3 className="text-2xl font-black uppercase">{item.title}</h3>
                <span className="text-xs font-mono bg-black text-white px-2 py-1">{item.date}</span>
              </div>
              <p className="font-bold opacity-70">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function TranslatorPage({ translationInput, translatedText, handleTranslate }: any) {
  return (
    <div className="flex flex-col gap-8 max-w-5xl">
      <header className="flex flex-col gap-2">
        <h2 className="font-display text-6xl md:text-8xl uppercase leading-none tracking-tighter">ÜBERSETZER</h2>
        <p className="font-black uppercase opacity-50">Was Daniel sagt vs. Was Daniel eigentlich meint.</p>
      </header>
      <div className="brutal-border bg-white p-8 md:p-12 flex flex-col gap-8">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-8">
          <div className="flex flex-col gap-4">
            <label className="font-black uppercase text-sm">Normale Sprache</label>
            <textarea 
              value={translationInput}
              onChange={(e: any) => handleTranslate(e)}
              placeholder="Schreibe etwas Kluges..."
              className="brutal-border p-6 font-bold text-2xl h-48 resize-none outline-none focus:bg-yellow-50"
            />
          </div>
          <ArrowRight size={48} className="hidden md:block text-gray-300" />
          <div className="flex flex-col gap-4">
            <label className="font-black uppercase text-sm">Daniel-Sprache</label>
            <div className="brutal-border p-6 font-bold text-2xl h-48 bg-gray-100 overflow-y-auto">
              {translatedText || "Hier erscheint Daniels Interpretation..."}
            </div>
          </div>
        </div>
        <div className="bg-blue-100 p-4 brutal-border flex gap-4 items-start">
          <Info className="text-blue-600 shrink-0" size={24} />
          <p className="text-sm font-bold">Hinweis: Daniel versteht keine Wörter mit mehr als zwei Silben. Bitte verwenden Sie primär Laute oder bunte Bilder.</p>
        </div>
      </div>
    </div>
  );
}

function SafetyPage() {
  const rules = [
    { icon: AlertTriangle, text: "Nicht an Steckdosen lecken (auch wenn sie wie Gesichter aussehen)." },
    { icon: Info, text: "Wasser ist nass. Wenn du nass bist, bist du im Wasser." },
    { icon: Activity, text: "Wenn es weh tut, hör auf damit." },
    { icon: CircleHelp, text: "Steine sind kein Essen. Egal wie sehr sie wie Kartoffeln aussehen." },
  ];

  return (
    <div className="flex flex-col gap-8 max-w-5xl">
      <header className="flex flex-col gap-2">
        <h2 className="font-display text-6xl md:text-8xl uppercase leading-none tracking-tighter text-red-600">SICHERHEIT</h2>
        <p className="font-black uppercase opacity-50">Überlebensregeln für den Alltag.</p>
      </header>
      <div className="grid grid-cols-1 gap-4">
        {rules.map((rule, i) => (
          <div key={i} className="brutal-border bg-white p-6 flex items-center gap-6">
            <rule.icon size={48} className="text-red-600 shrink-0" />
            <p className="text-2xl font-black uppercase leading-tight">{rule.text}</p>
          </div>
        ))}
      </div>
      <div className="brutal-border bg-black text-white p-8 flex flex-col gap-4 items-center text-center">
        <h3 className="text-4xl font-black uppercase">NOTFALL-PLAN</h3>
        <p className="text-xl font-bold">Wenn du dich verlaufen hast: Setz dich hin und weine laut, bis dich jemand findet.</p>
      </div>
    </div>
  );
}

function ShopPage() {
  const products = [
    { name: "Linkshänder-Hammer", price: "49.99€", desc: "Speziell für Daniel entwickelt.", color: "bg-yellow-400" },
    { name: "Dehydriertes Wasser", price: "12.50€", desc: "Einfach Wasser hinzufügen und genießen.", color: "bg-blue-400" },
    { name: "Socken-Tracker", price: "199€", desc: "Findet Socken (vielleicht).", color: "bg-green-400" },
    { name: "IQ-In-A-Can", price: "5.00€", desc: "Schmeckt nach Erdbeere. Hilft nicht.", color: "bg-purple-400" },
  ];

  return (
    <div className="flex flex-col gap-8 max-w-5xl">
      <header className="flex flex-col gap-2">
        <h2 className="font-display text-6xl md:text-8xl uppercase leading-none tracking-tighter">SHOP</h2>
        <p className="font-black uppercase opacity-50">Dinge, die Daniel unbedingt braucht (glaubt er).</p>
      </header>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        {products.map((product, i) => (
          <div key={i} className={`brutal-border ${product.color} p-8 flex flex-col gap-4`}>
            <div className="flex justify-between items-start">
              <h3 className="text-3xl font-black uppercase leading-none">{product.name}</h3>
              <span className="bg-black text-white px-3 py-1 font-black">{product.price}</span>
            </div>
            <p className="font-bold text-lg">{product.desc}</p>
            <button className="brutal-btn bg-white text-black mt-4">In den Korb</button>
          </div>
        ))}
      </div>
    </div>
  );
}
