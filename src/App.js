import { useState } from "react";

const travelers = [
  { id: 1, firstName: "Sarah", initial: "S", field: "Venture Capital", destination: "SFO → NYC", openToChat: true, color: "#FF6B6B", gate: "B14" },
  { id: 2, firstName: "Marcus", initial: "M", field: "Finance", destination: "LHR → DXB", openToChat: true, color: "#4ECDC4", gate: "C22" },
  { id: 3, firstName: "Priya", initial: "P", field: "Corporate Strategy", destination: "CDG → SIN", openToChat: false, color: "#FFB347", gate: "A5" },
  { id: 4, firstName: "James", initial: "J", field: "Tech / SaaS", destination: "JFK → LAX", openToChat: true, color: "#A8E6CF", gate: "B14" },
  { id: 5, firstName: "Layla", initial: "L", field: "Venture Capital", destination: "AMS → BOS", openToChat: true, color: "#C7A0FF", gate: "D3" },
  { id: 6, firstName: "Tom", initial: "T", field: "Real Estate", destination: "MIA → ORD", openToChat: false, color: "#87CEEB", gate: "C22" },
  { id: 7, firstName: "Yuki", initial: "Y", field: "Private Equity", destination: "NRT → LHR", openToChat: true, color: "#F4A7B9", gate: "A5" },
  { id: 8, firstName: "Ava", initial: "A", field: "Corporate Law", destination: "FRA → NYC", openToChat: true, color: "#FFE66D", gate: "B14" },
];

const fields = ["All", "Venture Capital", "Finance", "Corporate Strategy", "Tech / SaaS", "Real Estate", "Private Equity", "Corporate Law"];

const myProfile = { firstName: "You", initial: "Y", field: "Founder / Startup", destination: "DXB → NYC", color: "#FF8C42", gate: "B14" };

export default function GateMatch() {
  const [selectedField, setSelectedField] = useState("All");
  const [selectedTraveler, setSelectedTraveler] = useState(null);
  const [connected, setConnected] = useState([]);
  const [view, setView] = useState("lounge");
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMsg, setChatMsg] = useState("");
  const [messages, setMessages] = useState({});
  const [showDeploy, setShowDeploy] = useState(false);

  const filtered = travelers.filter(t => selectedField === "All" || t.field === selectedField);

  const sendRequest = (id) => { if (!connected.includes(id)) setConnected([...connected, id]); setChatOpen(false); };

  const sendMessage = (id) => {
    if (!chatMsg.trim()) return;
    setMessages(prev => ({ ...prev, [id]: [...(prev[id] || []), { from: "me", text: chatMsg }] }));
    setChatMsg("");
    setTimeout(() => {
      const replies = ["Hey! Would love to connect 👋", "Absolutely, let's chat before boarding!", "Great — I'm near gate B12.", "Nice! What brings you to this route?"];
      setMessages(prev => ({ ...prev, [id]: [...(prev[id] || []), { from: "them", text: replies[Math.floor(Math.random() * replies.length)] }] }));
    }, 1200);
  };

  const steps = [
    { icon: "⚡", title: "Export the Code", desc: "Download the app code from Claude as a React project file." },
    { icon: "📦", title: "Set Up the Project", desc: "Install Node.js, run `npx create-react-app gatematch`, then paste in the component." },
    { icon: "🌐", title: "Deploy to Vercel", desc: "Go to vercel.com → Import your project → Click Deploy. Free hosting, live in 60 seconds." },
    { icon: "🔗", title: "Share the Link", desc: "Vercel gives you a URL like gatematch.vercel.app — share it with anyone, works in any browser." },
    { icon: "🚀", title: "Go Live", desc: "People open it on their phone at the airport. No app store. No install. Just a link." },
  ];

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #FFF8F0 0%, #FFF0E6 50%, #FFF5F5 100%)", fontFamily: "'Georgia', serif" }}>

      {/* Header */}
      <div style={{ background: "linear-gradient(135deg, #FF8C42, #FF6B6B)", padding: "20px 24px 16px", boxShadow: "0 4px 20px rgba(255,107,107,0.25)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 24, fontWeight: "bold", color: "white", letterSpacing: "-0.5px" }}>
              ✈ GateMatch
            </div>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.85)", marginTop: 2 }}>
              Dubai International · Any Terminal · Any Gate
            </div>
          </div>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <button onClick={() => setShowDeploy(!showDeploy)}
              style={{ background: "rgba(255,255,255,0.2)", border: "1.5px solid rgba(255,255,255,0.4)", borderRadius: 20, padding: "6px 14px", fontSize: 12, color: "white", cursor: "pointer", fontWeight: "bold" }}>
              🚀 Deploy
            </button>
            <button onClick={() => { setView("connections"); setSelectedTraveler(null); }}
              style={{ background: connected.length ? "white" : "rgba(255,255,255,0.2)", border: "none", borderRadius: 20, padding: "6px 14px", fontSize: 13, color: connected.length ? "#FF6B6B" : "white", cursor: "pointer", fontWeight: "bold" }}>
              {connected.length > 0 ? `🤝 ${connected.length}` : "🤝"}
            </button>
            <button onClick={() => { setView("profile"); setSelectedTraveler(null); }}
              style={{ width: 36, height: 36, borderRadius: "50%", background: myProfile.color, border: "2px solid white", color: "white", fontWeight: "bold", fontSize: 14, cursor: "pointer" }}>
              {myProfile.initial}
            </button>
          </div>
        </div>
      </div>

      {/* Deploy Guide Drawer */}
      {showDeploy && (
        <div style={{ background: "#1A1A2E", color: "white", padding: "24px", borderBottom: "3px solid #FF6B6B" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <div style={{ fontSize: 18, fontWeight: "bold" }}>🚀 How to Deploy as a Web App</div>
            <button onClick={() => setShowDeploy(false)} style={{ background: "none", border: "none", color: "#aaa", fontSize: 20, cursor: "pointer" }}>✕</button>
          </div>
          {steps.map((s, i) => (
            <div key={i} style={{ display: "flex", gap: 16, marginBottom: 18, alignItems: "flex-start" }}>
              <div style={{ width: 40, height: 40, borderRadius: "50%", background: "linear-gradient(135deg, #FF8C42, #FF6B6B)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>{s.icon}</div>
              <div>
                <div style={{ fontWeight: "bold", fontSize: 15, marginBottom: 3 }}>Step {i + 1}: {s.title}</div>
                <div style={{ color: "#aaa", fontSize: 13, lineHeight: 1.5 }}>{s.desc}</div>
              </div>
            </div>
          ))}
          <div style={{ background: "rgba(255,107,107,0.15)", border: "1px solid rgba(255,107,107,0.3)", borderRadius: 12, padding: 14, marginTop: 8 }}>
            <div style={{ fontSize: 13, color: "#FF8C42", fontWeight: "bold", marginBottom: 4 }}>💡 Pro tip</div>
            <div style={{ fontSize: 13, color: "#ccc", lineHeight: 1.6 }}>
              To make it truly work at airports (real users, real GPS), you'll need a backend. Ask me to add <span style={{ color: "#FF6B6B" }}>Supabase</span> (free database) for real accounts, or <span style={{ color: "#FF6B6B" }}>Firebase</span> for live location. I can build that next.
            </div>
          </div>
        </div>
      )}

      {/* Profile View */}
      {view === "profile" && (
        <div style={{ padding: 24 }}>
          <button onClick={() => setView("lounge")} style={{ background: "none", border: "none", color: "#FF6B6B", fontSize: 14, cursor: "pointer", marginBottom: 20, padding: 0 }}>← Back</button>
          <div style={{ background: "white", borderRadius: 20, padding: 28, boxShadow: "0 4px 24px rgba(0,0,0,0.08)", textAlign: "center" }}>
            <div style={{ width: 80, height: 80, borderRadius: "50%", background: `linear-gradient(135deg, ${myProfile.color}, #FF6B6B)`, display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: "bold", fontSize: 28, margin: "0 auto 16px", boxShadow: `0 6px 20px ${myProfile.color}55` }}>{myProfile.initial}</div>
            <div style={{ fontSize: 24, fontWeight: "bold", color: "#2D2D2D" }}>{myProfile.firstName}</div>
            <div style={{ display: "inline-block", background: "#FFF0E6", color: "#FF6B6B", borderRadius: 20, padding: "4px 16px", fontSize: 13, fontWeight: "bold", margin: "10px 0" }}>{myProfile.field}</div>
            <div style={{ color: "#aaa", fontSize: 13 }}>✈ {myProfile.destination}</div>
            <div style={{ color: "#aaa", fontSize: 13, marginTop: 4 }}>📍 Gate {myProfile.gate}</div>
            <div style={{ marginTop: 20, background: "#F9F9F9", borderRadius: 14, padding: 16 }}>
              <div style={{ fontSize: 13, color: "#888", marginBottom: 8 }}>Your visibility</div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, color: "#4ECDC4", fontWeight: "bold" }}>
                <span style={{ width: 10, height: 10, background: "#4ECDC4", borderRadius: "50%", display: "inline-block" }} /> Open to Chat
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Connections View */}
      {view === "connections" && (
        <div style={{ padding: 24 }}>
          <button onClick={() => setView("lounge")} style={{ background: "none", border: "none", color: "#FF6B6B", fontSize: 14, cursor: "pointer", marginBottom: 20, padding: 0 }}>← Back</button>
          <div style={{ fontSize: 18, fontWeight: "bold", color: "#2D2D2D", marginBottom: 16 }}>Your Connections</div>
          {connected.length === 0 ? (
            <div style={{ textAlign: "center", color: "#aaa", marginTop: 60, fontSize: 15 }}>No connections yet.<br />Start exploring! 👋</div>
          ) : connected.map(id => {
            const t = travelers.find(x => x.id === id);
            return (
              <div key={id} onClick={() => { setSelectedTraveler(t); setView("detail"); }}
                style={{ background: "white", borderRadius: 16, padding: "16px 20px", marginBottom: 12, display: "flex", alignItems: "center", gap: 14, boxShadow: "0 2px 12px rgba(0,0,0,0.06)", cursor: "pointer" }}>
                <div style={{ width: 44, height: 44, borderRadius: "50%", background: `linear-gradient(135deg, ${t.color}, ${t.color}99)`, display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: "bold", fontSize: 18, flexShrink: 0 }}>{t.initial}</div>
                <div>
                  <div style={{ fontWeight: "bold", color: "#2D2D2D", fontSize: 16 }}>{t.firstName}</div>
                  <div style={{ color: "#888", fontSize: 13 }}>{t.field}</div>
                </div>
                <div style={{ marginLeft: "auto", color: "#FF6B6B", fontSize: 20 }}>💬</div>
              </div>
            );
          })}
        </div>
      )}

      {/* Detail View */}
      {view === "detail" && selectedTraveler && (
        <div style={{ padding: 24 }}>
          <button onClick={() => { setView("lounge"); setSelectedTraveler(null); setChatOpen(false); }} style={{ background: "none", border: "none", color: "#FF6B6B", fontSize: 14, cursor: "pointer", marginBottom: 20, padding: 0 }}>← Back</button>
          <div style={{ background: "white", borderRadius: 20, padding: 28, boxShadow: "0 4px 24px rgba(0,0,0,0.08)", textAlign: "center" }}>
            <div style={{ width: 80, height: 80, borderRadius: "50%", background: `linear-gradient(135deg, ${selectedTraveler.color}, ${selectedTraveler.color}99)`, display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: "bold", fontSize: 28, margin: "0 auto 16px", boxShadow: `0 6px 20px ${selectedTraveler.color}55` }}>{selectedTraveler.initial}</div>
            <div style={{ fontSize: 24, fontWeight: "bold", color: "#2D2D2D" }}>{selectedTraveler.firstName}</div>
            <div style={{ display: "inline-block", background: "#FFF0E6", color: "#FF6B6B", borderRadius: 20, padding: "4px 16px", fontSize: 13, fontWeight: "bold", margin: "10px 0" }}>{selectedTraveler.field}</div>
            <div style={{ color: "#aaa", fontSize: 13 }}>✈ {selectedTraveler.destination}</div>
            <div style={{ color: "#aaa", fontSize: 13, marginTop: 4 }}>📍 Gate {selectedTraveler.gate}</div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6, marginTop: 12, fontSize: 13, color: selectedTraveler.openToChat ? "#4ECDC4" : "#ccc" }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: selectedTraveler.openToChat ? "#4ECDC4" : "#ccc", display: "inline-block" }} />
              {selectedTraveler.openToChat ? "Open to Chat" : "Busy right now"}
            </div>
            {selectedTraveler.openToChat && (
              <div style={{ marginTop: 24 }}>
                {!connected.includes(selectedTraveler.id) ? (
                  <button onClick={() => sendRequest(selectedTraveler.id)} style={{ background: "linear-gradient(135deg, #FF8C42, #FF6B6B)", color: "white", border: "none", borderRadius: 24, padding: "12px 28px", fontSize: 15, fontWeight: "bold", cursor: "pointer", boxShadow: "0 4px 16px rgba(255,107,107,0.35)" }}>
                    👋 Send Connection
                  </button>
                ) : (
                  <button onClick={() => setChatOpen(!chatOpen)} style={{ background: "linear-gradient(135deg, #4ECDC4, #44B5AE)", color: "white", border: "none", borderRadius: 24, padding: "12px 28px", fontSize: 15, fontWeight: "bold", cursor: "pointer", boxShadow: "0 4px 16px rgba(78,205,196,0.35)" }}>
                    💬 Message
                  </button>
                )}
              </div>
            )}
            {connected.includes(selectedTraveler.id) && <div style={{ marginTop: 8, color: "#4ECDC4", fontSize: 13, fontWeight: "bold" }}>✓ Connected</div>}
          </div>

          {chatOpen && connected.includes(selectedTraveler.id) && (
            <div style={{ marginTop: 16, background: "white", borderRadius: 20, boxShadow: "0 4px 24px rgba(0,0,0,0.08)", overflow: "hidden" }}>
              <div style={{ padding: "14px 18px", borderBottom: "1px solid #F0F0F0", fontWeight: "bold", color: "#2D2D2D", fontSize: 14 }}>Chat with {selectedTraveler.firstName}</div>
              <div style={{ padding: 16, minHeight: 120, maxHeight: 200, overflowY: "auto" }}>
                {!(messages[selectedTraveler.id]?.length) && <div style={{ color: "#ccc", fontSize: 13, textAlign: "center", marginTop: 30 }}>Say hello! 👋</div>}
                {(messages[selectedTraveler.id] || []).map((m, i) => (
                  <div key={i} style={{ display: "flex", justifyContent: m.from === "me" ? "flex-end" : "flex-start", marginBottom: 8 }}>
                    <div style={{ background: m.from === "me" ? "linear-gradient(135deg, #FF8C42, #FF6B6B)" : "#F5F5F5", color: m.from === "me" ? "white" : "#333", borderRadius: m.from === "me" ? "18px 18px 4px 18px" : "18px 18px 18px 4px", padding: "8px 14px", fontSize: 14, maxWidth: "75%" }}>{m.text}</div>
                  </div>
                ))}
              </div>
              <div style={{ padding: "12px 16px", borderTop: "1px solid #F0F0F0", display: "flex", gap: 8 }}>
                <input value={chatMsg} onChange={e => setChatMsg(e.target.value)} onKeyDown={e => e.key === "Enter" && sendMessage(selectedTraveler.id)} placeholder="Type a message..." style={{ flex: 1, border: "1.5px solid #F0F0F0", borderRadius: 20, padding: "8px 14px", fontSize: 14, outline: "none", fontFamily: "Georgia, serif" }} />
                <button onClick={() => sendMessage(selectedTraveler.id)} style={{ background: "linear-gradient(135deg, #FF8C42, #FF6B6B)", border: "none", borderRadius: "50%", width: 38, height: 38, color: "white", fontSize: 16, cursor: "pointer" }}>➤</button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Main Lounge View */}
      {view === "lounge" && (
        <div style={{ padding: "20px 20px 100px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 18, color: "#888", fontSize: 13 }}>
            <span style={{ width: 8, height: 8, background: "#4ECDC4", borderRadius: "50%", display: "inline-block", animation: "pulse 2s infinite" }} />
            {travelers.filter(t => t.openToChat).length} travelers open to connect nearby
          </div>

          {/* Filter chips */}
          <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 12, marginBottom: 16 }}>
            {fields.map(f => (
              <button key={f} onClick={() => setSelectedField(f)} style={{ flexShrink: 0, padding: "7px 16px", borderRadius: 20, fontSize: 13, border: "1.5px solid", borderColor: selectedField === f ? "#FF6B6B" : "#E8E8E8", background: selectedField === f ? "#FFF0E6" : "white", color: selectedField === f ? "#FF6B6B" : "#888", fontWeight: selectedField === f ? "bold" : "normal", cursor: "pointer", whiteSpace: "nowrap" }}>{f}</button>
            ))}
          </div>

          {/* Cards */}
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {filtered.map(t => (
              <div key={t.id} onClick={() => { setSelectedTraveler(t); setView("detail"); }}
                style={{ background: "white", borderRadius: 18, padding: "16px 18px", display: "flex", alignItems: "center", gap: 14, boxShadow: "0 2px 16px rgba(0,0,0,0.06)", cursor: "pointer", borderLeft: `4px solid ${t.color}` }}
                onMouseEnter={e => e.currentTarget.style.transform = "translateY(-2px)"}
                onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}>
                <div style={{ width: 50, height: 50, borderRadius: "50%", background: `linear-gradient(135deg, ${t.color}, ${t.color}88)`, display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: "bold", fontSize: 20, flexShrink: 0, boxShadow: `0 3px 10px ${t.color}44` }}>{t.initial}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: "bold", color: "#2D2D2D", fontSize: 17 }}>{t.firstName}</div>
                  <div style={{ color: "#FF8C42", fontSize: 13, fontWeight: "600" }}>{t.field}</div>
                  <div style={{ color: "#bbb", fontSize: 12, marginTop: 2 }}>📍 Gate {t.gate} · ✈ {t.destination}</div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 }}>
                  <div style={{ width: 10, height: 10, borderRadius: "50%", background: t.openToChat ? "#4ECDC4" : "#E8E8E8", boxShadow: t.openToChat ? "0 0 0 3px rgba(78,205,196,0.2)" : "none" }} />
                  {connected.includes(t.id) && <div style={{ fontSize: 11, color: "#4ECDC4", fontWeight: "bold" }}>✓</div>}
                  <div style={{ color: "#DDD", fontSize: 18 }}>›</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <style>{`@keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.5;transform:scale(1.3)} }`}</style>
    </div>
  );
}