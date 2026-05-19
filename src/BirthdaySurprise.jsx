import { useState, useEffect } from "react";

const rand = (min, max) => Math.random() * (max - min) + min;

const PETALS = Array.from({ length: 22 }, (_, i) => ({
  id: i,
  left: rand(0, 100),
  size: rand(8, 20),
  dur: rand(6, 13).toFixed(1),
  delay: rand(0, 8).toFixed(1),
  rot: rand(0, 360),
}));

const CONFETTI_COLORS = ["#f9a8d4","#fbbf24","#34d399","#60a5fa","#f472b6","#a78bfa","#fb923c"];
const CONFETTI = Array.from({ length: 60 }, (_, i) => ({
  id: i,
  left: rand(0, 100),
  color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
  dur: rand(1.5, 3).toFixed(1),
  delay: rand(0, 1.8).toFixed(1),
  rot: Math.round(rand(-400, 400)),
  circle: Math.random() > 0.5,
}));

const ROW1 = [
  { id:1,  src:"", label:"Best day ever 🌸", bg:"linear-gradient(135deg,#f9a8d4,#c084fc)", rot:-3 },
  { id:2,  src:"", label:"She's glowing ✨",  bg:"linear-gradient(135deg,#fbbf24,#f472b6)", rot:2  },
  { id:3,  src:"", label:"Pure joy 💜",       bg:"linear-gradient(135deg,#a78bfa,#ec4899)", rot:-2 },
  { id:4,  src:"", label:"Laughing always 😂",bg:"linear-gradient(135deg,#34d399,#60a5fa)", rot:3  },
  { id:5,  src:"", label:"Queen vibes 👑",    bg:"linear-gradient(135deg,#f87171,#fbbf24)", rot:-1 },
  { id:6,  src:"", label:"Bestie goals 🫶",   bg:"linear-gradient(135deg,#818cf8,#f9a8d4)", rot:2  },
];
const ROW2 = [
  { id:7,  src:"", label:"Sunsets & you 🌅",  bg:"linear-gradient(135deg,#fb923c,#f43f5e)", rot:2  },
  { id:8,  src:"", label:"The giggles 🤭",    bg:"linear-gradient(135deg,#6ee7b7,#3b82f6)", rot:-3 },
  { id:9,  src:"", label:"Our memories 💫",   bg:"linear-gradient(135deg,#e879f9,#fbbf24)", rot:1  },
  { id:10, src:"", label:"Wild & free 🦋",    bg:"linear-gradient(135deg,#f9a8d4,#a78bfa)", rot:-2 },
  { id:11, src:"", label:"So beautiful 🌺",   bg:"linear-gradient(135deg,#fcd34d,#f472b6)", rot:3  },
  { id:12, src:"", label:"Always smiling 😊", bg:"linear-gradient(135deg,#67e8f9,#818cf8)", rot:-1 },
];
const ROW3 = [
  { id:13, src:"", label:"Adventure mode 🗺", bg:"linear-gradient(135deg,#86efac,#fbbf24)", rot:-2 },
  { id:14, src:"", label:"Magical moments ✦", bg:"linear-gradient(135deg,#c084fc,#f9a8d4)", rot:3  },
  { id:15, src:",", label:"True heart 💕",     bg:"linear-gradient(135deg,#f87171,#a78bfa)", rot:-1 },
  { id:16, src:"", label:"Shine on 🌟",       bg:"linear-gradient(135deg,#fbbf24,#34d399)", rot:2  },
  { id:17, src:"", label:"Unforgettable 🎞",  bg:"linear-gradient(135deg,#ec4899,#60a5fa)", rot:-3 },
  { id:18, src:"", label:"Forever friends 🤝",bg:"linear-gradient(135deg,#a78bfa,#6ee7b7)", rot:1  },
];

function PhotoCard({ photo }) {
  return (
    <div style={{
      flexShrink: 0,
      width: 160, marginRight: 20,
      background: "#fff",
      borderRadius: 6,
      padding: "10px 10px 30px",
      transform: `rotate(${photo.rot}deg)`,
      boxShadow: "0 8px 32px rgba(0,0,0,0.45), 0 2px 8px rgba(0,0,0,0.3)",
    }}>
      <div style={{
        width: "100%", height: 130,
        borderRadius: 3,
        background: photo.src ? `url(${photo.src}) center/cover` : photo.bg,
        display: "flex", alignItems: "center", justifyContent: "center",
        overflow: "hidden",
      }}>
        {!photo.src && (
          <div style={{ fontSize: 38, filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.2))" }}>📷</div>
        )}
      </div>
      <div style={{
        marginTop: 8, textAlign: "center",
        fontFamily: "'Caveat', cursive",
        fontSize: 13, color: "#444",
        lineHeight: 1.3,
      }}>
        {photo.label}
      </div>
    </div>
  );
}

function MarqueeRow({ photos, direction = "left", speed = 28 }) {
  const doubled = [...photos, ...photos, ...photos];
  const dur = (photos.length * 160 * 3) / speed;
  const anim = direction === "left" ? "marqueeLeft" : "marqueeRight";
  return (
    <div style={{ overflow: "hidden", width: "100%", padding: "12px 0" }}>
      <div style={{
        display: "flex",
        animation: `${anim} ${dur.toFixed(0)}s linear infinite`,
        willChange: "transform",
      }}>
        {doubled.map((p, i) => <PhotoCard key={`${p.id}-${i}`} photo={p} />)}
      </div>
    </div>
  );
}

function RealisticCake({ blown, onCut, isCut }) {
  return (
    <svg
      viewBox="0 0 340 300" width="340"
      style={{ filter: "drop-shadow(0 20px 50px rgba(0,0,0,0.6))", cursor: blown && !isCut ? "pointer" : "default" }}
      onClick={() => blown && !isCut && onCut()}
    >
      <defs>
        <linearGradient id="t1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e91e63" /><stop offset="100%" stopColor="#ad1457" />
        </linearGradient>
        <linearGradient id="t2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ec407a" /><stop offset="100%" stopColor="#c2185b" />
        </linearGradient>
        <linearGradient id="t3" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f06292" /><stop offset="100%" stopColor="#e91e63" />
        </linearGradient>
        <linearGradient id="sg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fce4ec" /><stop offset="40%" stopColor="#f48fb1" />
          <stop offset="70%" stopColor="#ad1457" /><stop offset="100%" stopColor="#880e4f" />
        </linearGradient>
        <linearGradient id="plateGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f5deb3" /><stop offset="100%" stopColor="#e8c4a0" />
        </linearGradient>
      </defs>
      <ellipse cx="170" cy="275" rx="155" ry="20" fill="#d4a76a" opacity="0.4" />
      <ellipse cx="170" cy="271" rx="148" ry="16" fill="url(#plateGrad)" />
      <ellipse cx="170" cy="267" rx="140" ry="12" fill="#f5deb3" />
      <ellipse cx="170" cy="222" rx="130" ry="19" fill="#ad1457" />
      <rect x="40" y="163" width="260" height="60" fill="url(#t1)" rx="3" />
      <ellipse cx="170" cy="163" rx="130" ry="19" fill="#f48fb1" />
      <path d="M40 178 Q55 167 70 178 Q85 190 100 178 Q115 167 130 178 Q145 190 160 178 Q175 167 190 178 Q205 190 220 178 Q235 167 250 178 Q265 190 280 178 Q295 167 300 178"
        stroke="#fff" strokeWidth="3.5" fill="none" opacity="0.65" />
      {[60,90,120,150,180,210,240,270].map((x,i) => (
        <path key={x} d={`M${x} 163 Q${x+4} ${176+(i%3)*7} ${x+2} ${184+(i%2)*9}`}
          stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" opacity="0.8" />
      ))}
      {[75,105,135,165,195,225,255].map(x => (
        <circle key={x} cx={x} cy="200" r="4.5" fill="#fff" opacity="0.4" />
      ))}
      <ellipse cx="170" cy="158" rx="100" ry="14" fill="#880e4f" />
      <rect x="70" y="103" width="200" height="56" fill="url(#t2)" rx="3" />
      <ellipse cx="170" cy="103" rx="100" ry="14" fill="#f48fb1" />
      {[85,108,131,154,177,200,223,246].map((x,i) => (
        <path key={x} d={`M${x} 103 Q${x+3} ${116+(i%3)*6} ${x+1} ${122+(i%2)*8}`}
          stroke="#fff" strokeWidth="4.5" fill="none" strokeLinecap="round" opacity="0.85" />
      ))}
      {[105,170,235].map(cx => (
        <g key={cx} transform={`translate(${cx},132)`}>
          <circle r="9" fill="#e91e63" />
          <circle cx="7" cy="-5" r="6" fill="#f06292" />
          <circle cx="-7" cy="-5" r="6" fill="#f06292" />
          <circle cx="0" cy="-9" r="6" fill="#f06292" />
          <circle cx="6" cy="5" r="5" fill="#f06292" />
          <circle cx="-6" cy="5" r="5" fill="#f06292" />
          <circle r="3.5" fill="#c2185b" /><circle r="1.5" fill="#ff80ab" />
        </g>
      ))}
      <ellipse cx="170" cy="98" rx="68" ry="11" fill="#6a0030" />
      <rect x="102" y="57" width="136" height="42" fill="url(#t3)" rx="3" />
      <ellipse cx="170" cy="57" rx="68" ry="11" fill="#f48fb1" />
      {[114,132,150,168,186,204,220].map((x,i) => (
        <path key={x} d={`M${x} 57 Q${x+2} ${68+(i%3)*5} ${x} ${73+(i%2)*6}`}
          stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.9" />
      ))}
      <g transform="translate(170,78)">
        <circle r="8" fill="#e91e63" />
        <circle cx="6" cy="-4" r="5" fill="#f06292" />
        <circle cx="-6" cy="-4" r="5" fill="#f06292" />
        <circle cx="0" cy="-8" r="5" fill="#f06292" />
        <circle r="3" fill="#c2185b" />
      </g>
      <text x="140" y="75" fontSize="14" style={{userSelect:"none"}}>✦</text>
      <text x="191" y="75" fontSize="14" style={{userSelect:"none"}}>✦</text>
      {!isCut && [145,170,195].map((cx,i) => (
        <g key={cx}>
          <rect x={cx-5} y="24" width="10" height="34" rx="3" fill={["#fbbf24","#f472b6","#a78bfa"][i]} />
          <rect x={cx-3} y="29" width="6" height="4" rx="2" fill="#fff" opacity="0.4" />
          <line x1={cx} y1="24" x2={cx} y2="18" stroke="#555" strokeWidth="1.5" />
          {!blown ? (
            <g>
              <ellipse cx={cx} cy="12" rx="5.5" ry="7.5" fill="#ff6b00" opacity="0.9">
                <animate attributeName="ry" values="7.5;9;7.5" dur="0.18s" repeatCount="indefinite" />
                <animate attributeName="rx" values="5.5;3.5;5.5" dur="0.14s" repeatCount="indefinite" />
              </ellipse>
              <ellipse cx={cx} cy="13" rx="3" ry="4.5" fill="#ffd700" opacity="0.85">
                <animate attributeName="ry" values="4.5;6;4.5" dur="0.16s" repeatCount="indefinite" />
              </ellipse>
              <ellipse cx={cx} cy="12" rx="11" ry="13" fill="#ff6b00" opacity="0.12">
                <animate attributeName="opacity" values="0.12;0.28;0.12" dur="0.28s" repeatCount="indefinite" />
              </ellipse>
            </g>
          ) : (
            <g>
              <line x1={cx} y1="18" x2={cx-4} y2="0" stroke="rgba(200,200,200,0.5)" strokeWidth="2" strokeLinecap="round">
                <animate attributeName="opacity" values="0.5;0;0.5" dur="1.5s" repeatCount="indefinite" />
              </line>
              <line x1={cx} y1="18" x2={cx+3} y2="-4" stroke="rgba(200,200,200,0.3)" strokeWidth="1.5" strokeLinecap="round">
                <animate attributeName="opacity" values="0.3;0;0.3" dur="1.8s" repeatCount="indefinite" />
              </line>
            </g>
          )}
        </g>
      ))}
      {isCut && (
        <g transform="translate(118,44)">
          <path d="M52 0 L0 90 L104 90 Z" fill="url(#sg)" stroke="#f48fb1" strokeWidth="1.5" />
          <path d="M52 0 L0 90" stroke="#fff" strokeWidth="1" opacity="0.3" />
          <path d="M52 0 L104 90" stroke="#fff" strokeWidth="1" opacity="0.3" />
          <path d="M12 62 L92 62" stroke="#fce4ec" strokeWidth="7" opacity="0.5" />
          <path d="M7 74 L97 74" stroke="#f48fb1" strokeWidth="4" opacity="0.4" />
          <text x="52" y="50" textAnchor="middle" fontSize="24" style={{userSelect:"none"}}>🍰</text>
        </g>
      )}
      {blown && !isCut && (
        <g>
          <rect x="80" y="244" width="180" height="30" rx="15" fill="rgba(255,255,255,0.1)" stroke="#f9a8d4" strokeWidth="1" />
          <text x="170" y="264" textAnchor="middle" fill="#fce4ec" fontSize="11" fontWeight="500" letterSpacing="1.5" style={{userSelect:"none"}}>CLICK CAKE TO CUT ✂</text>
        </g>
      )}
    </svg>
  );
}

function GirlBlowing({ onDone }) {
  const [phase, setPhase] = useState(0);
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 1100);
    let interval;
    const t2 = setTimeout(() => {
      interval = setInterval(() => {
        setParticles(p => [
          ...p.slice(-15),
          { id: Date.now() + Math.random(), x: rand(-5, 5), y: rand(-10, 10), size: rand(5, 16) }
        ]);
      }, 80);
    }, 1200);
    const t3 = setTimeout(() => { clearInterval(interval); setParticles([]); }, 2900);
    const t4 = setTimeout(() => { setPhase(2); onDone(); }, 3200);
    return () => [t1,t2,t3,t4].forEach(clearTimeout);
  }, [onDone]);

  return (
    <div style={{
      transform: phase === 0 ? "translateX(100px) translateY(10px) scale(0.85)" : "translateX(0) translateY(0) scale(1)",
      transition: "transform 1.1s cubic-bezier(0.34,1.3,0.64,1)",
      opacity: phase === 2 ? 0 : 1,
      position: "relative",
    }}>
      <svg viewBox="0 0 170 230" width="150">
        <ellipse cx="85" cy="185" rx="50" ry="48" fill="#e91e63" />
        <path d="M50 165 Q85 155 120 165 L130 210 Q85 220 40 210 Z" fill="#c2185b" />
        <text x="60" y="195" fontSize="10" fill="#fff" opacity="0.5">✦</text>
        <text x="95" y="183" fontSize="8" fill="#fff" opacity="0.4">✦</text>
        <path d="M50 158 Q28 148 18 135" stroke="#ffcc99" strokeWidth="15" fill="none" strokeLinecap="round" />
        <path d={phase>=1 ? "M120 158 Q148 138 160 120" : "M120 158 Q140 145 148 132"}
          stroke="#ffcc99" strokeWidth="15" fill="none" strokeLinecap="round" />
        <rect x="77" y="118" width="16" height="22" rx="8" fill="#ffcc99" />
        <ellipse cx="85" cy="102" rx="40" ry="42" fill="#ffcc99" />
        <ellipse cx="85" cy="74" rx="40" ry="26" fill="#3d1a00" />
        <ellipse cx="45" cy="102" rx="11" ry="30" fill="#3d1a00" />
        <ellipse cx="125" cy="102" rx="11" ry="30" fill="#3d1a00" />
        <path d="M52 72 Q65 54 85 52 Q105 54 118 72" fill="#3d1a00" />
        <path d="M58 60 Q52 75 54 94" stroke="#5d2e00" strokeWidth="2.5" fill="none" opacity="0.5" />
        <path d="M78 54 Q72 68 74 86" stroke="#5d2e00" strokeWidth="2" fill="none" opacity="0.35" />
        {phase < 1 ? (
          <>
            <ellipse cx="70" cy="99" rx="7.5" ry="9" fill="#fff" />
            <ellipse cx="100" cy="99" rx="7.5" ry="9" fill="#fff" />
            <circle cx="71" cy="100" r="4.5" fill="#3d1a00" />
            <circle cx="101" cy="100" r="4.5" fill="#3d1a00" />
            <circle cx="73" cy="98" r="1.8" fill="#fff" />
            <circle cx="103" cy="98" r="1.8" fill="#fff" />
            <line x1="63" y1="93" x2="61" y2="88" stroke="#3d1a00" strokeWidth="1.5" />
            <line x1="70" y1="91" x2="70" y2="86" stroke="#3d1a00" strokeWidth="1.5" />
            <line x1="77" y1="93" x2="79" y2="88" stroke="#3d1a00" strokeWidth="1.5" />
            <line x1="93" y1="93" x2="91" y2="88" stroke="#3d1a00" strokeWidth="1.5" />
            <line x1="100" y1="91" x2="100" y2="86" stroke="#3d1a00" strokeWidth="1.5" />
            <line x1="107" y1="93" x2="109" y2="88" stroke="#3d1a00" strokeWidth="1.5" />
          </>
        ) : (
          <>
            <path d="M62 99 Q70 93 78 99" stroke="#3d1a00" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <path d="M92 99 Q100 93 108 99" stroke="#3d1a00" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <line x1="64" y1="97" x2="62" y2="93" stroke="#3d1a00" strokeWidth="1.5" />
            <line x1="106" y1="97" x2="108" y2="93" stroke="#3d1a00" strokeWidth="1.5" />
          </>
        )}
        <path d="M62 89 Q70 85 78 89" stroke="#3d1a00" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <path d="M92 89 Q100 85 108 89" stroke="#3d1a00" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <ellipse cx="85" cy="109" rx="4" ry="3" fill="#f0a070" opacity="0.45" />
        {phase < 1 ? (
          <path d="M73 120 Q85 128 97 120" stroke="#e75480" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        ) : (
          <>
            <ellipse cx="85" cy="121" rx="9" ry="6" fill="#c2185b" />
            <ellipse cx="85" cy="120" rx="5" ry="3" fill="#e91e63" />
          </>
        )}
        <ellipse cx="57" cy="111" rx="9" ry="6" fill="#f48fb1" opacity="0.4" />
        <ellipse cx="113" cy="111" rx="9" ry="6" fill="#f48fb1" opacity="0.4" />
        <polygon points="85,24 58,76 112,76" fill="#7c3aed" />
        <ellipse cx="85" cy="76" rx="27" ry="8" fill="#6d28d9" />
        <circle cx="85" cy="22" r="7" fill="#fbbf24" />
        <text x="76" y="60" fontSize="13" fill="rgba(255,255,255,0.7)" style={{userSelect:"none"}}>✦</text>
        <text x="86" y="50" fontSize="10" fill="rgba(255,255,255,0.5)" style={{userSelect:"none"}}>✧</text>
        <line x1="58" y1="76" x2="112" y2="76" stroke="#fbbf24" strokeWidth="2" opacity="0.6" />
      </svg>
      {phase === 1 && (
        <div style={{ position: "absolute", left: -20, top: 138, pointerEvents: "none" }}>
          {particles.map(p => (
            <div key={p.id} style={{
              position: "absolute", left: p.x, top: p.y,
              width: p.size, height: p.size * 0.45,
              borderRadius: "50%", background: "rgba(255,255,255,0.55)",
              animation: "airBurst 0.55s ease-out forwards",
            }} />
          ))}
        </div>
      )}
    </div>
  );
}

/* ══ GAMING LOADING SCREEN CONFIGS ══ */
const GAMING_HINTS = [
  "PRO TIP: Make an awesome wish before pressing blow!",
  "LOADING ASSET: level_1_birthday_cake.obj ... SUCCESS",
  "COMPILING: Unlimited_Happiness_v2.0.dll ... OK",
  "PRO TIP: Calories from birthday cakes do not register in this universe.",
  "GENERATING MAP: 'Alisha's Memory Palace' ... 100% synced",
];

const LOADING_TASKS = [
  "Initializing Birthday Matrix...",
  "Loading core memories...",
  "Baking Virtual Cake layers...",
  "Spawning confetti entities...",
  "Unlocking achievements...",
  "Ready Player One!"
];

export default function BirthdaySurprise() {
  const [stage, setStage] = useState("loading"); 
  const [loadPercent, setLoadPercent] = useState(0);
  const [hintIndex, setHintIndex] = useState(0);
  const [taskText, setTaskText] = useState(LOADING_TASKS[0]);
  
  const [blown, setBlown] = useState(false);
  const [isCut, setIsCut] = useState(false);
  const [showGirl, setShowGirl] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showPhotos, setShowPhotos] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Mouse Parallax Effect
  useEffect(() => {
    const handle = (e) => setMousePos({
      x: (e.clientX / window.innerWidth - 0.5) * 14,
      y: (e.clientY / window.innerHeight - 0.5) * 14,
    });
    window.addEventListener("mousemove", handle);
    return () => window.removeEventListener("mousemove", handle);
  }, []);

  // Strict 7-Second Arcade Loader
  useEffect(() => {
    if (stage !== "loading") return;

    const totalDuration = 7000; // Exact 7 seconds
    const intervalTime = 70; // Tick every 70ms
    const totalTicks = totalDuration / intervalTime;
    let currentTick = 0;

    const loadInterval = setInterval(() => {
      currentTick += 1;
      const progress = Math.min(Math.round((currentTick / totalTicks) * 100), 100);
      setLoadPercent(progress);

      // Map running tasks smoothly through 7 seconds
      const taskIdx = Math.min(Math.floor((progress / 100) * LOADING_TASKS.length), LOADING_TASKS.length - 1);
      setTaskText(LOADING_TASKS[taskIdx]);

      if (progress >= 100) {
        clearInterval(loadInterval);
        setTimeout(() => setStage("surpriseBanner"), 600); // Transition into the targeted custom surprise block
      }
    }, intervalTime);

    // Swap game advice sentences while waiting
    const hintInterval = setInterval(() => {
      setHintIndex((prev) => (prev + 1) % GAMING_HINTS.length);
    }, 1400);

    return () => {
      clearInterval(loadInterval);
      clearInterval(hintInterval);
    };
  }, [stage]);

  const handleBlow = () => setShowGirl(true);
  const handleGirlDone = () => { setBlown(true); setShowGirl(false); };
  const handleCut = () => {
    setIsCut(true);
    setShowConfetti(true);
    setTimeout(() => { setShowConfetti(false); setShowPhotos(true); }, 2000);
  };

  return (
    <div style={{
      minHeight: "100vh", position: "relative", overflow: "hidden",
      background: "radial-gradient(ellipse at 30% 20%, #2d0a4e 0%, #1a0030 50%, #0a0015 100%)",
      fontFamily: "'Cormorant Garamond', Georgia, serif",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,700;1,400&family=Jost:wght@200;400;700&family=Caveat:wght@400;600&family=Press+Start+2P&display=swap');
        *{box-sizing:border-box;}
        @keyframes fall{0%{transform:translateY(-5vh) rotate(0deg);opacity:.8}100%{transform:translateY(105vh) rotate(720deg);opacity:0}}
        @keyframes twinkle{0%,100%{opacity:.1;transform:scale(1)}50%{opacity:.9;transform:scale(1.5)}}
        @keyframes slideUp{from{opacity:0;transform:translateY(40px) scale(0.95)}to{opacity:1;transform:translateY(0) scale(1)}}
        @keyframes confettiFall{0%{transform:translateY(0) rotate(0deg);opacity:1}100%{transform:translateY(105vh) rotate(var(--rot,360deg));opacity:0}}
        @keyframes airBurst{0%{transform:translateX(0) scale(1);opacity:.8}100%{transform:translateX(-70px) scale(0.1);opacity:0}}
        @keyframes glow{0%,100%{text-shadow:0 0 20px #f9a8d4,0 0 60px #e879f9}50%{text-shadow:0 0 40px #f9a8d4,0 0 100px #e879f9,0 0 140px #a855f7}}
        @keyframes shimmer{0%{background-position:-200% center}100%{background-position:200% center}}
        @keyframes breathe{0%,100%{opacity:.7;transform:scale(1)}50%{opacity:1;transform:scale(1.02)}}
        @keyframes marqueeLeft{0%{transform:translateX(0)}100%{transform:translateX(calc(-100% / 3))}}
        @keyframes marqueeRight{0%{transform:translateX(calc(-100% / 3))}100%{transform:translateX(0)}}
        @keyframes fadeInUp{from{opacity:0;transform:translateY(60px)}to{opacity:1;transform:translateY(0)}}
        
        /* Loading Custom Retro Arcade Styles */
        .arcade-title { font-family: 'Press Start 2P', monospace; font-size: 2.2rem; color: #ff79c6; text-shadow: 3px 3px #50fa7b; animation: breathe 1.5s infinite; text-align: center; line-height: 1.5; }
        .arcade-text { font-family: 'Jost', sans-serif; text-transform: uppercase; letter-spacing: 4px; font-size: 0.8rem; color: #8be9fd; margin: 10px 0; font-weight: 700; }
        .arcade-bar-container { width: 320px; height: 24px; background: #282a36; border: 3px solid #ff79c6; border-radius: 4px; padding: 2px; position: relative; box-shadow: 0 0 15px rgba(255, 121, 198, 0.4); }
        .arcade-bar-fill { height: 100%; background: linear-gradient(90deg, #ff79c6, #bd93f9); transition: width 0.08s linear; position: relative; }
        .arcade-bar-fill::after { content: ''; position: absolute; inset: 0; background: linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent); animation: shimmer 1s infinite; background-size: 200% 100%; }
        .arcade-hint-box { max-width: 450px; background: rgba(0,0,0,0.6); border-left: 4px solid #50fa7b; padding: 15px 20px; border-radius: 4px; color: #f8f8f2; font-family: 'Jost', sans-serif; font-size: 0.9rem; text-align: left; min-height: 70px; margin-top: 30px; box-shadow: 0 10px 30px rgba(0,0,0,0.5); }

        .story-card{animation:slideUp .9s cubic-bezier(0.34,1.2,0.64,1) forwards;background:rgba(255,255,255,0.04);backdrop-filter:blur(20px);border:1px solid rgba(249,168,212,0.2);border-radius:28px;padding:48px 44px;max-width:520px;text-align:center;position:relative;overflow:hidden;}
        .story-card::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse at 50% 0%,rgba(233,39,249,0.08) 0%,transparent 70%);pointer-events:none;}
        .story-title{font-family:'Cormorant Garamond',serif;font-size:2.6rem;font-weight:700;color:#fce4ec;margin-bottom:20px;animation:glow 3s ease-in-out infinite;}
        .story-body{font-family:'Jost',sans-serif;font-size:1.05rem;line-height:1.85;font-weight:200;color:#f3c6e0;font-style:italic;}
        .btn{display:inline-block;margin-top:32px;font-family:'Jost',sans-serif;font-size:.72rem;font-weight:400;letter-spacing:3px;text-transform:uppercase;color:#f9a8d4;background:transparent;border:1px solid rgba(249,168,212,0.5);padding:13px 36px;border-radius:50px;cursor:pointer;transition:all .35s;}
        .btn:hover{background:rgba(249,168,212,0.12);border-color:#f9a8d4;box-shadow:0 0 24px rgba(249,168,212,0.25);}
        .btn-blow{background:linear-gradient(135deg,rgba(168,85,247,0.3),rgba(236,72,153,0.3));border:1px solid rgba(216,180,254,0.6);color:#e9d5ff;font-size:.8rem;padding:15px 44px;animation:breathe 2.5s ease-in-out infinite;}
        .btn-blow:hover{background:linear-gradient(135deg,rgba(168,85,247,0.5),rgba(236,72,153,0.5));box-shadow:0 0 40px rgba(168,85,247,0.4);animation:none;}
        .chapter-label{font-family:'Jost',sans-serif;font-size:.65rem;letter-spacing:5px;text-transform:uppercase;color:rgba(249,168,212,0.5);margin-bottom:16px;}
        .marquee-row:hover div{animation-play-state:paused;}
      `}</style>

      {/* starfield */}
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        {Array.from({ length: 90 }, (_, i) => (
          <div key={i} style={{
            position: "absolute", borderRadius: "50%", background: "#fff",
            width: rand(1, 3.5), height: rand(1, 3.5),
            left: `${rand(0,100)}%`, top: `${rand(0,100)}%`,
            animation: `twinkle ${rand(2,6).toFixed(1)}s ease-in-out ${rand(0,5).toFixed(1)}s infinite`,
          }} />
        ))}
      </div>

      {/* petals */}
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 1 }}>
        {PETALS.map(p => (
          <div key={p.id} style={{
            position: "absolute", left: `${p.left}%`,
            width: p.size, height: p.size * 0.55,
            background: "linear-gradient(135deg,#ffd1dc,#ffb7c5)",
            borderRadius: "150% 0 150% 150%",
            animation: `fall ${p.dur}s linear ${p.delay}s infinite`,
            opacity: 0.6, transform: `rotate(${p.rot}deg)`,
          }} />
        ))}
      </div>

      {/* confetti */}
      {showConfetti && CONFETTI.map(c => (
        <div key={c.id} style={{
          position: "fixed", top: -20, left: `${c.left}%`,
          width: 9, height: 13, background: c.color,
          borderRadius: c.circle ? "50%" : 2, zIndex: 100,
          "--rot": `${c.rot}deg`,
          animation: `confettiFall ${c.dur}s ease-in ${c.delay}s forwards`,
          pointerEvents: "none",
        }} />
      ))}

      {/* page wrapper */}
      <div style={{
        display: "flex", flexDirection: "column", alignItems: "center",
        minHeight: "100vh",
      }}>

        {/* hero section container */}
        <div style={{
          minHeight: "100vh", width: "100%",
          display: "flex", alignItems: "center", justifyContent: "center",
          position: "relative", zIndex: 5,
        }}>
          
          {/* 🕹️ 7-SECOND LOADING SCREEN */}
          {stage === "loading" && (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "20px" }}>
              <div className="arcade-title">READY<br />PLAYER ALISHA</div>
              
              <div className="arcade-text" style={{ marginTop: 40, color: '#f8f8f2', opacity: 0.8 }}>
                {taskText}
              </div>

              <div className="arcade-bar-container">
                <div className="arcade-bar-fill" style={{ width: `${loadPercent}%` }} />
              </div>

              <div className="arcade-text" style={{ color: '#50fa7b', fontSize: '0.75rem' }}>
                LOADING... {loadPercent}%
              </div>

              <div className="arcade-hint-box">
                <div style={{ color: '#ff79c6', fontWeight: 'bold', fontSize: '0.75rem', marginBottom: '4px', fontFamily: "'Press Start 2P', monospace" }}>
                  💡 SYSTEM HINT
                </div>
                <div style={{ fontStyle: "italic", fontSize: "0.85rem" }}>
                  {GAMING_HINTS[hintIndex]}
                </div>
              </div>
            </div>
          )}

          {/* 🎁 POST-LOAD IMPACT CELEBRATION CARD */}
          {stage === "surpriseBanner" && (
            <div className="story-card" style={{ borderColor: "#50fa7b", boxShadow: "0 0 35px rgba(80,250,123,0.25)" }}>
              <div style={{ fontFamily: "'Press Start 2P', monospace", fontSize: "1.2rem", color: "#50fa7b", marginBottom: 20 }}>
                CRITICAL UNLOCKED!
              </div>
              <div className="story-title" style={{ fontSize: "2.8rem", lineHeight: 1.2, textShadow: "0 0 25px #ff79c6" }}>
                SURPRISE!<br />IT'S YOUR BIRTHDAY, ALISHA!
              </div>
              <p className="story-body" style={{ marginTop: 15 }}>
                The loading screens are down and the system is ready to explore your story. Let the celebration begin!
              </p>
              <button className="btn" style={{ borderColor: "#50fa7b", color: "#50fa7b" }} onClick={() => setStage("story1")}>
                Enter Chapter I ➔
              </button>
            </div>
          )}

          {/* CHAPTER 1 */}
          {stage === "story1" && (
            <div className="story-card">
              <div className="chapter-label">Chapter I</div>
              <div className="story-title">A Unique Soul</div>
              <p className="story-body">"Alisha, you carry a specific kind of light — the sort that doesn't demand attention but gently illuminates everyone around it. Rare, beautiful, and entirely yours."</p>
              <button className="btn" onClick={() => setStage("story2")}>Next Chapter →</button>
            </div>
          )}

          {/* CHAPTER 2 */}
          {stage === "story2" && (
            <div className="story-card">
              <div className="chapter-label">Chapter II</div>
              <div className="story-title">The Compass</div>
              <p className="story-body">"Your kindness is not just a trait — it is a compass. In a world that often feels like it's spinning, you are the stillness that helps everyone find their way."</p>
              <button className="btn" onClick={() => setStage("story3")}>Continue →</button>
            </div>
          )}

          {/* CHAPTER 3 */}
          {stage === "story3" && (
            <div className="story-card">
              <div className="chapter-label">Chapter III</div>
              <div className="story-title">True Magic</div>
              <p className="story-body">"Beyond every shared laugh and quiet memory lives a deep, unspoken admiration. Today the whole universe pauses, just for a moment, to celebrate you."</p>
              <button className="btn" onClick={() => setStage("celebration")}>The Final Surprise ✨</button>
            </div>
          )}

          {/* CELEBRATION */}
          {stage === "celebration" && (
            <div style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center" }}>
              <div style={{
                fontFamily: "'Cormorant Garamond',serif",
                fontSize: "clamp(1.8rem,4.5vw,2.8rem)", color: "#fce4ec", marginBottom: 30,
                animation: "glow 3s ease-in-out infinite",
              }}>
                {isCut ? "🌸 Happy Birthday, Alisha! 🌸" : blown ? "Now cut your cake! ✂️" : "Make a wish & blow the candles!"}
              </div>

              <div style={{ position: "relative", display: "inline-block" }}>
                {showGirl && (
                  <div style={{ position: "absolute", right: -155, bottom: 55, zIndex: 20, animation: "slideUp 0.5s ease-out" }}>
                    <GirlBlowing onDone={handleGirlDone} />
                  </div>
                )}
                <div style={{
                  transform: `rotateY(${mousePos.x}deg) rotateX(${-mousePos.y}deg)`,
                  transformStyle: "preserve-3d", transition: "transform 0.1s",
                }}>
                  <RealisticCake blown={blown} onCut={handleCut} isCut={isCut} />
                </div>
              </div>

              {!blown && !showGirl && (
                <button className="btn btn-blow" onClick={handleBlow} style={{ marginTop: 26 }}>
                  💨 &nbsp; Blow the Candles
                </button>
              )}

              {isCut && (
                <>
                  <div style={{
                    marginTop: 28, fontFamily: "'Cormorant Garamond',serif", fontSize: "1.5rem",
                    background: "linear-gradient(90deg,#f9a8d4,#fbbf24,#a78bfa,#f9a8d4)",
                    backgroundSize: "200% auto",
                    WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                    animation: "shimmer 2.5s linear infinite",
                  }}>
                    Wishing you endless joy, love &amp; cake! 🎂
                  </div>
                  {showPhotos && (
                    <div style={{ marginTop: 16, fontFamily: "'Jost',sans-serif", fontSize: "0.75rem", letterSpacing: "3px", color: "#c084fc", animation: "breathe 2s ease-in-out infinite" }}>
                      ↓ scroll for memories ↓
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </div>

        {/* PHOTO MARQUEE GALLERY */}
        {showPhotos && (
          <div style={{
            width: "100%", paddingBottom: 80,
            animation: "fadeInUp 1.2s cubic-bezier(0.34,1.1,0.64,1) forwards",
            zIndex: 5,
          }}>
            <div style={{ textAlign: "center", marginBottom: 48, padding: "0 20px" }}>
              <div style={{
                fontFamily: "'Jost',sans-serif", fontSize: "0.65rem",
                letterSpacing: "6px", textTransform: "uppercase",
                color: "#c084fc", marginBottom: 12,
              }}>
                a gallery of moments
              </div>
              <div style={{
                fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(2.2rem,5vw,3.5rem)",
                fontWeight: 700, color: "#fce4ec",
                animation: "glow 4s ease-in-out infinite",
              }}>
                Our Beautiful Memories
              </div>
              <div style={{
                width: 60, height: 2, margin: "16px auto 0",
                background: "linear-gradient(90deg,transparent,#c084fc,transparent)",
              }} />
            </div>

            <div style={{
              textAlign: "center", marginBottom: 32,
              fontFamily: "'Jost',sans-serif", fontSize: "0.7rem",
              color: "rgba(249,168,212,0.5)", letterSpacing: "1px",
            }}>
              {/* Replace photo placeholders with real images in the <code style={{ color: "#a78bfa" }}>ROW1 / ROW2 / ROW3</code> arrays &nbsp;•&nbsp; Hover a row to pause */}
            </div>

            <div className="marquee-row" style={{ marginBottom: 18 }}>
              <MarqueeRow photos={ROW1} direction="left" speed={200} />
            </div>

            <div className="marquee-row" style={{ marginBottom: 18 }}>
              <MarqueeRow photos={ROW2} direction="right" speed={170} />
            </div>

            <div className="marquee-row" style={{ marginBottom: 48 }}>
              <MarqueeRow photos={ROW3} direction="left" speed={180} />
            </div>

            <div style={{ textAlign: "center", padding: "0 20px" }}>
              <div style={{
                fontFamily: "'Cormorant Garamond',serif", fontStyle: "italic",
                fontSize: "clamp(1.1rem,2.5vw,1.4rem)", color: "#f3c6e0",
                maxWidth: 540, margin: "0 auto 32px",
                lineHeight: 1.8,
              }}>
                "Every photo is a stolen piece of time — and every single one with you is worth keeping forever."
              </div>
              <div style={{ fontFamily: "'Jost',sans-serif", fontSize: "0.7rem", letterSpacing: "3px", color: "#a78bfa", marginBottom: 24 }}>
                — with all my love 💜
              </div>
              <button className="btn" onClick={() => window.location.reload()}>↺ Replay the Magic</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}