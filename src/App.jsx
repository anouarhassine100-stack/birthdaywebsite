
import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

// ═══════════════════════════════════════════════════════════
// ✏️  CUSTOMIZE EVERYTHING IN THIS BLOCK
// ═══════════════════════════════════════════════════════════
const CONFIG = {
  girlfriendName: "Sara",
  yourName: "Anouar",
  relationshipStartDate: "2025-10-11", // YYYY-MM-DD
  nextMeetupDate: "2026-08-07",        // YYYY-MM-DD
  messagesExchanged: "not enough",
  distanceBetweenUs: "5,240 km",
  city1: "Marrakech",
  city2: "New York",
  loveLetter: `lghzala dyali,

Every morning I wake up and the first thing I think of is you — your smile, the way you laugh at your own jokes before you finish them, and the sound of your voice when you're trying to be serious but can't help smiling.

Distance is a strange thing. It makes ordinary moments feel precious. A good night text, a random photo of something that reminded me of you, a video call that goes on for hours until one of us falls asleep — these little things have become my favorite part of every single day.

I don't know exactly when I fell for you, but I know it was somewhere between laughing at nothing and talking about everything. You are the person I want to tell everything to. The first one I think of when something good happens.

On your birthday, I want you to know: you are worth every mile, every time zone, every moment of missing you. You are my home, no matter how far we are.

I love you endlessly.

Forever yours,
Anouar ❤️`,
  surpriseMessage: "This gift is simple: it's a promise. To be there. Always. Through every kilometer, every timezone, every hard day — I choose you, today and every day. Happy Birthday, my love. 🌹",
  loveNotes: [
    "You make every ordinary day feel like an adventure 🌟",
    "The way you laugh is my favorite sound in the world 😂❤️",
    "I'd cross any ocean just to hold your hand 🌊",
    "You're the reason I believe in soulmates ✨",
    "Even your weird habits are adorable to me 🤭",
    "You make me want to be a better person every day 🌱",
    "I fall for you a little more every single day 💫",
    "Distance is just a test our love keeps acing 📚",
    "You're my favorite notification 📱❤️",
    "I love how you care about literally everything 🌍",
    "Your voice is the best song I know 🎵",
    "You're the plot twist I never saw coming 📖",
    "I love that you're weird in exactly my kind of way 🦋",
    "You make every time zone worth staying up for ⏰",
    "My heart does something embarrassing every time I see you 💓",
    "You are the definition of home for me 🏠",
    "I smile at my phone too much because of you 😊",
    "The best decision I ever made was falling for you 🍀",
    "You're my favorite person to overthink with 🤔💕",
    "I love how you make everything feel lighter 🌸",
    "You have absolutely ruined me for anyone else 😅❤️",
    "Every love song suddenly made sense when I met you 🎶",
    "I love you even when the WiFi is bad 😤❤️",
    "You make the world better just by existing 🌺",
    "I think about you approximately too many times per day 💭",
    "You are so, so loved — in case you needed a reminder 💌",
    "Falling for you was the easiest thing I've ever done 🪂",
    "I'd watch your favorite terrible show a thousand more times 📺",
    "You're the reason I look forward to tomorrow 🌅",
    "Happy Birthday to the most beautiful soul I know 🎂✨",
  ],
  photos: [
    { src: "https://placehold.co/400x500/FFD6E8/c9849a?text=Memory+1+%F0%9F%93%B8", caption: "Our first photo together 📸" },
    { src: "https://placehold.co/400x300/FFC1D6/c9849a?text=Memory+2+%E2%9C%A8", caption: "That perfect evening ✨" },
    { src: "https://placehold.co/400x600/E8D7FF/9b89c9?text=Memory+3+%F0%9F%98%82", caption: "Laughing at nothing 😂" },
    { src: "https://placehold.co/400x400/FFD6E8/c9849a?text=Memory+4+%F0%9F%8C%B8", caption: "Best day ever 🌸" },
    { src: "https://placehold.co/400x350/FFC1D6/c9849a?text=Memory+5+%F0%9F%92%95", caption: "You looked beautiful here 💕" },
    { src: "https://placehold.co/400x500/E8D7FF/9b89c9?text=Memory+6+%F0%9F%8C%B9", caption: "My favorite smile 🌹" },
  ],
  surprisePhoto: "https://placehold.co/280x280/FFD6E8/c9849a?text=Us+%F0%9F%92%95",
};
// ═══════════════════════════════════════════════════════════

// ── helpers ──
function getDaysSince(d) {
  return Math.max(0, Math.floor((new Date() - new Date(d)) / 86400000));
}
function getDaysUntil(d) {
  return Math.max(0, Math.floor((new Date(d) - new Date()) / 86400000));
}
function rnd(a, b) { return Math.random() * (b - a) + a; }

// ── CONFETTI ──
function Confetti({ active }) {
  if (!active) return null;
  const colors = ["#FFD6E8","#FFC1D6","#E8D7FF","#FFB7C5","#f0a0be","#d4a8e0","#fff","#ffd700"];
  return (
    <div style={{ position:"fixed", inset:0, pointerEvents:"none", zIndex:9999, overflow:"hidden" }}>
      {Array.from({length:80}).map((_,i) => (
        <motion.div key={i}
          style={{ position:"absolute", width:10, height:10, borderRadius:2,
            backgroundColor: colors[i % colors.length],
            left:`${rnd(0,100)}%`, top:"-20px" }}
          animate={{ y:["0vh","115vh"], x:[0, rnd(-180,180)], rotate:[0, rnd(360,900)], opacity:[1,0.8,0] }}
          transition={{ duration: rnd(2.5,5.5), delay: rnd(0,1.5), ease:"easeIn" }}
        />
      ))}
    </div>
  );
}

// ── FIREWORKS ──
function Fireworks({ active }) {
  if (!active) return null;
  const bursts = Array.from({length:10});
  const colors = ["#FFB7C5","#f0a0be","#E8D7FF","#ffd700","#FFD6E8","#FF69B4"];
  return (
    <div style={{ position:"fixed", inset:0, pointerEvents:"none", zIndex:9998, overflow:"hidden" }}>
      {bursts.map((_,bi) => {
        const cx = rnd(10,90), cy = rnd(10,60);
        return Array.from({length:12}).map((_,pi) => {
          const angle = (pi/12)*2*Math.PI;
          const dist = rnd(40,100);
          return (
            <motion.div key={`${bi}-${pi}`}
              style={{ position:"absolute", width:8, height:8, borderRadius:"50%",
                backgroundColor: colors[(bi*pi)%colors.length],
                left:`${cx}%`, top:`${cy}%` }}
              animate={{ x: Math.cos(angle)*dist, y: Math.sin(angle)*dist, opacity:[1,1,0], scale:[1,0.5,0] }}
              transition={{ duration: rnd(0.8,1.5), delay: bi*0.18 + rnd(0,0.2), ease:"easeOut" }}
            />
          );
        });
      })}
    </div>
  );
}

// ── TYPEWRITER ──
function Typewriter({ text, speed = 40, className = "" }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    let current = 0;

    const interval = setInterval(() => {
      current++;

      if (current > text.length) {
        clearInterval(interval);
        return;
      }

      setIndex(current);
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed]);

  const shown = text.slice(0, index);
  const done = index >= text.length;

  return (
    <span className={className}>
      {shown}
      {!done && (
        <span style={{ animation: "blink 1s step-end infinite" }}>
          |
        </span>
      )}
    </span>
  );
}

// ── NAV ──
function Nav() {
  const links = [
    ["#hero","🏠"],["#counter","💑"],["#notes","💌"],
    ["#game","🎮"],["#photos","📸"],["#letter","📜"],
    ["#cake","🎂"],["#gift","🎁"],["#final","🌍"],
  ];
  return (
    <nav style={{
      position:"fixed", top:0, left:0, right:0, zIndex:100,
      background:"rgba(255,255,255,0.85)", backdropFilter:"blur(12px)",
      borderBottom:"1px solid #FFD6E8", padding:"8px 16px",
      display:"flex", justifyContent:"center", gap:8, flexWrap:"wrap"
    }}>
      {links.map(([href,label]) => (
        <a key={href} href={href} style={{
          fontSize:18, textDecoration:"none", padding:"4px 6px",
          borderRadius:8, transition:"background 0.2s"
        }}
          onMouseEnter={e=>e.target.style.background="#FFD6E8"}
          onMouseLeave={e=>e.target.style.background="transparent"}
        >{label}</a>
      ))}
    </nav>
  );
}

// ── SECTION ──
function Section({ id, bg, children }) {
  return (
    <motion.section id={id}
      style={{ position:"relative", padding:"100px 16px 80px", background: bg || "white", overflow:"hidden" }}
      initial={{ opacity:0, y:50 }}
      whileInView={{ opacity:1, y:0 }}
      viewport={{ once:true, margin:"-60px" }}
      transition={{ duration:0.7, ease:"easeOut" }}
    >
      {children}
    </motion.section>
  );
}

function STitle({ children }) {
  return (
    <h2 style={{
      textAlign:"center", marginBottom:6,
      fontSize:"clamp(1.6rem,4vw,2.5rem)", fontWeight:800,
      background:"linear-gradient(135deg,#F472B6,#EC4899,#A855F7)",
      WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent"
    }}>{children}</h2>
  );
}
function SSub({ children }) {
  return <p style={{ textAlign:"center", color:"#F9A8D4", fontSize:12, letterSpacing:3, textTransform:"uppercase", fontWeight:600, marginBottom:36 }}>{children}</p>;
}

// ─────────────────────────────────────────────
// 1. HERO
// ─────────────────────────────────────────────
function HeroSection({ musicOn, setMusicOn }) {
  const hearts = Array.from({length:20});
  return (
    <section id="hero" style={{
      position:"relative", minHeight:"100vh", display:"flex", flexDirection:"column",
      alignItems:"center", justifyContent:"center", overflow:"hidden",
      background:"linear-gradient(135deg, #FFF0F5 0%, #FFF5F7 40%, #F3EEFF 100%)",
      paddingTop:64
    }}>
      {/* Floating bg hearts */}
      <div style={{position:"absolute",inset:0,pointerEvents:"none",overflow:"hidden"}}>
        {hearts.map((_,i) => (
          <motion.div key={i}
            style={{ position:"absolute", fontSize: rnd(20,40), left:`${rnd(2,96)}%`, bottom:-60 }}
            animate={{ y:[0,-window.innerHeight-120], x:[0, rnd(-80,80)], opacity:[0,0.6,0.6,0], scale:[0.5, rnd(0.8,1.4), 0.4] }}
            transition={{ duration: rnd(8,15), delay: rnd(0,12), repeat:Infinity, ease:"easeInOut" }}
          >
            {["❤️","💕","💗"][i%5]}
          </motion.div>
        ))}
      </div>

      {/* Music btn */}
      <motion.button onClick={() => setMusicOn(v=>!v)}
        style={{
          position:"absolute", top:72, right:20, zIndex:10,
          background:"rgba(255,255,255,0.8)", backdropFilter:"blur(8px)",
          border:"1.5px solid #FFD6E8", borderRadius:999, padding:"8px 18px",
          fontSize:13, fontWeight:700, color:"#EC4899", cursor:"pointer"
        }}
        whileHover={{scale:1.05}} whileTap={{scale:0.95}}
      >
        {musicOn ? "🎵 Music On" : "🔇 Music Off"}
      </motion.button>

      <div style={{ position:"relative", zIndex:5, textAlign:"center", padding:"0 20px", maxWidth:640 }}>
        <motion.div initial={{scale:0}} animate={{scale:1}} transition={{type:"spring",stiffness:100,delay:0.2}} style={{fontSize:80,marginBottom:20}}>
          🎂
        </motion.div>
        <motion.h1 initial={{opacity:0,y:-30}} animate={{opacity:1,y:0}} transition={{duration:0.8,delay:0.5}}
          style={{ fontSize:"clamp(2rem,7vw,4rem)", fontWeight:900, lineHeight:1.1, marginBottom:16 }}>
          <span style={{ background:"linear-gradient(135deg,#F472B6,#EC4899,#A855F7)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>
            Happy Birthday,
          </span>
          <br/>
          <span style={{color:"#EC4899"}}>Alghzala Dyali ❤️</span>
        </motion.h1>
        <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1.1}}
          style={{fontSize:"clamp(1rem,3vw,1.25rem)", color:"#F472B6", fontWeight:500, minHeight:"2em"}}>
          <Typewriter text={`Today is all about you, ${CONFIG.girlfriendName} — the love of my life 🌸`} speed={42} />
        </motion.div>

        <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:3.5}}
          style={{marginTop:28, display:"flex", flexWrap:"wrap", justifyContent:"center", gap:10}}>
          {[["#notes","💕 Love Notes"],["#game","🎮 Mini Game"],["#photos","📸 Memories"],["#cake","🎂 Make a Wish"]].map(([href,label]) => (
            <a key={href} href={href} style={{
              background:"rgba(255,255,255,0.75)", backdropFilter:"blur(8px)",
              border:"1.5px solid #FFD6E8", borderRadius:999, padding:"8px 18px",
              fontSize:13, fontWeight:700, color:"#EC4899", textDecoration:"none",
              transition:"all 0.2s"
            }}
              onMouseEnter={e=>{e.target.style.background="#FFD6E8";e.target.style.transform="scale(1.05)"}}
              onMouseLeave={e=>{e.target.style.background="rgba(255,255,255,0.75)";e.target.style.transform="scale(1)"}}
            >{label}</a>
          ))}
        </motion.div>
      </div>

      <motion.div style={{position:"absolute",bottom:28,left:"50%",transform:"translateX(-50%)",color:"#F9A8D4",fontSize:13,textAlign:"center"}}
        animate={{y:[0,8,0]}} transition={{repeat:Infinity,duration:1.6}}>
        scroll down ↓
      </motion.div>
    </section>
  );
}

// ─────────────────────────────────────────────
// 2. COUNTER
// ─────────────────────────────────────────────
function RelationshipCounter() {
  const stats = [
    { label:"Days Together", value: getDaysSince(CONFIG.relationshipStartDate).toLocaleString(), emoji:"💑" },
    { label:"Messages Exchanged", value: CONFIG.messagesExchanged, emoji:"💬" },
    { label:"Distance Between Us", value: CONFIG.distanceBetweenUs, emoji:"✈️" },
    { label:"Days Until Next Meetup", value: getDaysUntil(CONFIG.nextMeetupDate), emoji:"📅" },
  ];
  return (
    <Section id="counter" bg="linear-gradient(135deg,#FFF0F5,#FFF5F7)">
      <STitle>Our Story in Numbers</STitle>
      <SSub>Every number is a love story</SSub>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(140px,1fr))", gap:16, maxWidth:700, margin:"0 auto" }}>
        {stats.map((s,i) => (
          <motion.div key={i}
            style={{ background:"rgba(255,255,255,0.9)", borderRadius:24, padding:"24px 16px", textAlign:"center",
              boxShadow:"0 4px 20px #FFD6E855", border:"1px solid #FFD6E8" }}
            initial={{opacity:0,scale:0.8}} whileInView={{opacity:1,scale:1}} viewport={{once:true}}
            transition={{delay:i*0.12,type:"spring"}}
            whileHover={{scale:1.05,boxShadow:"0 8px 30px #FFD6E888"}}
          >
            <div style={{fontSize:32,marginBottom:8}}>{s.emoji}</div>
            <div style={{fontSize:"clamp(1.4rem,3vw,2rem)",fontWeight:800,color:"#EC4899",lineHeight:1.1}}>{s.value}</div>
            <div style={{fontSize:11,color:"#F9A8D4",marginTop:6,fontWeight:600,lineHeight:1.3}}>{s.label}</div>
          </motion.div>
        ))}
      </div>
      <p style={{textAlign:"center",color:"#F9A8D4",marginTop:20,fontSize:13}}>
        BNTI— FINMA KNTI ANBGHIK KTER 💕
      </p>
    </Section>
  );
}

// ─────────────────────────────────────────────
// 3. LOVE NOTES
// ─────────────────────────────────────────────
function LoveNotes() {
  const [opened, setOpened] = useState(null);
  const [revealed, setRevealed] = useState(new Set());

  const open = (i) => {
    setOpened(i);
    setRevealed(prev => new Set([...prev, i]));
  };

  return (
    <Section id="notes" bg="linear-gradient(135deg,#F3EEFF,#FFF0F5)">
      <STitle>30 Reasons I Love You</STitle>
      <SSub>Click each heart to reveal a secret</SSub>
      <div style={{ display:"flex", flexWrap:"wrap", justifyContent:"center", gap:12, maxWidth:640, margin:"0 auto 24px" }}>
        {CONFIG.loveNotes.map((_, i) => (
          <motion.button key={i}
            onClick={() => open(i)}
            style={{ fontSize:28, background:"none", border:"none", cursor:"pointer",
              filter: revealed.has(i) ? "none" : "grayscale(1) brightness(1.2)" }}
            whileHover={{scale:1.3}} whileTap={{scale:0.9}}
            animate={opened===i ? {scale:[1.3,1.1,1.25]} : {}}
          >
            {revealed.has(i) ? "❤️" : "🤍"}
          </motion.button>
        ))}
      </div>
      <div style={{maxWidth:360, margin:"0 auto", minHeight:120}}>
        <AnimatePresence mode="wait">
          {opened !== null && (
            <motion.div key={opened}
              initial={{opacity:0,y:20,scale:0.9}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:-10,scale:0.95}}
              transition={{type:"spring",stiffness:200}}
              style={{ background:"rgba(255,255,255,0.95)", borderRadius:24, boxShadow:"0 8px 32px #FFD6E877",
                border:"1px solid #FFD6E8", padding:"28px 24px", textAlign:"center" }}
            >
              <div style={{fontSize:40,marginBottom:12}}>💌</div>
              <p style={{color:"#BE185D",fontWeight:600,fontSize:15,lineHeight:1.6}}>{CONFIG.loveNotes[opened]}</p>
              <p style={{color:"#F9A8D4",fontSize:11,marginTop:10}}>#{opened+1} of 30</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <p style={{textAlign:"center",color:"#F9A8D4",fontSize:12,marginTop:8}}>
        {revealed.size}/30 hearts opened 💕
      </p>
      
    </Section>
  );
}

// ─────────────────────────────────────────────
// 4. MINI GAME
// ─────────────────────────────────────────────
function MiniGame({ onComplete }) {
  const [phase, setPhase] = useState("idle"); // idle | playing | done
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(20);
  const [fallers, setFallers] = useState([]);
  const gameRef = useRef(null);
  const idRef = useRef(0);
  const spawnRef = useRef(null);
  const timerRef = useRef(null);

  const startGame = () => {
    setScore(0); setTimeLeft(20); setFallers([]); setPhase("playing");
  };

  useEffect(() => {
    if (phase !== "playing") return;
    spawnRef.current = setInterval(() => {
      const w = gameRef.current?.clientWidth || 300;
      const id = idRef.current++;
      setFallers(prev => [...prev, {
        id, x: rnd(10, w-50),
        emoji: ["❤️","💕","🌸","💗","✨"][id%5],
        dur: rnd(2.5,5)
      }]);
    }, 750);
    timerRef.current = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          clearInterval(spawnRef.current); clearInterval(timerRef.current);
          setPhase("done"); onComplete(); return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => { clearInterval(spawnRef.current); clearInterval(timerRef.current); };
  }, [phase, onComplete]);

  const catchIt = (id) => {
    setFallers(prev => prev.filter(h=>h.id!==id));
    setScore(s=>s+1);
  };

  return (
    <Section id="game" bg="linear-gradient(135deg,#FFF0F5,#F3EEFF)">
      <STitle>Catch the Hearts 🎮</STitle>
      <SSub>Tap every floating heart!</SSub>
      <div style={{maxWidth:360,margin:"0 auto"}}>
        {phase==="idle" && (
          <motion.button onClick={startGame}
            style={{ width:"100%", background:"linear-gradient(135deg,#F472B6,#EC4899)", color:"white",
              fontWeight:800, padding:"16px 0", borderRadius:20, border:"none", fontSize:18, cursor:"pointer" }}
            whileHover={{scale:1.03}} whileTap={{scale:0.97}}
          >🎮 Start Game</motion.button>
        )}

        {phase==="playing" && (
          <>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:10,color:"#EC4899",fontWeight:700,fontSize:14}}>
              <span>❤️ Score: {score}</span>
              <span>⏱ {timeLeft}s</span>
            </div>
            <div ref={gameRef} style={{
              position:"relative", height:280, borderRadius:24,
              background:"rgba(255,255,255,0.6)", border:"2px solid #FFD6E8", overflow:"hidden"
            }}>
              {fallers.map(h => (
                <motion.button key={h.id}
                  style={{position:"absolute",fontSize:28,left:h.x,top:0,background:"none",border:"none",cursor:"pointer",lineHeight:1}}
                  animate={{y:300}} transition={{duration:h.dur,ease:"linear"}}
                  onAnimationComplete={() => setFallers(p=>p.filter(x=>x.id!==h.id))}
                  onClick={() => catchIt(h.id)}
                  whileTap={{scale:1.6}}
                >{h.emoji}</motion.button>
              ))}
            </div>
          </>
        )}

        {phase==="done" && (
          <motion.div initial={{opacity:0,scale:0.8}} animate={{opacity:1,scale:1}}
            style={{ textAlign:"center", background:"rgba(255,255,255,0.95)", borderRadius:24,
              padding:36, boxShadow:"0 8px 32px #FFD6E877", border:"1px solid #FFD6E8" }}>
            <div style={{fontSize:60,marginBottom:10}}>🏆</div>
            <h3 style={{color:"#EC4899",fontSize:22,fontWeight:800,margin:"0 0 6px"}}>
              You caught {score} hearts!
            </h3>
            <p style={{color:"#F9A8D4",fontSize:13,marginBottom:20}}>Just like you caught mine 💕</p>
            <button onClick={startGame}
              style={{background:"linear-gradient(135deg,#F472B6,#EC4899)",color:"white",
                fontWeight:700,padding:"10px 24px",borderRadius:999,border:"none",cursor:"pointer",fontSize:14}}>
              Play Again 🎮
            </button>
          </motion.div>
        )}
      </div>
    </Section>
  );
}

// ─────────────────────────────────────────────
// 5. PHOTO WALL
// ─────────────────────────────────────────────
function PhotoWall() {
  const [modal, setModal] = useState(null);
  return (
    <Section id="photos" bg="linear-gradient(135deg,#F3EEFF,#FFF0F5)">
      <STitle>Our Memory Wall 📸</STitle>
      <SSub>Every photo a treasure</SSub>
      <div style={{columns:"2 200px",gap:12,maxWidth:720,margin:"0 auto"}}>
        {CONFIG.photos.map((p,i) => (
          <motion.div key={i}
            style={{breakInside:"avoid",marginBottom:12,borderRadius:16,overflow:"hidden",
              boxShadow:"0 4px 16px #FFD6E855",border:"1px solid #FFD6E8",cursor:"pointer"}}
            initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*0.1}}
            whileHover={{scale:1.03,boxShadow:"0 10px 30px #FFD6E8AA"}}
            onClick={() => setModal(p)}
          >
            <img src={p.src} alt={p.caption} style={{width:"100%",display:"block",objectFit:"cover"}} loading="lazy"/>
            <div style={{background:"rgba(255,255,255,0.9)",padding:"8px 12px",fontSize:12,color:"#EC4899",fontWeight:600}}>{p.caption}</div>
          </motion.div>
        ))}
      </div>
      <AnimatePresence>
        {modal && (
          <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}
            onClick={() => setModal(null)}
            style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.55)",zIndex:200,
              display:"flex",alignItems:"center",justifyContent:"center",padding:20}}>
            <motion.div initial={{scale:0.8,opacity:0}} animate={{scale:1,opacity:1}} exit={{scale:0.8,opacity:0}}
              onClick={e=>e.stopPropagation()}
              style={{background:"white",borderRadius:24,overflow:"hidden",maxWidth:420,width:"100%",boxShadow:"0 20px 60px rgba(0,0,0,0.3)"}}>
              <img src={modal.src} alt={modal.caption} style={{width:"100%",objectFit:"cover"}}/>
              <div style={{padding:20,textAlign:"center"}}>
                <p style={{color:"#EC4899",fontWeight:700,fontSize:15}}>{modal.caption}</p>
                <button onClick={()=>setModal(null)} style={{marginTop:10,color:"#F9A8D4",fontSize:12,background:"none",border:"none",cursor:"pointer",textDecoration:"underline"}}>Close</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}

// ─────────────────────────────────────────────
// 6. LOVE LETTER
// ─────────────────────────────────────────────
function LoveLetter() {
  const [open, setOpen] = useState(false);
  const [typing, setTyping] = useState(false);
  const handle = () => { if(open) return; setOpen(true); setTimeout(()=>setTyping(true),700); };
  return (
    <Section id="letter" bg="linear-gradient(135deg,#FFF0F5,#FFF5F7)">
      <STitle>A Letter from to you 💌</STitle>
      <SSub>Tap the envelope to open</SSub>
      <div style={{maxWidth:540,margin:"0 auto",textAlign:"center"}}>
        {!open && (
          <motion.div onClick={handle} style={{cursor:"pointer",userSelect:"none"}}
            whileHover={{scale:1.06}} whileTap={{scale:0.96}}>
            <div style={{fontSize:96,marginBottom:12}}>💌</div>
            <p style={{color:"#F9A8D4",fontSize:13}}>Tap the envelope to open your letter</p>
          </motion.div>
        )}
        <AnimatePresence>
          {open && (
            <motion.div initial={{opacity:0,scaleY:0}} animate={{opacity:1,scaleY:1}}
              transition={{duration:0.6,ease:"easeOut"}} style={{transformOrigin:"top",
                background:"rgba(255,255,255,0.95)", borderRadius:24, boxShadow:"0 8px 40px #FFD6E877",
                border:"1px solid #FFD6E8", padding:36, textAlign:"left"}}>
              <div style={{textAlign:"center",fontSize:40,marginBottom:20}}>💌</div>
              {typing && (
                <div style={{color:"#BE185D",fontSize:14,lineHeight:1.9,fontWeight:500,whiteSpace:"pre-line"}}>
                  <Typewriter text={CONFIG.loveLetter} speed={16}/>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Section>
  );
}

// ─────────────────────────────────────────────
// 7. BIRTHDAY CAKE
// ─────────────────────────────────────────────
function BirthdayCake({ onBlowAll }) {
  const total = 6;
  const [blown, setBlown] = useState([]);
  const [allDone, setAllDone] = useState(false);
  const candleColors = ["#FFB7C5","#E8D7FF","#FFC1D6","#FFD6E8","#d4a8e0","#f9c8d8"];
  const candleHeights = [48,56,40,60,44,52];

  const blow = (i) => {
    if(blown.includes(i)) return;
    const next=[...blown,i];
    setBlown(next);
    if(next.length===total){ setAllDone(true); onBlowAll(); }
  };

  return (
    <Section id="cake" bg="linear-gradient(135deg,#F3EEFF,#FFF0F5)">
      <STitle>Make a Wish! 🎂</STitle>
      <SSub>Click each candle to blow it out</SSub>
      <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:24}}>
        {/* Candles */}
        <div style={{display:"flex",alignItems:"flex-end",gap:16}}>
          {Array.from({length:total}).map((_,i) => (
            <motion.div key={i} onClick={()=>blow(i)} style={{display:"flex",flexDirection:"column",alignItems:"center",cursor:"pointer"}}
              whileHover={{scale:1.15}} whileTap={{scale:0.9}}>
              <AnimatePresence>
                {!blown.includes(i)
                  ? <motion.div key="flame" exit={{scale:0,opacity:0}} style={{fontSize:24}}
                      animate={{scale:[1,1.1,1],rotate:[-6,6,-6]}} transition={{repeat:Infinity,duration:0.85}}>🔥</motion.div>
                  : <motion.div key="blown" initial={{opacity:0}} animate={{opacity:0.4}} style={{fontSize:22}}>💨</motion.div>
                }
              </AnimatePresence>
              <div style={{width:12,height:candleHeights[i],borderRadius:"4px 4px 2px 2px",background:candleColors[i]}}/>
            </motion.div>
          ))}
        </div>

        {/* Cake body */}
        <div style={{position:"relative",display:"flex",flexDirection:"column",alignItems:"center"}}>
          <div style={{
            width:200,height:90,background:"linear-gradient(180deg,#FECDD3,#FDA4AF)",
            borderRadius:"12px 12px 32px 32px",display:"flex",alignItems:"center",justifyContent:"center",
            boxShadow:"0 8px 20px #FFB7C566",fontSize:40}}>🎂</div>
          <div style={{width:220,height:20,background:"#FECDD3",borderRadius:"0 0 50% 50%",boxShadow:"0 4px 8px #FFB7C544",marginTop:-10}}/>
        </div>

        {!allDone
          ? <p style={{color:"#F9A8D4",fontSize:13}}>{blown.length}/{total} candles blown out</p>
          : <motion.div initial={{opacity:0,scale:0.8}} animate={{opacity:1,scale:1}}
              style={{textAlign:"center",background:"rgba(255,255,255,0.95)",borderRadius:24,
                padding:"24px 32px",boxShadow:"0 8px 32px #FFD6E877",border:"1px solid #FFD6E8"}}>
              <div style={{fontSize:48,marginBottom:8}}>✨🎉✨</div>
              <p style={{color:"#EC4899",fontWeight:800,fontSize:18,margin:"0 0 6px"}}>i know what u wishing for abnti!</p>
              <p style={{color:"#F9A8D4",fontSize:13}}>your wishes is my commands princess</p>
            </motion.div>
        }
      </div>
    </Section>
  );
}

// ─────────────────────────────────────────────
// 8. SURPRISE GIFT
// ─────────────────────────────────────────────
function SurpriseGift() {
  const [opened, setOpened] = useState(false);
  return (
    <Section id="gift" bg="linear-gradient(135deg,#FFF0F5,#F3EEFF)">
      <STitle>OPEN UR GIFT 🎁</STitle>
      <SSub>Something just for you</SSub>
      <div style={{maxWidth:340,margin:"0 auto",textAlign:"center"}}>
        <AnimatePresence mode="wait">
          {!opened ? (
            <motion.div key="box" onClick={()=>setOpened(true)} style={{cursor:"pointer",userSelect:"none"}}
              whileHover={{scale:1.05}} whileTap={{scale:0.95}}
              animate={{y:[0,-14,0]}} transition={{repeat:Infinity,duration:2,ease:"easeInOut"}}>
              <div style={{fontSize:100,marginBottom:12}}>🎁</div>
              <p style={{color:"#F9A8D4",fontSize:13}}>Tap to unwrap your gift</p>
            </motion.div>
          ) : (
            <motion.div key="reveal" initial={{opacity:0,scale:0.7}} animate={{opacity:1,scale:1}}
              transition={{type:"spring",stiffness:150}}
              style={{background:"rgba(255,255,255,0.95)",borderRadius:28,boxShadow:"0 12px 40px #FFD6E877",
                border:"1px solid #FFD6E8",padding:36}}>
              <div style={{fontSize:48,marginBottom:12}}>🌹</div>
              <img src={CONFIG.surprisePhoto} alt="Surprise"
                style={{width:140,height:140,borderRadius:20,objectFit:"cover",margin:"0 auto 20px",
                  display:"block",boxShadow:"0 4px 20px #FFD6E8AA",border:"4px solid #FFD6E8"}}/>
              <p style={{color:"#BE185D",fontWeight:600,fontSize:14,lineHeight:1.7}}>{CONFIG.surpriseMessage}</p>
              <p style={{color:"#F9A8D4",fontSize:12,marginTop:12}}>— {CONFIG.yourName} ❤️</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Section>
  );
}

// ─────────────────────────────────────────────
// 9. FINAL SECTION
// ─────────────────────────────────────────────
function FinalSection() {
  return (
    <section id="final" style={{
      position:"relative",padding:"120px 20px 80px",overflow:"hidden",
      background:"linear-gradient(135deg,#FFE4EE,#FFF0F5,#EEE0FF)",textAlign:"center"
    }}>
      {/* Falling hearts */}
      <div style={{position:"absolute",inset:0,pointerEvents:"none",overflow:"hidden"}}>
        {Array.from({length:30}).map((_,i) => (
          <motion.div key={i}
            style={{position:"absolute",fontSize:rnd(16,32),left:`${rnd(0,98)}%`,top:-40}}
            animate={{y:["0px","110vh"],opacity:[0,1,1,0]}}
            transition={{duration:rnd(5,15),delay:rnd(0,15),repeat:Infinity,ease:"linear"}}>
            {["❤️","💕","💗","✨","🌹","💌"][i%7]}
          </motion.div>
        ))}
      </div>
      <motion.div style={{position:"relative",zIndex:5,maxWidth:640,margin:"0 auto"}}
        initial={{opacity:0,y:40}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:1}}>
        <div style={{fontSize:64,marginBottom:20}}>❤️</div>
        <h2 style={{
          fontSize:"clamp(1.4rem,4.5vw,2.6rem)",fontWeight:900,lineHeight:1.35,
          color:"#EC4899",marginBottom:16}}>
          "No matter how many kilometers<br/>separate us,{" "}
          <span style={{color:"#A855F7"}}>you will always be my favorite place."</span>
        </h2>
        <p style={{color:"#F472B6",fontSize:18,fontWeight:700,marginBottom:6}}>
          Happy Birthday, {CONFIG.girlfriendName} 🎂
        </p>
        <p style={{color:"#F9A8D4",fontSize:13}}>
          With all my love, from {CONFIG.city1} to {CONFIG.city2} — {CONFIG.yourName} ❤️
        </p>
        <motion.div style={{marginTop:36,display:"flex",justifyContent:"center",gap:12,flexWrap:"wrap"}}
          initial={{opacity:0}} whileInView={{opacity:1}} transition={{delay:0.5}}>
          {["❤️","💕","🌸","💗","✨","🌹","💌","🎂"].map((e,i) => (
            <motion.span key={i} style={{fontSize:32}}
              animate={{scale:[1,1.2,1],rotate:[-5,5,-5]}}
              transition={{repeat:Infinity,duration:2,delay:i*0.15}}>{e}</motion.span>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}

// ─────────────────────────────────────────────
// APP ROOT
// ─────────────────────────────────────────────
export default function App() {
  const [musicOn, setMusicOn] = useState(false);
  const [confetti, setConfetti] = useState(false);
  const [fireworks, setFireworks] = useState(false);

   const audioRef = useRef(null);
   useEffect(() => {
    audioRef.current = new Audio("https://youtu.be/39ghSEArbf4?list=RD39ghSEArbf4");
    audioRef.current.loop = true;
    audioRef.current.volume = 0.35;
    return () => audioRef.current.pause();
  }, []);
    // ← ADD 3: this whole block, right after ADD 2
  useEffect(() => {
    if (!audioRef.current) return;
    musicOn
      ? audioRef.current.play().catch(() => {})
      : audioRef.current.pause();
  }, [musicOn]);

  const triggerCelebration = useCallback(() => {
    setConfetti(true); setFireworks(true);
    setTimeout(() => { setConfetti(false); setFireworks(false); }, 5500);
  }, []);

  return (
    <div style={{ fontFamily:"'Segoe UI',system-ui,sans-serif", WebkitFontSmoothing:"antialiased" }}>
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #FFF0F5; }
        ::-webkit-scrollbar-thumb { background: #F9A8D4; border-radius: 99px; }
      `}</style>

      <Confetti active={confetti} />
      <Fireworks active={fireworks} />
      <Nav />

      <HeroSection musicOn={musicOn} setMusicOn={setMusicOn} />
      <RelationshipCounter />
      <LoveNotes />
      <MiniGame onComplete={triggerCelebration} />
      <PhotoWall />
      <LoveLetter />
      <BirthdayCake onBlowAll={triggerCelebration} />
      <SurpriseGift />
      <FinalSection />

      <footer style={{
        background:"#FFF0F5", textAlign:"center", padding:"20px 16px",
        color:"#F9A8D4", fontSize:12, borderTop:"1px solid #FFD6E8"
      }}>
        Made with ❤️ by ANOUAR for SARA • Happy Birthday Abnti kanbghik 🎂
      </footer>
    </div>
  );
}
