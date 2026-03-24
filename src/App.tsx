import React, { useState, useEffect } from 'react';
import { callGemini, callGeminiTTS } from './lib/gemini';
import { agents as initialAgents } from './data/agents';
import { Settings, BarChart2, Bot, Rocket, MessageSquare, TestTube, Plug, FileText, Copy, Check, Loader2, Volume2, Search, Brain, Mic, Plus, Edit2, Wand2, Network } from 'lucide-react';

// --- Toast Notification Component ---
const Toast = ({ message, isVisible }: { message: string, isVisible: boolean }) => {
  if (!isVisible) return null;
  return (
    <div className="fixed bottom-8 right-8 bg-bg2 border border-cyan/30 rounded-xl px-5 py-3 text-sm text-cyan z-50 animate-in slide-in-from-bottom-5">
      {message}
    </div>
  );
};

// --- Audio Helper ---
const playAudioBase64 = (base64: string) => {
  const audio = new Audio(`data:audio/wav;base64,${base64}`);
  audio.play();
};

// --- Live Network Components ---
const LiveActivityStream = () => {
  const [logs, setLogs] = useState([
    { id: 1, time: '10:42:01', agent: 'Master', msg: 'System initialized. 26 agents online.', color: 'text-cyan' },
    { id: 2, time: '10:42:05', agent: 'GigScout', msg: 'Scanning Upwork RSS feeds...', color: 'text-purple' },
    { id: 3, time: '10:42:12', agent: 'TrendScout', msg: 'Analyzing viral products...', color: 'text-amber' },
  ]);

  useEffect(() => {
    const events = [
      { agent: 'Master', msg: 'Delegating task to Coder...', color: 'text-cyan' },
      { agent: 'Coder', msg: 'Writing React component...', color: 'text-purple' },
      { agent: 'Playwright', msg: 'Submitting proposal...', color: 'text-amber' },
      { agent: 'AgentMail', msg: 'Reading client response...', color: 'text-red' },
      { agent: 'DevOps', msg: 'Optimizing memory usage...', color: 'text-cyan' },
      { agent: 'Master', msg: 'Quality check passed.', color: 'text-cyan' },
      { agent: 'Researcher', msg: 'Gathering API docs...', color: 'text-amber' },
      { agent: 'Security', msg: 'Scanning dependencies...', color: 'text-red' },
    ];

    const interval = setInterval(() => {
      const newEvent = events[Math.floor(Math.random() * events.length)];
      const now = new Date();
      const timeString = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`;
      
      setLogs(prev => {
        const newLogs = [...prev, { id: Date.now(), time: timeString, ...newEvent }];
        if (newLogs.length > 8) return newLogs.slice(newLogs.length - 8);
        return newLogs;
      });
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col gap-2 h-full justify-end font-mono text-[0.7rem]">
      {logs.map(log => (
        <div key={log.id} className="animate-in slide-in-from-bottom-2 fade-in duration-300">
          <span className="text-muted">[{log.time}]</span>{' '}
          <span className={`${log.color} font-bold`}>{log.agent}:</span>{' '}
          <span className="text-text">{log.msg}</span>
        </div>
      ))}
    </div>
  );
};

const LiveNetworkGraph = () => (
  <svg viewBox="0 0 800 300" className="w-full h-full min-h-[250px] drop-shadow-xl">
    <defs>
      <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#1A73E8" />
        <stop offset="50%" stopColor="#a855f7" />
        <stop offset="100%" stopColor="#ff4d6d" />
      </linearGradient>
      <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="4" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>
    </defs>

    {/* Paths */}
    <path id="path-researcher" d="M 400 150 L 150 70" stroke="rgba(0,245,212,0.2)" strokeWidth="2" strokeDasharray="4 4" fill="none" />
    <path id="path-coder" d="M 400 150 L 650 70" stroke="rgba(168,85,247,0.2)" strokeWidth="2" strokeDasharray="4 4" fill="none" />
    <path id="path-playwright" d="M 400 150 L 150 230" stroke="rgba(0,245,212,0.2)" strokeWidth="2" strokeDasharray="4 4" fill="none" />
    <path id="path-mail" d="M 400 150 L 650 230" stroke="rgba(168,85,247,0.2)" strokeWidth="2" strokeDasharray="4 4" fill="none" />
    <path id="path-devops" d="M 400 150 L 400 260" stroke="rgba(255,77,109,0.2)" strokeWidth="2" strokeDasharray="4 4" fill="none" />

    {/* Animated Packets */}
    <circle r="4" fill="#00f5d4" filter="url(#glow)">
      <animateMotion dur="2s" repeatCount="indefinite"><mpath href="#path-researcher" /></animateMotion>
    </circle>
    <circle r="4" fill="#a855f7" filter="url(#glow)">
      <animateMotion dur="2.5s" repeatCount="indefinite"><mpath href="#path-coder" /></animateMotion>
    </circle>
    <circle r="4" fill="#00f5d4" filter="url(#glow)">
      <animateMotion dur="1.8s" repeatCount="indefinite"><mpath href="#path-playwright" /></animateMotion>
    </circle>
    <circle r="4" fill="#a855f7" filter="url(#glow)">
      <animateMotion dur="2.2s" repeatCount="indefinite"><mpath href="#path-mail" /></animateMotion>
    </circle>
    <circle r="4" fill="#ff4d6d" filter="url(#glow)">
      <animateMotion dur="3s" repeatCount="indefinite"><mpath href="#path-devops" /></animateMotion>
    </circle>

    {/* Nodes */}
    {/* Master */}
    <circle cx="400" cy="150" r="28" fill="#141720" stroke="url(#grad1)" strokeWidth="3" filter="url(#glow)" />
    <text x="400" y="152" fill="#fff" fontSize="22" textAnchor="middle" dominantBaseline="middle">✦</text>
    <text x="400" y="195" fill="#e2e8f0" fontSize="12" textAnchor="middle" fontFamily="IBM Plex Mono" fontWeight="bold">Master (Gemini)</text>

    {/* Researcher */}
    <circle cx="150" cy="70" r="20" fill="#141720" stroke="#00f5d4" strokeWidth="2" />
    <text x="150" y="72" fill="#00f5d4" fontSize="16" textAnchor="middle" dominantBaseline="middle">🔍</text>
    <text x="150" y="105" fill="#64748b" fontSize="11" textAnchor="middle" fontFamily="IBM Plex Mono">Researcher</text>

    {/* Coder */}
    <circle cx="650" cy="70" r="20" fill="#141720" stroke="#a855f7" strokeWidth="2" />
    <text x="650" y="72" fill="#a855f7" fontSize="16" textAnchor="middle" dominantBaseline="middle">💻</text>
    <text x="650" y="105" fill="#64748b" fontSize="11" textAnchor="middle" fontFamily="IBM Plex Mono">Coder</text>

    {/* Playwright */}
    <circle cx="150" cy="230" r="20" fill="#141720" stroke="#00f5d4" strokeWidth="2" />
    <text x="150" y="232" fill="#00f5d4" fontSize="16" textAnchor="middle" dominantBaseline="middle">🌐</text>
    <text x="150" y="265" fill="#64748b" fontSize="11" textAnchor="middle" fontFamily="IBM Plex Mono">Playwright</text>

    {/* AgentMail */}
    <circle cx="650" cy="230" r="20" fill="#141720" stroke="#a855f7" strokeWidth="2" />
    <text x="650" y="232" fill="#a855f7" fontSize="16" textAnchor="middle" dominantBaseline="middle">📧</text>
    <text x="650" y="265" fill="#64748b" fontSize="11" textAnchor="middle" fontFamily="IBM Plex Mono">AgentMail</text>

    {/* DevOps */}
    <circle cx="400" cy="260" r="20" fill="#141720" stroke="#ff4d6d" strokeWidth="2" />
    <text x="400" y="262" fill="#ff4d6d" fontSize="16" textAnchor="middle" dominantBaseline="middle">🔧</text>
    <text x="400" y="295" fill="#64748b" fontSize="11" textAnchor="middle" fontFamily="IBM Plex Mono">DevOps</text>
  </svg>
);

// --- Dashboard Tab ---
const DashboardTab = () => (
  <div className="animate-in fade-in duration-300">
    <div className="mb-8">
      <h2 className="font-head text-3xl font-extrabold tracking-tight mb-2">Ihrer P2C-Plattform</h2>
      <p className="text-sm text-muted max-w-3xl leading-relaxed">
        Dies ist Ihr zentraler Hub für Product-to-Consumer (P2C) Strategien. Nutzen Sie dieses Dashboard, um die Performance Ihrer Produktinhalte über alle Kanäle hinweg zu überwachen und durch unser neues, autonomes KI-Agenten-Team vollständig zu automatisieren. Interagieren Sie mit dem JARVIS Master-Agenten. Starten Sie einen Multi-Agenten-Workflow (A2A) und beobachten Sie die Systemausführung im Echtzeit-Terminal, inklusive Human-in-the-Loop Freigaben.
      </p>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      <div className="bg-bg2 border border-border rounded-xl p-5 relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-[2px] gemini-grad-bg"></div>
        <div className="text-[0.68rem] text-muted uppercase tracking-widest mb-2">API Core Engine</div>
        <div className="font-head text-3xl font-extrabold gemini-grad-text">Auto-Router</div>
        <div className="text-[0.7rem] text-muted mt-1">Smart Model Selection</div>
      </div>
      <div className="bg-bg2 border border-border rounded-xl p-5 relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-amber to-transparent"></div>
        <div className="text-[0.68rem] text-muted uppercase tracking-widest mb-2">API Kosten/Tag</div>
        <div className="font-head text-3xl font-extrabold text-amber">$0.00</div>
        <div className="text-[0.7rem] text-muted mt-1">Gemini Free Tier aktiv</div>
      </div>
      <div className="bg-bg2 border border-border rounded-xl p-5 relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-red to-transparent"></div>
        <div className="text-[0.68rem] text-muted uppercase tracking-widest mb-2">Sicherheit</div>
        <div className="font-head text-3xl font-extrabold text-red">🛡️ ON</div>
        <div className="text-[0.7rem] text-muted mt-1">Docker Sandbox + Tailscale</div>
      </div>
      <div className="bg-bg2 border border-border rounded-xl p-5 relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-purple to-transparent"></div>
        <div className="text-[0.68rem] text-muted uppercase tracking-widest mb-2">Skills installiert</div>
        <div className="font-head text-3xl font-extrabold text-purple">18</div>
        <div className="text-[0.7rem] text-muted mt-1">ClawHub verifiziert</div>
      </div>
    </div>

    {/* NEW: Live Network & Activity Stream */}
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
      <div className="lg:col-span-2 bg-bg2 border border-border rounded-xl p-6 relative flex flex-col">
        <h3 className="font-head text-[0.95rem] font-bold mb-4 flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan animate-pulse-glow"></div>
          Live Agent Network
        </h3>
        <div className="flex-1 relative w-full flex items-center justify-center min-h-[250px]">
          <LiveNetworkGraph />
        </div>
      </div>
      <div className="bg-bg2 border border-border rounded-xl p-6 flex flex-col min-h-[250px]">
        <h3 className="font-head text-[0.95rem] font-bold mb-4 flex items-center gap-2">
          Activity Stream
        </h3>
        <div className="flex-1 overflow-hidden flex flex-col justify-end">
          <LiveActivityStream />
        </div>
      </div>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      <div className="bg-bg2 border border-border rounded-xl p-6">
        <h3 className="font-head text-[0.95rem] font-bold mb-4 flex items-center gap-2">🏗️ Agenten-Architektur</h3>
        <div className="flex items-center gap-2 flex-wrap mt-2">
          <div className="bg-gemini-blue/5 border border-gemini-blue/30 rounded-lg py-2 px-4 text-[0.72rem] flex flex-col items-center gap-1 min-w-[90px] text-center gemini-grad-border">
            <span className="text-xl gemini-grad-text">✦</span>
            Master-Agent<br/><span className="text-muted text-[0.6rem]">Gemini 3.0</span>
          </div>
          <span className="text-muted text-base">⟶</span>
          <div className="flex flex-col gap-2">
            <div className="bg-bg3 border border-border rounded-lg py-2 px-4 text-[0.72rem] flex flex-col items-center gap-1 min-w-[70px] text-center">
              <span className="text-xl">🔍</span>Researcher
            </div>
            <div className="bg-bg3 border border-border rounded-lg py-2 px-4 text-[0.72rem] flex flex-col items-center gap-1 min-w-[70px] text-center">
              <span className="text-xl">💻</span>Coder
            </div>
          </div>
          <span className="text-muted text-base">⟶</span>
          <div className="flex flex-col gap-2">
            <div className="bg-bg3 border border-border rounded-lg py-2 px-4 text-[0.72rem] flex flex-col items-center gap-1 min-w-[70px] text-center">
              <span className="text-xl">🌐</span>Playwright
            </div>
            <div className="bg-bg3 border border-border rounded-lg py-2 px-4 text-[0.72rem] flex flex-col items-center gap-1 min-w-[70px] text-center">
              <span className="text-xl">📧</span>AgentMail
            </div>
          </div>
        </div>
        <div className="mt-6">
          <div className="text-[0.65rem] text-muted uppercase tracking-widest mb-2">Modell-Routing (Auto-Select)</div>
          <div className="flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1 bg-bg3 border border-purple/40 rounded-full px-3 py-1 text-[0.68rem] text-purple">✦ Gemini 3.0 (Orchestrierung)</span>
            <span className="inline-flex items-center gap-1 bg-bg3 border border-amber/40 rounded-full px-3 py-1 text-[0.68rem] text-amber">🧠 Claude 4.6 (Complex Coding)</span>
            <span className="inline-flex items-center gap-1 bg-bg3 border border-cyan/30 rounded-full px-3 py-1 text-[0.68rem] text-cyan">⚡ DeepSeek V3 (Logic/Math)</span>
            <span className="inline-flex items-center gap-1 bg-bg3 border border-blue-500/30 rounded-full px-3 py-1 text-[0.68rem] text-blue-400">🌐 Perplexity Pro (Research)</span>
            <span className="inline-flex items-center gap-1 bg-bg3 border border-gray-400/30 rounded-full px-3 py-1 text-[0.68rem] text-gray-300">🐦 Grok 3 (Real-time/Social)</span>
          </div>
        </div>
      </div>

      <div className="bg-bg2 border border-border rounded-xl p-6">
        <h3 className="font-head text-[0.95rem] font-bold mb-4 flex items-center gap-2">🔄 Freeclawing-Workflow</h3>
        <div className="flex flex-wrap gap-4 mt-4">
          <div className="flex-1 min-w-[200px] bg-bg2 border border-border rounded-lg p-4 relative">
            <div className="text-[0.6rem] text-cyan uppercase tracking-widest mb-1">Schritt 1</div>
            <div className="font-head text-[0.85rem] font-bold mb-1">Akquise</div>
            <div className="text-[0.68rem] text-muted leading-relaxed">Agent scannt Upwork, liest Job-Anforderungen und sendet Bewerbung via Playwright</div>
          </div>
          <div className="flex-1 min-w-[200px] bg-bg2 border border-border rounded-lg p-4 relative">
            <div className="text-[0.6rem] text-cyan uppercase tracking-widest mb-1">Schritt 2</div>
            <div className="font-head text-[0.85rem] font-bold mb-1">Ausführung</div>
            <div className="text-[0.68rem] text-muted leading-relaxed">Sub-Agent übernimmt die Aufgabe mit spezialisierten Skills (Figma, GitHub)</div>
          </div>
          <div className="flex-1 min-w-[200px] bg-bg2 border border-border rounded-lg p-4 relative">
            <div className="text-[0.6rem] text-cyan uppercase tracking-widest mb-1">Schritt 3</div>
            <div className="font-head text-[0.85rem] font-bold mb-1">Qualitätskontrolle</div>
            <div className="text-[0.68rem] text-muted leading-relaxed">Gemini Master prüft Ergebnis, erstellt Checkliste, liefert an Kunden</div>
          </div>
          <div className="flex-1 min-w-[200px] bg-bg2 border border-border rounded-lg p-4 relative">
            <div className="text-[0.6rem] text-cyan uppercase tracking-widest mb-1">Schritt 4</div>
            <div className="font-head text-[0.85rem] font-bold mb-1">Selbstoptimierung</div>
            <div className="text-[0.68rem] text-muted leading-relaxed">Evolution Engine lernt aus Feedback und verbessert zukünftige Bewerbungen</div>
          </div>
        </div>
      </div>
    </div>

    <div className="bg-cyan-dim border-l-4 border-cyan rounded-r-lg p-4 text-sm leading-relaxed">
      💡 <strong>Kostenoptimierung & Gemini Upgrade aktiv:</strong> Der Master-Agent nutzt jetzt <strong>Google Gemini 3.0 Flash</strong> für die Hochleistungs-Logik. Alle repetitiven Ausführungsaufgaben werden automatisch an lokale Ollama-Modelle geroutet — <strong>$0,00 API-Kosten</strong> für Worker-Tasks bei brillianter Intelligenz.
    </div>
  </div>
);

// --- Agents Tab ---
const AgentsTab = ({ agentsList, setAgentsList, showToast }: { agentsList: any[], setAgentsList: any, showToast: (msg: string) => void }) => {
  const [flippedCards, setFlippedCards] = useState<Record<number, boolean>>({});
  const [selectedAgents, setSelectedAgents] = useState<number[]>([]);
  const [editingAgent, setEditingAgent] = useState<number | null>(null);
  const [editForm, setEditForm] = useState<any>({});
  
  const [workflowGoal, setWorkflowGoal] = useState('');
  const [workflowOutput, setWorkflowOutput] = useState('');
  const [isWorkflowLoading, setIsWorkflowLoading] = useState(false);

  const toggleFlip = (index: number) => {
    setFlippedCards(prev => ({ ...prev, [index]: !prev[index] }));
  };

  const toggleSelect = (index: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedAgents(prev => 
      prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
    );
  };

  const handleEditClick = (index: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingAgent(index);
    setEditForm({ ...agentsList[index] });
  };

  const handleSaveEdit = () => {
    if (editingAgent === null) return;
    const newList = [...agentsList];
    newList[editingAgent] = editForm;
    setAgentsList(newList);
    setEditingAgent(null);
    showToast('Agent erfolgreich aktualisiert!');
  };

  const handleOptimizeAgent = async () => {
    if (editingAgent === null) return;
    showToast('Optimiere Agenten...');
    try {
      const prompt = `Optimiere die Beschreibung und Skills dieses KI-Agenten, um ihn professioneller und leistungsfähiger zu machen. Antworte nur mit einem JSON-Objekt mit den Feldern "name", "skill", "desc", "notes" und "tasks" (Array von Strings).\n\nAktueller Agent:\n${JSON.stringify(editForm)}`;
      const sysInstruction = "Du bist ein KI-Agenten-Optimierer. Gib nur valides JSON zurück.";
      const res = await callGemini(prompt, sysInstruction, { jsonMode: true });
      const optimized = JSON.parse(res);
      setEditForm({ ...editForm, ...optimized });
      showToast('Agent optimiert! Bitte überprüfen und speichern.');
    } catch (e: any) {
      showToast(`Fehler bei der Optimierung: ${e.message}`);
    }
  };

  const handleCreateWorkflow = async () => {
    if (selectedAgents.length === 0) {
      showToast('Bitte wähle mindestens einen Agenten für den Workflow aus!');
      return;
    }
    if (!workflowGoal) {
      showToast('Bitte gib ein Ziel für den Workflow ein!');
      return;
    }

    setIsWorkflowLoading(true);
    setWorkflowOutput('');
    try {
      const selectedList = selectedAgents.map(i => agentsList[i]);
      const selectedStr = selectedList.map(a => `- ${a.name} (${a.skill}): ${a.desc}`).join('\n');
      
      const prompt = `Erstelle einen optimierten Workflow für folgendes Ziel: "${workflowGoal}"\n\nAusgewählte Agenten:\n${selectedStr}\n\nAufgabe:\n1. Überprüfe, ob die ausgewählten Agenten für das Ziel ausreichen.\n2. Falls ein wichtiger Agententyp fehlt, erfinde ihn, füge ihn dem Workflow hinzu und berichte mir explizit darüber im Abschnitt "HINZUGEFÜGTE AGENTEN".\n3. Erstelle einen detaillierten, schrittweisen Workflow, der zeigt, wie diese Agenten zusammenarbeiten.\n4. Optimiere und korrigiere den Ablauf für maximale Effizienz.\n\nAntworte auf Deutsch mit klarer Markdown-Formatierung.`;
      
      const sysInstruction = "Du bist ein Workflow-Architekt für Multi-Agenten-Systeme.";
      const res = await callGemini(prompt, sysInstruction, { useThinking: true });
      setWorkflowOutput(res);
      
      // Optionally parse added agents and add them to the list, but for now we just report them in the text.
    } catch (e: any) {
      setWorkflowOutput(`⚠️ API Fehler: ${e.message}`);
    } finally {
      setIsWorkflowLoading(false);
    }
  };

  return (
    <div className="animate-in fade-in duration-300">
      <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="font-head text-3xl font-extrabold tracking-tight mb-1">Deine KI-Agenten</h2>
          <p className="text-sm text-muted">Wähle Agenten aus, um einen Workflow zu erstellen, oder bearbeite sie.</p>
        </div>
        <div className="text-sm text-cyan bg-cyan/10 px-3 py-1.5 rounded border border-cyan/20">
          {selectedAgents.length} Agenten ausgewählt
        </div>
      </div>

      {/* Workflow Builder Section */}
      <div className="mb-8 bg-bg2 border border-border rounded-xl p-5">
        <h3 className="font-head text-lg font-bold text-cyan mb-3 flex items-center gap-2"><Network className="w-5 h-5"/> Workflow Builder</h3>
        <div className="flex gap-3 mb-4">
          <input 
            type="text" 
            placeholder="Ziel des Workflows (z.B. 'Erstellung einer kompletten Marketing-Kampagne')" 
            className="flex-1 bg-bg border border-border rounded px-3 py-2 text-sm focus:outline-none focus:border-cyan transition-colors"
            value={workflowGoal}
            onChange={e => setWorkflowGoal(e.target.value)}
          />
          <button 
            onClick={handleCreateWorkflow}
            disabled={isWorkflowLoading}
            className="bg-cyan text-bg font-bold px-4 py-2 rounded text-sm hover:bg-cyan/90 transition-colors disabled:opacity-50 flex items-center gap-2"
          >
            {isWorkflowLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Wand2 className="w-4 h-4" />}
            Workflow erstellen
          </button>
        </div>
        
        {workflowOutput && (
          <div className="bg-bg3 border border-border rounded-lg p-4 text-[0.8rem] leading-relaxed max-h-[400px] overflow-y-auto whitespace-pre-wrap">
            {workflowOutput}
          </div>
        )}
      </div>

      {/* Edit Modal */}
      {editingAgent !== null && (
        <div className="fixed inset-0 bg-bg/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-bg2 border border-border rounded-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <h3 className="font-head text-xl font-bold text-cyan mb-4">Agent Bearbeiten</h3>
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="w-20">
                  <label className="block text-xs text-muted mb-1">Icon</label>
                  <input type="text" value={editForm.icon} onChange={e => setEditForm({...editForm, icon: e.target.value})} className="w-full bg-bg border border-border rounded px-3 py-2 text-xl text-center" />
                </div>
                <div className="flex-1">
                  <label className="block text-xs text-muted mb-1">Name</label>
                  <input type="text" value={editForm.name} onChange={e => setEditForm({...editForm, name: e.target.value})} className="w-full bg-bg border border-border rounded px-3 py-2 text-sm" />
                </div>
              </div>
              <div>
                <label className="block text-xs text-muted mb-1">Skill / Nische</label>
                <input type="text" value={editForm.skill} onChange={e => setEditForm({...editForm, skill: e.target.value})} className="w-full bg-bg border border-border rounded px-3 py-2 text-sm" />
              </div>
              <div>
                <label className="block text-xs text-muted mb-1">Beschreibung</label>
                <textarea value={editForm.desc} onChange={e => setEditForm({...editForm, desc: e.target.value})} className="w-full bg-bg border border-border rounded px-3 py-2 text-sm h-24" />
              </div>
              <div>
                <label className="block text-xs text-muted mb-1">Notizen</label>
                <input type="text" value={editForm.notes} onChange={e => setEditForm({...editForm, notes: e.target.value})} className="w-full bg-bg border border-border rounded px-3 py-2 text-sm" />
              </div>
              <div>
                <label className="block text-xs text-muted mb-1">Tasks (Komma-getrennt)</label>
                <input type="text" value={editForm.tasks?.join(', ')} onChange={e => setEditForm({...editForm, tasks: e.target.value.split(',').map((t: string) => t.trim())})} className="w-full bg-bg border border-border rounded px-3 py-2 text-sm" />
              </div>
            </div>
            <div className="flex justify-between mt-6">
              <button onClick={handleOptimizeAgent} className="text-purple border border-purple/30 hover:bg-purple/10 px-4 py-2 rounded text-sm transition-colors flex items-center gap-2">
                <Wand2 className="w-4 h-4"/> KI-Optimierung
              </button>
              <div className="flex gap-3">
                <button onClick={() => setEditingAgent(null)} className="text-muted hover:text-text px-4 py-2 rounded text-sm transition-colors">Abbrechen</button>
                <button onClick={handleSaveEdit} className="bg-cyan text-bg font-bold px-4 py-2 rounded text-sm hover:bg-cyan/90 transition-colors">Speichern</button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {agentsList.map((agent, i) => (
          <div 
            key={i} 
            className="h-[220px] perspective-1000 cursor-pointer group"
            onClick={() => toggleFlip(i)}
          >
            <div className={`relative w-full h-full transform-style-3d transition-transform duration-700 ease-in-out ${flippedCards[i] ? 'rotate-y-180' : ''}`}>
              {/* Front */}
              <div className={`absolute inset-0 backface-hidden rounded-xl border overflow-hidden transition-colors ${selectedAgents.includes(i) ? 'border-cyan bg-cyan/5' : 'border-border bg-bg2 group-hover:border-cyan/30'}`}>
                <div className="p-5 h-full flex flex-col relative">
                  <div className="absolute top-2 right-2 z-10">
                    <input 
                      type="checkbox" 
                      checked={selectedAgents.includes(i)}
                      onChange={(e) => { e.stopPropagation(); toggleSelect(i, e as any); }}
                      onClick={(e) => e.stopPropagation()}
                      className="w-4 h-4 accent-cyan cursor-pointer"
                    />
                  </div>
                  <div className="absolute top-0 right-0 w-[60%] h-[60%] bg-[radial-gradient(circle_at_100%_0%,rgba(0,245,212,0.06),transparent_60%)] pointer-events-none"></div>
                  <div className="text-[0.65rem] text-muted tracking-widest mb-2">AGENT {agent.num} / {agentsList.length}</div>
                  <div className="text-3xl mb-3">{agent.icon}</div>
                  <div className="font-head text-base font-bold leading-tight mb-2 flex-1 pr-4">{agent.name}</div>
                  <div>
                    <span className="inline-flex items-center bg-cyan-dim border border-cyan/20 text-cyan text-[0.62rem] px-2 py-1 rounded tracking-wide">
                      ⚙️ {agent.skill}
                    </span>
                  </div>
                  <div className="absolute bottom-3 right-3 flex items-center gap-3">
                    <button 
                      onClick={(e) => handleEditClick(i, e)}
                      className="text-[0.62rem] text-muted hover:text-cyan transition-colors flex items-center gap-1"
                    >
                      <Edit2 className="w-3 h-3"/> Edit
                    </button>
                    <span className="text-[0.62rem] text-muted group-hover:text-cyan transition-colors">
                      Details ↻
                    </span>
                  </div>
                </div>
              </div>
              {/* Back */}
              <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-xl border border-cyan bg-bg3 overflow-hidden">
                <div className="p-4 h-full flex flex-col">
                  <div className="flex items-start justify-between mb-3">
                    <div className="font-head text-[0.85rem] font-bold text-cyan leading-tight">{agent.icon} {agent.name}</div>
                    <button 
                      className="text-[0.7rem] text-muted bg-bg border border-border rounded px-2 py-1 hover:text-cyan hover:border-cyan"
                      onClick={(e) => { e.stopPropagation(); toggleFlip(i); }}
                    >
                      ✕ zurück
                    </button>
                  </div>
                  <div className="text-[0.72rem] leading-relaxed flex-1 overflow-y-auto pr-1">
                    {agent.desc}
                    <div className="mt-2 text-muted italic text-[0.68rem]">{agent.notes}</div>
                  </div>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {agent.tasks.map((task: string, idx: number) => (
                      <span key={idx} className="text-[0.58rem] bg-purple/15 border border-purple/30 text-purple px-2 py-0.5 rounded">
                        {task}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- Copilot Tab ---
const CopilotTab = ({ agentsList, showToast }: { agentsList: any[], showToast: (msg: string) => void }) => {
  const [jobDesc, setJobDesc] = useState('');
  const [jobType, setJobType] = useState('webdev');
  const [model, setModel] = useState('auto');
  const [useSearch, setUseSearch] = useState(false);
  const [useThinking, setUseThinking] = useState(false);
  const [teamOutput, setTeamOutput] = useState('');
  const [isTeamLoading, setIsTeamLoading] = useState(false);
  const [routingStatus, setRoutingStatus] = useState('');

  const [profileInfo, setProfileInfo] = useState('');
  const [budgetPos, setBudgetPos] = useState('competitive');
  const [coverOutput, setCoverOutput] = useState('');
  const [isCoverLoading, setIsCoverLoading] = useState(false);

  const handleAnalyze = async () => {
    if (!jobDesc) { showToast('Bitte eine Job-Beschreibung eingeben!'); return; }
    setIsTeamLoading(true);
    setTeamOutput('');
    setRoutingStatus('');
    try {
      if (model === 'auto') {
        setRoutingStatus('Smart Router analysiert Task...');
        await new Promise(r => setTimeout(r, 800));
        let selectedModel = 'Gemini 3.0 Flash';
        if (useThinking) selectedModel = 'Gemini 3.1 Pro (Thinking)';
        else if (jobType === 'webdev' || jobType === 'blockchain') selectedModel = 'Claude 4.6';
        else if (jobType === 'research') selectedModel = 'Perplexity Pro';
        else if (jobType === 'automation') selectedModel = 'DeepSeek V3';
        else if (jobType === 'content') selectedModel = 'Grok 3';
        setRoutingStatus(`Routed to: ${selectedModel}`);
        await new Promise(r => setTimeout(r, 1000));
      }

      const agentListStr = agentsList.map(a => `${a.num}. ${a.name} (Skill: ${a.skill})`).join('\n');
      const sysInstruction = `Du bist der JARVIS Master-Agent für ein autonomes P2C- und Freelancing-System. Du analysierst Jobs präzise und strategisch. Formatiere deine Antwort übersichtlich mit Absätzen und Listen.`;
      const prompt = `Analysiere diese Upwork-Job-Beschreibung und wähle aus den verfügbaren KI-Agenten das optimale Team aus.\n\nJOB-BESCHREIBUNG:\n${jobDesc}\n\nJOB-TYP: ${jobType}\n\nVERFÜGBARE AGENTEN:\n${agentListStr}\n\nErstelle eine strukturierte Analyse auf Deutsch mit:\n1. **AGENTEN-TEAM** (maximal 4-5 Agenten): Welche Agenten werden benötigt und warum?\n2. **PROJEKTPLAN**: Wie gehen die Agenten vor? (Schritt für Schritt)\n3. **MODELL-ROUTING**: Welcher Agent nutzt welches Modell (Gemini 3 Flash / DeepSeek / Ollama)?\n4. **GESCHÄTZTE KOSTEN**: API-Kosten für dieses Projekt\n5. **RISIKEN & HINWEISE**: Was muss beachtet werden?\n\nSei präzise, praktisch und direkt nutzbar für die OpenClaw-Konfiguration.`;
      
      const res = await callGemini(prompt, sysInstruction, { useSearch, useThinking });
      setTeamOutput(res);
    } catch (e: any) {
      setTeamOutput(`⚠️ API Fehler: ${e.message}`);
    } finally {
      setIsTeamLoading(false);
    }
  };

  const handleGenerateCover = async () => {
    if (!jobDesc) { showToast('Bitte zuerst eine Job-Beschreibung eingeben!'); return; }
    setIsCoverLoading(true);
    setCoverOutput('');
    try {
      const budgetMap: Record<string, string> = { 
        competitive: 'competitive mid-range pricing', 
        premium: 'premium pricing (emphasize quality)', 
        entry: 'entry-level pricing to win the contract' 
      };
      const sysInstruction = `You are a top 1% expert Upwork freelancer with a 100% Job Success Score. You write extremely compelling, concise, and conversion-optimized cover letters. Never use generic openings like "Hi, I am..." or "I hope this finds you well".`;
      const prompt = `Write a compelling, personalized cover letter for this job.\n\nJOB DESCRIPTION:\n${jobDesc}\n\n${profileInfo ? `FREELANCER PROFILE:\n${profileInfo}` : ''}\n\nPRICING STRATEGY: ${budgetMap[budgetPos]}\n\nRequirements:\n- Open with a strong hook specific to THEIR problem (not a generic intro)\n- Demonstrate you understood their exact requirements\n- Show relevant experience/expertise (be specific based on profile if provided)\n- Address potential concerns proactively\n- Include a clear, confident call-to-action\n- Length: 150-250 words maximum (Upwork attention span is short)\n- Tone: human, confident, and results-focused\n- Language: English\n\nOutput ONLY the cover letter text, ready to copy-paste. No extra commentary.`;
      
      const res = await callGemini(prompt, sysInstruction, { useSearch, useThinking });
      setCoverOutput(res);
    } catch (e: any) {
      setCoverOutput(`⚠️ API Fehler: ${e.message}`);
    } finally {
      setIsCoverLoading(false);
    }
  };

  const copyText = (text: string) => {
    navigator.clipboard.writeText(text);
    showToast('Kopiert! ✓');
  };

  const speakText = async (text: string) => {
    try {
      showToast('Generiere Audio...');
      const audioBase64 = await callGeminiTTS(text);
      if (audioBase64) {
        playAudioBase64(audioBase64);
      }
    } catch (e: any) {
      showToast(`Audio Fehler: ${e.message}`);
    }
  };

  return (
    <div className="animate-in fade-in duration-300">
      <div className="mb-8">
        <h2 className="font-head text-3xl font-extrabold tracking-tight mb-1 flex items-center gap-3">
          Upwork Copilot <span className="gemini-grad-text text-base tracking-normal">✦ Powered by Gemini</span>
        </h2>
        <p className="text-sm text-muted">KI-gestützte Agenten-Auswahl & automatische Bewerbungsgenerierung</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Panel 1 */}
        <div className="bg-bg2 border border-border rounded-2xl p-6">
          <h3 className="font-head text-lg font-bold mb-1 flex items-center gap-2">📋 Job-Analyse</h3>
          <p className="text-xs text-muted mb-5">Kopiere eine Upwork-Jobbeschreibung rein. Die Gemini KI wählt das optimale Agenten-Team aus und erstellt einen Projektplan.</p>
          
          <label className="block text-[0.7rem] text-muted uppercase tracking-widest mb-1.5">Job-Beschreibung (Upwork)</label>
          <textarea 
            className="w-full bg-bg3 border border-border rounded-lg text-sm p-3 outline-none focus:border-cyan/40 focus:ring-2 focus:ring-cyan/10 transition-all min-h-[120px] mb-4"
            placeholder="Füge hier die komplette Upwork-Jobbeschreibung ein..."
            value={jobDesc}
            onChange={e => setJobDesc(e.target.value)}
          />

          <div className="flex gap-4 mb-4">
            <div className="flex-1">
              <label className="block text-[0.7rem] text-muted uppercase tracking-widest mb-1.5">Projekt-Typ</label>
              <select 
                className="w-full bg-bg3 border border-border rounded-lg text-sm p-3 outline-none focus:border-cyan/40 focus:ring-2 focus:ring-cyan/10 transition-all"
                value={jobType}
                onChange={e => setJobType(e.target.value)}
              >
                <option value="webdev">Web-Entwicklung / Frontend</option>
                <option value="research">Recherche & Datenanalyse</option>
                <option value="content">Content & Marketing</option>
                <option value="design">UI/UX Design</option>
                <option value="automation">Automatisierung / Scripting</option>
                <option value="blockchain">Blockchain / Web3</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 mb-6 p-4 bg-bg3 border border-border rounded-lg">
            <label className="flex items-center gap-2 cursor-pointer group">
              <input type="checkbox" checked={useSearch} onChange={e => setUseSearch(e.target.checked)} className="accent-cyan w-4 h-4" />
              <span className="text-sm text-muted group-hover:text-cyan transition-colors flex items-center gap-1.5"><Search className="w-3.5 h-3.5"/> Google Search (Echtzeit-Daten)</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer group">
              <input type="checkbox" checked={useThinking} onChange={e => setUseThinking(e.target.checked)} className="accent-purple w-4 h-4" />
              <span className="text-sm text-muted group-hover:text-purple transition-colors flex items-center gap-1.5"><Brain className="w-3.5 h-3.5"/> Deep Thinking (Pro Model)</span>
            </label>
          </div>

          <label className="block text-[0.7rem] text-muted uppercase tracking-widest mb-1.5">KI-Modell</label>
          <select 
            className="w-full bg-bg3 border border-border rounded-lg text-sm p-3 outline-none focus:border-cyan/40 focus:ring-2 focus:ring-cyan/10 transition-all mb-6"
            value={model}
            onChange={e => setModel(e.target.value)}
          >
            <option value="auto">✨ Auto-Select (Smart Routing)</option>
            <option value="claude">Claude 4.6 (Premium Coding)</option>
            <option value="deepseek">DeepSeek V3 (Logic/Math)</option>
            <option value="perplexity">Perplexity Pro (Research)</option>
            <option value="grok">Grok 3 (Real-time/Social)</option>
            <option value="gemini">Gemini 3.0 Flash (Orchestration)</option>
          </select>

          <button 
            onClick={handleAnalyze}
            disabled={isTeamLoading}
            className="w-full relative overflow-hidden bg-bg3 border border-purple/40 text-text uppercase text-sm font-medium py-3 rounded-lg hover:border-purple/80 hover:shadow-[0_0_15px_rgba(168,85,247,0.15)] transition-all disabled:opacity-50"
          >
            <div className="absolute top-0 left-0 right-0 h-[2px] gemini-grad-bg"></div>
            {isTeamLoading ? <span className="flex items-center justify-center gap-2"><Loader2 className="w-4 h-4 animate-spin"/> {routingStatus || 'Analysiere...'}</span> : '✦ Agenten-Team analysieren'}
          </button>

          {(teamOutput || isTeamLoading) && (
            <div className="mt-6">
              <div className="flex items-center justify-between text-[0.65rem] uppercase tracking-widest text-cyan mb-2">
                <span>KI-Empfehlung — Agenten-Team</span>
                {teamOutput && (
                  <div className="flex gap-2">
                    <button onClick={() => speakText(teamOutput)} className="text-muted hover:text-cyan border border-border hover:border-cyan px-2 py-0.5 rounded transition-colors flex items-center gap-1"><Volume2 className="w-3 h-3"/>Vorlesen</button>
                    <button onClick={() => copyText(teamOutput)} className="text-muted hover:text-cyan border border-border hover:border-cyan px-2 py-0.5 rounded transition-colors flex items-center gap-1"><Copy className="w-3 h-3"/>Kopieren</button>
                  </div>
                )}
              </div>
              <div className="bg-bg3 border border-border rounded-lg p-4 text-[0.78rem] leading-relaxed min-h-[150px] max-h-[400px] overflow-y-auto whitespace-pre-wrap">
                {isTeamLoading ? <div className="flex items-center justify-center h-full text-muted gap-2"><Loader2 className="w-4 h-4 animate-spin"/> {routingStatus || 'Generiere Antwort...'}</div> : teamOutput}
              </div>
            </div>
          )}
        </div>

        {/* Panel 2 */}
        <div className="bg-bg2 border border-border rounded-2xl p-6">
          <h3 className="font-head text-lg font-bold mb-1 flex items-center gap-2">✍️ Bewerbung generieren</h3>
          <p className="text-xs text-muted mb-5">Auf Basis der Job-Analyse wird ein maßgeschneidertes, professionelles Anschreiben auf Englisch generiert.</p>
          
          <label className="block text-[0.7rem] text-muted uppercase tracking-widest mb-1.5">Dein Profil / Stärken (optional)</label>
          <textarea 
            className="w-full bg-bg3 border border-border rounded-lg text-sm p-3 outline-none focus:border-cyan/40 focus:ring-2 focus:ring-cyan/10 transition-all min-h-[80px] mb-4"
            placeholder="z.B. '5 Jahre React-Erfahrung, mehrere Upwork-Projekte erfolgreich abgeschlossen...'"
            value={profileInfo}
            onChange={e => setProfileInfo(e.target.value)}
          />

          <label className="block text-[0.7rem] text-muted uppercase tracking-widest mb-1.5">Budget-Positionierung</label>
          <select 
            className="w-full bg-bg3 border border-border rounded-lg text-sm p-3 outline-none focus:border-cyan/40 focus:ring-2 focus:ring-cyan/10 transition-all mb-6"
            value={budgetPos}
            onChange={e => setBudgetPos(e.target.value)}
          >
            <option value="competitive">Wettbewerbsfähig (Mitte)</option>
            <option value="premium">Premium (höher, Qualität betonen)</option>
            <option value="entry">Einstiegspreis (Auftrag gewinnen)</option>
          </select>

          <button 
            onClick={handleGenerateCover}
            disabled={isCoverLoading}
            className="w-full relative overflow-hidden bg-bg3 border border-purple/40 text-text uppercase text-sm font-medium py-3 rounded-lg hover:border-purple/80 hover:shadow-[0_0_15px_rgba(168,85,247,0.15)] transition-all disabled:opacity-50"
          >
            <div className="absolute top-0 left-0 right-0 h-[2px] gemini-grad-bg"></div>
            {isCoverLoading ? <span className="flex items-center justify-center gap-2"><Loader2 className="w-4 h-4 animate-spin"/> Generiere...</span> : '✦ Anschreiben generieren'}
          </button>

          {(coverOutput || isCoverLoading) && (
            <div className="mt-6">
              <div className="flex items-center justify-between text-[0.65rem] uppercase tracking-widest text-cyan mb-2">
                <span>Generiertes Anschreiben</span>
                {coverOutput && (
                  <div className="flex gap-2">
                    <button onClick={() => speakText(coverOutput)} className="text-muted hover:text-cyan border border-border hover:border-cyan px-2 py-0.5 rounded transition-colors flex items-center gap-1"><Volume2 className="w-3 h-3"/>Vorlesen</button>
                    <button onClick={() => copyText(coverOutput)} className="text-muted hover:text-cyan border border-border hover:border-cyan px-2 py-0.5 rounded transition-colors flex items-center gap-1"><Copy className="w-3 h-3"/>Kopieren</button>
                  </div>
                )}
              </div>
              <div className="bg-bg3 border border-border rounded-lg p-4 text-[0.78rem] leading-relaxed min-h-[150px] max-h-[400px] overflow-y-auto whitespace-pre-wrap">
                {isCoverLoading ? <div className="flex items-center justify-center h-full text-muted gap-2"><Loader2 className="w-4 h-4 animate-spin"/> Generiere...</div> : coverOutput}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// --- Responder Tab ---
const ResponderTab = ({ showToast }: { showToast: (msg: string) => void }) => {
  const [clientMsg, setClientMsg] = useState('');
  const [selectedTone, setSelectedTone] = useState('defend-price');
  const [model, setModel] = useState('auto');
  const [useSearch, setUseSearch] = useState(false);
  const [useThinking, setUseThinking] = useState(false);
  const [respOutput, setRespOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [routingStatus, setRoutingStatus] = useState('');

  const tones = [
    { id: 'defend-price', label: '💰 Preis verteidigen' },
    { id: 'negotiate', label: '🤝 Verhandeln' },
    { id: 'technical', label: '🔬 Hochtechnisch' },
    { id: 'friendly', label: '😊 Freundlich' },
    { id: 'urgent', label: '⏰ Dringlichkeit' },
    { id: 'decline', label: '❌ Ablehnen' },
  ];

  const handleGenerate = async () => {
    if (!clientMsg) { showToast('Bitte eine Kunden-Nachricht eingeben!'); return; }
    setIsLoading(true);
    setRespOutput('');
    setRoutingStatus('');
    try {
      let selectedModelName = model;
      if (model === 'auto') {
        setRoutingStatus('Smart Router analysiert Kontext...');
        await new Promise(r => setTimeout(r, 800));
        if (useThinking) selectedModelName = 'Gemini 3.1 Pro (Thinking)';
        else if (selectedTone === 'technical') selectedModelName = 'Claude 4.6 (Premium Coding)';
        else if (selectedTone === 'negotiate' || selectedTone === 'defend-price') selectedModelName = 'Grok 3 (Real-time/Social)';
        else selectedModelName = 'Gemini 3.0 Flash (Orchestration)';
        
        setRoutingStatus(`Routed to: ${selectedModelName}`);
        await new Promise(r => setTimeout(r, 1000));
      } else {
        const modelMap: Record<string, string> = {
          gemini: 'Gemini 3.0 Flash (Performance & Speed)',
          claude: 'Claude 4.6 (Premium Coding)',
          deepseek: 'DeepSeek V3 (Logic/Math)',
          perplexity: 'Perplexity Pro (Research)',
          grok: 'Grok 3 (Real-time/Social)'
        };
        selectedModelName = modelMap[model] || model;
      }

      const tonePrompts: Record<string, string> = {
        'defend-price': 'Defend the price firmly but professionally. Emphasize value, ROI, and the cost of cheaper alternatives. Do not apologize for the price.',
        'negotiate': 'Find a win-win compromise. Offer alternatives like reduced scope, payment plans, or priority for future work.',
        'technical': 'Demonstrate deep technical expertise. Use specific technical terms, explain the complexity, and show why the approach is correct.',
        'friendly': 'Be warm, empathetic and solution-oriented. Maintain the relationship while addressing concerns.',
        'urgent': 'Create gentle urgency. Mention limited availability, other interested clients, or time-sensitive opportunities.',
        'decline': 'Professionally decline while keeping the door open. Suggest alternatives and maintain goodwill.'
      };

      const sysInstruction = "You are an expert Upwork freelancer responding to a client message. Your goal is to respond professionally and effectively, navigating negotiations like a master closer.";
      const prompt = `CLIENT MESSAGE:\n${clientMsg}\n\nRESPONSE STRATEGY: ${tonePrompts[selectedTone]}\nBEVORZUGTES MODELL: ${selectedModelName}\n\nWrite a professional Upwork response in English that:\n- Is direct and confident (no excessive apologizing)\n- Addresses their specific message\n- Applies the requested tone/strategy exactly\n- Is 80-150 words maximum\n- Ends with a clear next step or question\n\nOutput ONLY the response text, ready to copy-paste. No extra commentary.`;
      
      const res = await callGemini(prompt, sysInstruction, { useSearch, useThinking });
      setRespOutput(res);
    } catch (e: any) {
      setRespOutput(`⚠️ API Fehler: ${e.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  const speakText = async (text: string) => {
    try {
      showToast('Generiere Audio...');
      const audioBase64 = await callGeminiTTS(text);
      if (audioBase64) {
        playAudioBase64(audioBase64);
      }
    } catch (e: any) {
      showToast(`Audio Fehler: ${e.message}`);
    }
  };

  return (
    <div className="animate-in fade-in duration-300">
      <div className="mb-8">
        <h2 className="font-head text-3xl font-extrabold tracking-tight mb-1 flex items-center gap-3">
          Client Responder <span className="gemini-grad-text text-base tracking-normal">✦ Powered by Gemini</span>
        </h2>
        <p className="text-sm text-muted">Perfekte Kunden-Antworten in Sekunden — mit dem richtigen Ton</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-bg2 border border-border rounded-2xl p-6">
          <h3 className="font-head text-lg font-bold mb-1 flex items-center gap-2">📨 Kunden-Nachricht</h3>
          <p className="text-xs text-muted mb-5">Kopiere die Upwork-Nachricht des Kunden rein. Die Gemini KI formuliert eine professionelle, verkaufsorientierte Antwort auf Englisch.</p>
          
          <label className="block text-[0.7rem] text-muted uppercase tracking-widest mb-1.5">Kunden-Nachricht</label>
          <textarea 
            className="w-full bg-bg3 border border-border rounded-lg text-sm p-3 outline-none focus:border-cyan/40 focus:ring-2 focus:ring-cyan/10 transition-all min-h-[120px] mb-4"
            placeholder="z.B.: 'Can you do this for $300 instead of $600? I have a tight budget...'"
            value={clientMsg}
            onChange={e => setClientMsg(e.target.value)}
          />

          <label className="block text-[0.7rem] text-muted uppercase tracking-widest mb-1.5">Gewünschter Ton</label>
          <div className="flex flex-wrap gap-2 mb-4">
            {tones.map(t => (
              <button
                key={t.id}
                onClick={() => setSelectedTone(t.id)}
                className={`px-3 py-1.5 border rounded-md text-[0.72rem] transition-all ${selectedTone === t.id ? 'border-cyan/40 text-cyan bg-cyan-dim' : 'border-border text-muted bg-bg3 hover:border-cyan/30 hover:text-cyan'}`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-4 mb-6 p-4 bg-bg3 border border-border rounded-lg">
            <label className="flex items-center gap-2 cursor-pointer group">
              <input type="checkbox" checked={useSearch} onChange={e => setUseSearch(e.target.checked)} className="accent-cyan w-4 h-4" />
              <span className="text-sm text-muted group-hover:text-cyan transition-colors flex items-center gap-1.5"><Search className="w-3.5 h-3.5"/> Google Search (Echtzeit-Daten)</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer group">
              <input type="checkbox" checked={useThinking} onChange={e => setUseThinking(e.target.checked)} className="accent-purple w-4 h-4" />
              <span className="text-sm text-muted group-hover:text-purple transition-colors flex items-center gap-1.5"><Brain className="w-3.5 h-3.5"/> Deep Thinking (Pro Model)</span>
            </label>
          </div>

          <label className="block text-[0.7rem] text-muted uppercase tracking-widest mb-1.5">KI-Modell</label>
          <select 
            className="w-full bg-bg3 border border-border rounded-lg text-sm p-3 outline-none focus:border-cyan/40 focus:ring-2 focus:ring-cyan/10 transition-all mb-6"
            value={model}
            onChange={e => setModel(e.target.value)}
          >
            <option value="auto">✨ Auto-Select (Smart Routing)</option>
            <option value="claude">Claude 4.6 (Premium Coding)</option>
            <option value="deepseek">DeepSeek V3 (Logic/Math)</option>
            <option value="perplexity">Perplexity Pro (Research)</option>
            <option value="grok">Grok 3 (Real-time/Social)</option>
            <option value="gemini">Gemini 3.0 Flash (Orchestration)</option>
          </select>

          <button 
            onClick={handleGenerate}
            disabled={isLoading}
            className="w-full relative overflow-hidden bg-bg3 border border-purple/40 text-text uppercase text-sm font-medium py-3 rounded-lg hover:border-purple/80 hover:shadow-[0_0_15px_rgba(168,85,247,0.15)] transition-all disabled:opacity-50"
          >
            <div className="absolute top-0 left-0 right-0 h-[2px] gemini-grad-bg"></div>
            {isLoading ? <span className="flex items-center justify-center gap-2"><Loader2 className="w-4 h-4 animate-spin"/> {routingStatus || 'Generiere...'}</span> : '✦ Antwort generieren'}
          </button>

          {(respOutput || isLoading) && (
            <div className="mt-6">
              <div className="flex items-center justify-between text-[0.65rem] uppercase tracking-widest text-cyan mb-2">
                <span>Generierte Antwort (Englisch)</span>
                {respOutput && (
                  <div className="flex gap-2">
                    <button onClick={() => speakText(respOutput)} className="text-muted hover:text-cyan border border-border hover:border-cyan px-2 py-0.5 rounded transition-colors flex items-center gap-1"><Volume2 className="w-3 h-3"/>Vorlesen</button>
                    <button onClick={() => { navigator.clipboard.writeText(respOutput); showToast('Kopiert! ✓'); }} className="text-muted hover:text-cyan border border-border hover:border-cyan px-2 py-0.5 rounded transition-colors flex items-center gap-1"><Copy className="w-3 h-3"/>Kopieren</button>
                  </div>
                )}
              </div>
              <div className="bg-bg3 border border-border rounded-lg p-4 text-[0.78rem] leading-relaxed min-h-[150px] max-h-[400px] overflow-y-auto whitespace-pre-wrap">
                {isLoading ? <div className="flex items-center justify-center h-full text-muted gap-2"><Loader2 className="w-4 h-4 animate-spin"/> {routingStatus || 'Generiere Antwort...'}</div> : respOutput}
              </div>
            </div>
          )}
        </div>

        <div className="bg-bg2 border border-border rounded-2xl p-6">
          <h3 className="font-head text-lg font-bold mb-1 flex items-center gap-2">📚 Ton-Übersicht</h3>
          <p className="text-xs text-muted mb-5">Wann welcher Ton am besten wirkt:</p>

          <div className="flex flex-col gap-3">
            <div className="bg-bg3 rounded-lg p-4 border-l-4 border-cyan">
              <div className="text-[0.75rem] font-semibold text-cyan mb-1">💰 Preis verteidigen</div>
              <div className="text-[0.7rem] text-muted leading-relaxed">Wenn Kunden den Preis drücken wollen. Betont den Mehrwert, die Qualität und die Kosten minderwertiger Alternativen.</div>
            </div>
            <div className="bg-bg3 rounded-lg p-4 border-l-4 border-amber">
              <div className="text-[0.75rem] font-semibold text-amber mb-1">🤝 Verhandeln</div>
              <div className="text-[0.7rem] text-muted leading-relaxed">Win-Win Kompromiss finden. Bietet Alternativen wie kleinere Scope oder Zahlungsplan an.</div>
            </div>
            <div className="bg-bg3 rounded-lg p-4 border-l-4 border-purple">
              <div className="text-[0.75rem] font-semibold text-purple mb-1">🔬 Hochtechnisch</div>
              <div className="text-[0.7rem] text-muted leading-relaxed">Bei technischen Fragen oder Zweifeln an der Machbarkeit. Demonstriert tiefes Fachwissen.</div>
            </div>
            <div className="bg-bg3 rounded-lg p-4 border-l-4 border-red">
              <div className="text-[0.75rem] font-semibold text-red mb-1">❌ Ablehnen</div>
              <div className="text-[0.7rem] text-muted leading-relaxed">Professionell absagen ohne die Beziehung zu beschädigen. Offen für zukünftige Projekte.</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Blueprint Tab ---
const BlueprintTab = ({ onSaveAgent, agentsList, showToast }: { onSaveAgent: (agent: any) => void, agentsList: any[], showToast: (msg: string) => void }) => {
  const [desc, setDesc] = useState('');
  const [niche, setNiche] = useState('');
  const [model, setModel] = useState('auto');
  const [useSearch, setUseSearch] = useState(false);
  const [useThinking, setUseThinking] = useState(false);
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [routingStatus, setRoutingStatus] = useState('');
  
  // New state for testing the agent
  const [testInput, setTestInput] = useState('');
  const [expectedOutput, setExpectedOutput] = useState('');
  const [testOutput, setTestOutput] = useState('');
  const [isTesting, setIsTesting] = useState(false);
  const [testHistory, setTestHistory] = useState<{input: string, expectedOutput: string, output: string, timestamp: Date}[]>([]);

  const examples: Record<string, {desc: string, niche: string}> = {
    'smart-contract': {
      desc: 'Ich brauche einen Smart Contract Auditor, der Solidity-Code auf Sicherheitslücken prüft (Reentrancy, Integer Overflow, Access Control), detaillierte Audit-Reports im Markdown-Format erstellt und konkrete Code-Verbesserungen vorschlägt.',
      niche: 'DeFi / Blockchain / Web3'
    },
    'seo': {
      desc: 'Einen SEO Content Strategist, der Keywords mit Suchvolumen recherchiert, Top-10-Konkurrenten analysiert, Content-Gaps identifiziert und optimierte Artikel-Outlines mit H1-H3-Struktur und Meta-Tags erstellt.',
      niche: 'Content Marketing / SEO'
    },
    'trading': {
      desc: 'Einen Trading Signal Analyst, der technische Analyse (RSI, MACD, Bollinger Bands) auf Krypto-Charts durchführt, Marktdaten auswertet und tägliche Trading-Signale mit Entry/Exit-Punkten und Risk-Reward-Ratio liefert.',
      niche: 'Krypto / Trading / Finance'
    }
  };

  const handleGenerate = async () => {
    if (!desc) { showToast('Bitte eine Agenten-Beschreibung eingeben!'); return; }
    setIsLoading(true);
    setOutput('');
    setRoutingStatus('');
    try {
      let selectedModelName = model;
      if (model === 'auto') {
        setRoutingStatus('Smart Router analysiert Task...');
        await new Promise(r => setTimeout(r, 800));
        const text = desc.toLowerCase() + niche.toLowerCase();
        if (useThinking) selectedModelName = 'Gemini 3.1 Pro (Thinking)';
        else if (text.includes('code') || text.includes('contract') || text.includes('dev')) selectedModelName = 'Claude 4.6 (Premium Coding)';
        else if (text.includes('research') || text.includes('seo') || text.includes('analyse')) selectedModelName = 'Perplexity Pro (Research)';
        else if (text.includes('social') || text.includes('twitter') || text.includes('trend')) selectedModelName = 'Grok 3 (Real-time)';
        else if (text.includes('math') || text.includes('logic') || text.includes('trading')) selectedModelName = 'DeepSeek V3 (Logic)';
        else selectedModelName = 'Gemini 3.0 Flash (Orchestration)';
        
        setRoutingStatus(`Routed to: ${selectedModelName}`);
        await new Promise(r => setTimeout(r, 1000));
      } else {
        const modelMap: Record<string, string> = {
          gemini: 'Gemini 3.0 Flash (Performance & Speed)',
          claude: 'Claude 4.6 (Premium Coding)',
          deepseek: 'DeepSeek V3 (Logic/Math)',
          perplexity: 'Perplexity Pro (Research)',
          grok: 'Grok 3 (Real-time/Social)'
        };
        selectedModelName = modelMap[model] || model;
      }

      const sysInstruction = "Du bist ein erfahrener AI-Architekt und OpenClaw Multi-Agenten-System-Entwickler. Du planst fehlerfreie, strukturierte Blueprints für autonome Agenten.";
      const prompt = `Erstelle einen vollständigen Blueprint für einen neuen KI-Agenten.\n\nAUFGABEN-BESCHREIBUNG:\n${desc}\n\n${niche ? `ZIEL-NISCHE: ${niche}` : ''}\nBEVORZUGTES MODELL: ${selectedModelName}\n\nErstelle einen vollständigen Agenten-Blueprint auf Deutsch mit genau diesen Abschnitten:\n\n## 🤖 AGENTEN-NAME & ROLLE\n(Gib dem Agenten einen prägnanten Namen)\n\n## 🧠 EMPFOHLENES MODELL\n(Modell + Begründung + geschätzte Kosten)\n\n## ⚙️ BENÖTIGTE OPENCLAW SKILLS\n(Genaue clawhub install Befehle)\n\n## 📋 SYSTEM-PROMPT\n(Vollständiger, copy-paste fertiger System-Prompt auf Englisch für den Agenten. Min. 100 Wörter. Sehr präzise und rollenspezifisch.)\n\n## 📝 BEISPIEL-AUFGABEN\n(5 konkrete Beispiele, was dieser Agent erledigen kann)\n\n## 🛡️ SICHERHEITSHINWEISE\n(Spezifische Sicherheitsmaßnahmen für diesen Agenten-Typ auf einem VPS)\n\n## 📖 FUNKTIONSWEISE & AUFGABEN\n(Eine detaillierte Beschreibung, wie der Agent im Hintergrund arbeitet, welche Daten er verarbeitet und wie sein Workflow aussieht.)\n\nSei vollständig, professionell und formatiere die Antwort übersichtlich mit Markdown.`;
      
      const res = await callGemini(prompt, sysInstruction, { useSearch, useThinking });
      setOutput(res);
    } catch (e: any) {
      setOutput(`⚠️ API Fehler: ${e.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleTestAgent = async () => {
    if (!output) { showToast('Bitte generiere zuerst einen Blueprint!'); return; }
    if (!testInput) { showToast('Bitte gib einen Test-Prompt ein!'); return; }
    
    setIsTesting(true);
    setTestOutput('');
    try {
      // Extract the system prompt from the generated blueprint
      const sysPromptMatch = output.match(/## 📋 SYSTEM-PROMPT\n([\s\S]*?)(?=\n##|$)/);
      let extractedSysPrompt = sysPromptMatch ? sysPromptMatch[1].trim() : "You are a helpful AI assistant.";
      
      // Clean up markdown formatting if present
      extractedSysPrompt = extractedSysPrompt.replace(/^```[\w]*\n/, '').replace(/\n```$/, '');

      const prompt = `User Input: ${testInput}\n\nRespond exactly as the agent defined in your system instructions would.`;
      
      const res = await callGemini(prompt, extractedSysPrompt, { useSearch, useThinking });
      setTestOutput(res);
      
      // Save to history
      setTestHistory(prev => [{
        input: testInput,
        expectedOutput: expectedOutput,
        output: res,
        timestamp: new Date()
      }, ...prev]);
      
    } catch (e: any) {
      setTestOutput(`⚠️ API Fehler: ${e.message}`);
    } finally {
      setIsTesting(false);
    }
  };

  const handleClearHistory = () => {
    setTestHistory([]);
    setTestOutput('');
    setTestInput('');
    setExpectedOutput('');
    showToast('Test-Verlauf geleert!');
  };

  const speakText = async (text: string) => {
    try {
      showToast('Generiere Audio...');
      const audioBase64 = await callGeminiTTS(text);
      if (audioBase64) {
        playAudioBase64(audioBase64);
      }
    } catch (e: any) {
      showToast(`Audio Fehler: ${e.message}`);
    }
  };

  const handleSaveToAgents = () => {
    if (!output) return;
    
    const nameMatch = output.match(/## 🤖 AGENTEN-NAME & ROLLE\n(.*?)(?=\n##|$)/);
    const nameRaw = nameMatch ? nameMatch[1].trim() : 'Neuer Agent';
    const name = nameRaw.replace(/[*_]/g, '').substring(0, 30);
    
    const descMatch = output.match(/## 📖 FUNKTIONSWEISE & AUFGABEN\n([\s\S]*?)(?=\n##|$)/);
    const descRaw = descMatch ? descMatch[1].trim() : 'Ein im Labor generierter Agent.';
    const desc = descRaw.replace(/[*_]/g, '').substring(0, 150) + '...';

    const newAgent = {
      num: String(agentsList.length + 1).padStart(2, '0'),
      name: name,
      icon: '🤖',
      skill: niche || 'Custom Skill',
      desc: desc,
      notes: 'Generiert im Agenten-Labor',
      tasks: ['Custom Task 1', 'Custom Task 2']
    };
    
    onSaveAgent(newAgent);
    showToast(`${name} wurde zu deinen Agenten hinzugefügt!`);
  };

  return (
    <div className="animate-in fade-in duration-300">
      <div className="mb-8">
        <h2 className="font-head text-3xl font-extrabold tracking-tight mb-1 flex items-center gap-3">
          Agenten-Labor 🧪 <span className="gemini-grad-text text-base tracking-normal">✦ Powered by Gemini</span>
        </h2>
        <p className="text-sm text-muted">Beschreibe eine Aufgabe — die KI generiert einen kompletten Agenten-Blueprint</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-bg2 border border-border rounded-2xl p-6">
          <h3 className="font-head text-lg font-bold mb-1 flex items-center gap-2">🏗️ Blueprint generieren</h3>
          <p className="text-xs text-muted mb-5">Beschreibe den Agenten, den du brauchst. Gemini erstellt einen vollständigen Blueprint mit System-Prompt, empfohlenen Skills und Modell.</p>
          
          <label className="block text-[0.7rem] text-muted uppercase tracking-widest mb-1.5">Agenten-Beschreibung</label>
          <textarea 
            className="w-full bg-bg3 border border-border rounded-lg text-sm p-3 outline-none focus:border-cyan/40 focus:ring-2 focus:ring-cyan/10 transition-all min-h-[120px] mb-4"
            placeholder="z.B.: 'Ich brauche einen Smart Contract Auditor...'"
            value={desc}
            onChange={e => setDesc(e.target.value)}
          />

          <label className="block text-[0.7rem] text-muted uppercase tracking-widest mb-1.5">Ziel-Nische</label>
          <input 
            type="text"
            className="w-full bg-bg3 border border-border rounded-lg text-sm p-3 outline-none focus:border-cyan/40 focus:ring-2 focus:ring-cyan/10 transition-all mb-4"
            placeholder="z.B. DeFi / Blockchain, E-Commerce..."
            value={niche}
            onChange={e => setNiche(e.target.value)}
          />

          <label className="block text-[0.7rem] text-muted uppercase tracking-widest mb-1.5">Präferiertes Modell</label>
          <select 
            className="w-full bg-bg3 border border-border rounded-lg text-sm p-3 outline-none focus:border-cyan/40 focus:ring-2 focus:ring-cyan/10 transition-all mb-4"
            value={model}
            onChange={e => setModel(e.target.value)}
          >
            <option value="auto">✨ Auto-Select (Smart Routing)</option>
            <option value="claude">Claude 4.6 (Premium Coding)</option>
            <option value="deepseek">DeepSeek V3 (Logic/Math)</option>
            <option value="perplexity">Perplexity Pro (Research)</option>
            <option value="grok">Grok 3 (Real-time/Social)</option>
            <option value="gemini">Gemini 3.0 Flash (Orchestration)</option>
          </select>

          <div className="flex flex-wrap gap-4 mb-6 p-4 bg-bg3 border border-border rounded-lg">
            <label className="flex items-center gap-2 cursor-pointer group">
              <input type="checkbox" checked={useSearch} onChange={e => setUseSearch(e.target.checked)} className="accent-cyan w-4 h-4" />
              <span className="text-sm text-muted group-hover:text-cyan transition-colors flex items-center gap-1.5"><Search className="w-3.5 h-3.5"/> Google Search (Echtzeit-Daten)</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer group">
              <input type="checkbox" checked={useThinking} onChange={e => setUseThinking(e.target.checked)} className="accent-purple w-4 h-4" />
              <span className="text-sm text-muted group-hover:text-purple transition-colors flex items-center gap-1.5"><Brain className="w-3.5 h-3.5"/> Deep Thinking (Pro Model)</span>
            </label>
          </div>

          <button 
            onClick={handleGenerate}
            disabled={isLoading}
            className="w-full relative overflow-hidden bg-bg3 border border-purple/40 text-text uppercase text-sm font-medium py-3 rounded-lg hover:border-purple/80 hover:shadow-[0_0_15px_rgba(168,85,247,0.15)] transition-all disabled:opacity-50"
          >
            <div className="absolute top-0 left-0 right-0 h-[2px] gemini-grad-bg"></div>
            {isLoading ? <span className="flex items-center justify-center gap-2"><Loader2 className="w-4 h-4 animate-spin"/> {routingStatus || 'Generiere...'}</span> : '✦ Blueprint erstellen'}
          </button>

          {(output || isLoading) && (
            <div className="mt-6">
              <div className="flex items-center justify-between text-[0.65rem] uppercase tracking-widest text-cyan mb-2">
                <span>Generierter Agent-Blueprint</span>
                {output && (
                  <div className="flex gap-2">
                    <button onClick={handleSaveToAgents} className="text-muted hover:text-cyan border border-border hover:border-cyan px-2 py-0.5 rounded transition-colors flex items-center gap-1"><Plus className="w-3 h-3"/>Speichern</button>
                    <button onClick={() => { navigator.clipboard.writeText(output); showToast('Kopiert! ✓'); }} className="text-muted hover:text-cyan border border-border hover:border-cyan px-2 py-0.5 rounded transition-colors flex items-center gap-1"><Copy className="w-3 h-3"/>Kopieren</button>
                  </div>
                )}
              </div>
              <div className="bg-bg3 border border-border rounded-lg p-4 text-[0.78rem] leading-relaxed min-h-[150px] max-h-[400px] overflow-y-auto whitespace-pre-wrap">
                {isLoading ? <div className="flex items-center justify-center h-full text-muted gap-2"><Loader2 className="w-4 h-4 animate-spin"/> {routingStatus || 'Generiere Antwort...'}</div> : output}
              </div>
            </div>
          )}
        </div>

        <div className="bg-bg2 border border-border rounded-2xl p-6">
          <h3 className="font-head text-lg font-bold mb-1 flex items-center gap-2">💡 Blueprint-Beispiele</h3>
          <p className="text-xs text-muted mb-5">Klicke auf ein Beispiel um es zu laden:</p>

          <div className="flex flex-col gap-3 mb-6">
            <button onClick={() => { setDesc(examples['smart-contract'].desc); setNiche(examples['smart-contract'].niche); showToast('Beispiel geladen! ✓'); }} className="text-left bg-bg3 border border-border rounded-lg p-3 text-sm hover:border-cyan/30 hover:text-cyan transition-colors">
              🔐 Smart Contract Auditor
            </button>
            <button onClick={() => { setDesc(examples['seo'].desc); setNiche(examples['seo'].niche); showToast('Beispiel geladen! ✓'); }} className="text-left bg-bg3 border border-border rounded-lg p-3 text-sm hover:border-cyan/30 hover:text-cyan transition-colors">
              📈 SEO Content Strategist
            </button>
            <button onClick={() => { setDesc(examples['trading'].desc); setNiche(examples['trading'].niche); showToast('Beispiel geladen! ✓'); }} className="text-left bg-bg3 border border-border rounded-lg p-3 text-sm hover:border-cyan/30 hover:text-cyan transition-colors">
              📊 Trading Signal Analyst
            </button>
          </div>

          <hr className="border-border my-6" />
          <div className="text-[0.7rem] text-muted leading-relaxed">
            <strong className="text-text">Was der Blueprint enthält:</strong><br/>
            ▸ Detaillierter System-Prompt (copy-paste ready)<br/>
            ▸ Empfohlene OpenClaw Skills (clawhub install ...)<br/>
            ▸ Modell-Empfehlung mit Begründung<br/>
            ▸ Detaillierte Funktionsweise & Workflow<br/>
            ▸ Sicherheitshinweise für den VPS<br/>
            ▸ Beispiel-Aufgaben für den Agenten
          </div>

          {output && (
            <div className="mt-8 animate-in slide-in-from-bottom-4 duration-500">
              <h3 className="font-head text-lg font-bold mb-1 flex items-center gap-2 text-cyan">🎯 Agenten-Simulator</h3>
              <p className="text-xs text-muted mb-4">Teste den generierten System-Prompt direkt hier im Simulator.</p>
              
              <label className="block text-[0.7rem] text-muted uppercase tracking-widest mb-1.5">Test-Eingabe an den Agenten</label>
              <textarea 
                className="w-full bg-bg3 border border-border rounded-lg text-sm p-3 outline-none focus:border-cyan/40 focus:ring-2 focus:ring-cyan/10 transition-all min-h-[80px] mb-4"
                placeholder="Gib dem Agenten eine Aufgabe basierend auf seinem Blueprint..."
                value={testInput}
                onChange={e => setTestInput(e.target.value)}
              />

              <label className="block text-[0.7rem] text-muted uppercase tracking-widest mb-1.5">Erwartete Ausgabe (Optional)</label>
              <textarea 
                className="w-full bg-bg3 border border-border rounded-lg text-sm p-3 outline-none focus:border-cyan/40 focus:ring-2 focus:ring-cyan/10 transition-all min-h-[60px] mb-4"
                placeholder="Was sollte der Agent idealerweise antworten?"
                value={expectedOutput}
                onChange={e => setExpectedOutput(e.target.value)}
              />
              
              <button 
                onClick={handleTestAgent}
                disabled={isTesting || !testInput}
                className="w-full relative overflow-hidden bg-bg3 border border-cyan/40 text-cyan uppercase text-sm font-medium py-2.5 rounded-lg hover:bg-cyan/10 transition-all disabled:opacity-50 mb-4"
              >
                {isTesting ? <span className="flex items-center justify-center gap-2"><Loader2 className="w-4 h-4 animate-spin"/> Simuliere Antwort...</span> : '▶ Agenten Testen'}
              </button>

              {(testOutput || isTesting || testHistory.length > 0) && (
                <div className="mt-4 border-t border-border pt-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="text-[0.65rem] uppercase tracking-widest text-cyan">Test-Verlauf ({testHistory.length})</div>
                    {testHistory.length > 0 && (
                      <button onClick={handleClearHistory} className="text-[0.65rem] text-muted hover:text-red transition-colors">
                        Verlauf löschen
                      </button>
                    )}
                  </div>
                  
                  {isTesting && (
                    <div className="bg-bg1 border border-cyan/20 rounded-lg p-4 text-[0.78rem] leading-relaxed min-h-[100px] mb-4 font-mono flex items-center justify-center text-muted gap-2">
                      <Loader2 className="w-4 h-4 animate-spin"/> Agent denkt nach...
                    </div>
                  )}

                  <div className="flex flex-col gap-4 max-h-[400px] overflow-y-auto pr-2">
                    {testHistory.map((run, idx) => (
                      <div key={idx} className="bg-bg1 border border-border rounded-lg p-4 text-[0.78rem] font-mono relative group">
                        <div className="absolute top-2 right-2 text-[0.6rem] text-muted opacity-50">
                          {run.timestamp.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit', second:'2-digit'})}
                        </div>
                        <div className="mb-2">
                          <span className="text-muted uppercase text-[0.6rem] tracking-wider block mb-1">Eingabe:</span>
                          <span className="text-text">{run.input}</span>
                        </div>
                        {run.expectedOutput && (
                          <div className="mb-2 border-t border-border/50 pt-2">
                            <span className="text-amber uppercase text-[0.6rem] tracking-wider block mb-1">Erwartet:</span>
                            <span className="text-muted whitespace-pre-wrap leading-relaxed">{run.expectedOutput}</span>
                          </div>
                        )}
                        <div className="border-t border-border/50 pt-2 mt-2 relative">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-cyan uppercase text-[0.6rem] tracking-wider block">Agenten-Antwort:</span>
                            <button onClick={() => speakText(run.output)} className="text-muted hover:text-cyan transition-colors" title="Vorlesen">
                              <Volume2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <span className="text-muted whitespace-pre-wrap leading-relaxed">{run.output}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// --- MCP Tab ---
const MCPTab = () => {
  const mcps = [
    { icon: "🎨", name: "Figma MCP", desc: "Design-Tokens auslesen, Ebenenstrukturen analysieren, Design-to-Code-Export direkt in den Workflow integrieren." },
    { icon: "📋", name: "Linear MCP", desc: "User Stories erstellen, Sprints planen, Bug-Reports mit Design-Iterationen verknüpfen." },
    { icon: "☁️", name: "Cloudflare / Vercel MCP", desc: "Preview-Deployments überwachen, Build-Logs lesen, visuelle Regressionstests analysieren." },
    { icon: "📒", name: "Notion MCP", desc: "Design-Guidelines und PRDs abrufen, Langzeitgedächtnis synchronisieren." },
    { icon: "🧠", name: "Sequential Thinking MCP", desc: "Spezialisiertes Reasoning — prüft Design-Entscheidungen in logischen, nachvollziehbaren Schritten." },
    { icon: "🎭", name: "Playwright MCP", desc: "Browser-Tests automatisieren, Webseiten 'sehen', Formulare ausfüllen, Screenshots für visuelle Audits." },
    { icon: "🔍", name: "Perplexity MCP", desc: "Tiefenrecherche mit verifizierten Echtzeit-Quellen. Ideal für den Research-Agenten." },
    { icon: "🗄️", name: "Supabase MCP", desc: "Datenbank-Backend für persistente Agenten-Daten, Projekt-Logs und Kundendaten." }
  ];

  return (
    <div className="animate-in fade-in duration-300">
      <div className="mb-8">
        <h2 className="font-head text-3xl font-extrabold tracking-tight mb-1">MCP-Integrationen</h2>
        <p className="text-sm text-muted">Model Context Protocol — der Standard für nahtlose Agenten-Anbindungen</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {mcps.map((mcp, i) => (
          <div key={i} className="bg-bg2 border border-border rounded-xl p-5 hover:border-cyan/30 transition-colors">
            <div className="text-2xl mb-2">{mcp.icon}</div>
            <div className="font-head text-[0.9rem] font-bold mb-2">{mcp.name}</div>
            <div className="text-[0.7rem] text-muted leading-relaxed">{mcp.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

import { builtInSkills } from './data/skills';

// --- Skills Tab ---
const SkillCard = ({ skill, isEnabled, onToggle }: { skill: any, isEnabled: boolean, onToggle: (name: string, state: boolean) => void }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div 
      className="relative w-full h-64 [perspective:1000px] cursor-pointer group"
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <div className={`w-full h-full transition-transform duration-500 [transform-style:preserve-3d] ${isFlipped ? '[transform:rotateY(180deg)]' : ''}`}>
        
        {/* Front */}
        <div className={`absolute inset-0 [backface-visibility:hidden] bg-bg2 border ${skill.status === 'eligible' ? 'border-cyan/30' : 'border-border'} rounded-xl p-5 group-hover:border-cyan/50 transition-colors flex flex-col`}>
          {skill.status === 'blocked' && (
            <div className="absolute top-0 right-0 bg-red/10 text-red text-[0.6rem] px-2 py-0.5 rounded-bl-lg font-bold uppercase tracking-wider">
              Blocked
            </div>
          )}
          {skill.status === 'eligible' && (
            <div className="absolute top-0 right-0 bg-cyan/10 text-cyan text-[0.6rem] px-2 py-0.5 rounded-bl-lg font-bold uppercase tracking-wider">
              Eligible
            </div>
          )}
          
          <div className="flex justify-between items-start mb-2">
            <div className="text-2xl">{skill.icon}</div>
            <div 
              className={`w-10 h-5 flex items-center rounded-full p-1 cursor-pointer transition-colors ${isEnabled ? 'bg-cyan' : 'bg-border'}`}
              onClick={(e) => {
                e.stopPropagation();
                onToggle(skill.name, !isEnabled);
              }}
            >
              <div className={`bg-white w-3 h-3 rounded-full shadow-md transform transition-transform ${isEnabled ? 'translate-x-5' : ''}`} />
            </div>
          </div>
          
          <div className="font-head text-[0.9rem] font-bold mb-2">{skill.name}</div>
          <div className="text-[0.7rem] text-muted leading-relaxed mb-3 overflow-hidden text-ellipsis" style={{ display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical' }}>{skill.desc}</div>
          
          <div className="mt-auto">
            <div className="text-[0.65rem] text-cyan/70 flex items-center gap-1">
              <span>Klicke für Details</span>
              <span className="text-[0.5rem]">↩️</span>
            </div>
          </div>
        </div>

        {/* Back */}
        <div className={`absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] bg-bg3 border border-cyan/50 rounded-xl p-5 overflow-y-auto no-scrollbar flex flex-col`}>
          <div className="flex justify-between items-start mb-3 border-b border-border pb-2">
            <div className="flex items-center gap-2">
              <div className="text-xl">{skill.icon}</div>
              <div className="font-head text-[0.9rem] font-bold text-cyan">{skill.name}</div>
            </div>
            <div 
              className={`w-10 h-5 flex items-center rounded-full p-1 cursor-pointer transition-colors shrink-0 ${isEnabled ? 'bg-cyan' : 'bg-border'}`}
              onClick={(e) => {
                e.stopPropagation();
                onToggle(skill.name, !isEnabled);
              }}
            >
              <div className={`bg-white w-3 h-3 rounded-full shadow-md transform transition-transform ${isEnabled ? 'translate-x-5' : ''}`} />
            </div>
          </div>
          
          <div className="text-[0.7rem] text-text leading-relaxed mb-4">
            <div className="font-bold mb-1 text-muted uppercase tracking-wider text-[0.6rem]">Beschreibung & Aufgaben</div>
            {skill.desc}
          </div>
          
          {skill.missing && (
            <div className="mt-auto text-[0.65rem] text-red/80 bg-red/5 p-2 rounded border border-red/10">
              <span className="font-bold block mb-1">Fehlende Konfiguration:</span> 
              <code className="bg-bg px-1 py-0.5 rounded block whitespace-pre-wrap">{skill.missing}</code>
            </div>
          )}
          
          {!skill.missing && (
            <div className="mt-auto text-[0.65rem] text-emerald-400/80 bg-emerald-400/5 p-2 rounded border border-emerald-400/10">
              <span className="font-bold block mb-1">Status:</span> 
              Einsatzbereit. Keine weiteren Einstellungen nötig.
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

const SkillsTab = () => {
  const [filter, setFilter] = useState('all');
  const [enabledSkills, setEnabledSkills] = useState<Record<string, boolean>>({});

  const handleToggle = (name: string, state: boolean) => {
    setEnabledSkills(prev => ({ ...prev, [name]: state }));
  };

  const filteredSkills = builtInSkills.filter(skill => {
    if (filter === 'eligible') return skill.status === 'eligible';
    if (filter === 'blocked') return skill.status === 'blocked';
    return true;
  });

  return (
    <div className="animate-in fade-in duration-300">
      <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="font-head text-3xl font-extrabold tracking-tight mb-1">Built-in Skills</h2>
          <p className="text-sm text-muted">Integrierte Fähigkeiten für deine Agenten ({builtInSkills.length} Skills)</p>
        </div>
        
        <div className="flex bg-bg2 border border-border rounded-lg p-1">
          <button 
            onClick={() => setFilter('all')}
            className={`px-4 py-1.5 text-xs rounded-md transition-colors ${filter === 'all' ? 'bg-border text-text' : 'text-muted hover:text-text'}`}
          >
            Alle
          </button>
          <button 
            onClick={() => setFilter('eligible')}
            className={`px-4 py-1.5 text-xs rounded-md transition-colors ${filter === 'eligible' ? 'bg-cyan/20 text-cyan' : 'text-muted hover:text-text'}`}
          >
            Eligible
          </button>
          <button 
            onClick={() => setFilter('blocked')}
            className={`px-4 py-1.5 text-xs rounded-md transition-colors ${filter === 'blocked' ? 'bg-red/20 text-red' : 'text-muted hover:text-text'}`}
          >
            Blocked
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredSkills.map((skill, i) => (
          <SkillCard 
            key={i} 
            skill={skill} 
            isEnabled={enabledSkills[skill.name] || false} 
            onToggle={handleToggle} 
          />
        ))}
      </div>
    </div>
  );
};

// --- Setup Tab ---
const SetupTab = () => {
  const phases = [
    { num: "1", label: "Phase 1", title: "🛡️ Infrastruktur & Sicherheit", badge: "🔒 Anti-Hacking-Setup", items: ["Hostinger VPS — min. 8 GB RAM, Ubuntu 24.04 LTS", "Nicht-Root-Benutzer clawuser erstellen", "SSH absichern: nur SSH-Keys, Port ändern", "Tailscale VPN für private Dashboard-Zugriff", "UFW Firewall: alle Ports außer SSH + Tailscale sperren", "Fail2Ban gegen Brute-Force aktivieren"] },
    { num: "2", label: "Phase 2", title: "⚙️ OpenClaw Installation", badge: "🎛️ Claw X / Mission Control", items: ["Node.js v22+ und Docker installieren", "curl -fsSL openclaw.ai/install.sh | bash", "Setup-Wizard: openclaw onboard --install-daemon", "Sandboxing aktivieren: sandbox.mode: 'all'", "Jeder Agent läuft in isoliertem Docker-Container", "Mission Control Dashboard via Agent einrichten"] },
    { num: "3", label: "Phase 3", title: "🧠 Multi-Agenten-Architektur", badge: "👑 Master-Worker-Pattern", items: ["Agenten-IDs in openclaw.json definieren", "Master bekommt das sessions_send Tool", "Message Bus für Agenten-Kommunikation", "lock_file / unlock_file für Dateisperren", "Shared Workspace für Datenaustausch", "Kanban-Board in Mission Control konfigurieren"] },
    { num: "4", label: "Phase 4", title: "🛠️ Skills & AgentMail", badge: "📧 Autonome E-Mail-Identität", items: ["AgentMail: Account auf console.agentmail.to", "npx clawhub@latest install agentmail", "E-Mail Allowlist konfigurieren (Anti-Injection)", "clawhub install skill-vetter (Security-Scanner)", "clawhub install multi-search-engine", "clawhub install playwright-mcp"] },
    { num: "5", label: "Phase 5", title: "♻️ Selbstheilung (PCEC)", badge: "🔬 Periodic Cognitive Expansion", items: ["clawhub install evolution-engine", "Engine scannt Fehler-Logs automatisch", "Agenten reparieren eigene Skripte (SKILL.md)", "Re-Validierung nach jedem Bug-Fix", "Fehlerpatterns werden langfristig gespeichert", "System wird mit jedem Fehler robuster"] },
    { num: "6", label: "Phase 6", title: "💰 Kostenoptimierung", badge: "🆓 $0.00 Worker-Kosten möglich", items: ["Master: Gemini 3.0 Flash (schnell, günstig, effektiv)", "Worker: DeepSeek V3 via OpenRouter ($0.53/1M)", "Ollama lokal: ollama pull qwen2.5-coder:7b", "Fallbacks in openclaw.json konfigurieren", "Auto-Routing bei Budget-Limit auf Ollama", "Ziel: $0,00 API-Kosten für Worker-Tasks"] }
  ];

  return (
    <div className="animate-in fade-in duration-300">
      <div className="mb-8">
        <h2 className="font-head text-3xl font-extrabold tracking-tight mb-1">Setup-Anleitung</h2>
        <p className="text-sm text-muted">Schritt-für-Schritt: Dein sicheres, kostenoptimiertes Multi-Agenten-System</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {phases.map((p, i) => (
          <div key={i} className="bg-bg2 border border-border rounded-xl p-6 relative overflow-hidden">
            <div className="font-head text-[4rem] font-extrabold text-cyan/5 absolute -top-2 right-4 leading-none select-none">{p.num}</div>
            <div className="text-[0.65rem] uppercase tracking-widest text-cyan mb-1">{p.label}</div>
            <div className="font-head text-base font-bold mb-4">{p.title}</div>
            <ul className="space-y-2 mb-6">
              {p.items.map((item, idx) => (
                <li key={idx} className="text-[0.73rem] text-muted pl-4 relative leading-relaxed">
                  <span className="absolute left-0 text-cyan">▸</span> {item}
                </li>
              ))}
            </ul>
            <div className="inline-flex items-center gap-1 bg-cyan-dim border border-cyan/20 text-cyan text-[0.62rem] px-2 py-1 rounded">
              {p.badge}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};


// --- Main App Component ---
export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [toastMsg, setToastMsg] = useState('');
  const [toastVisible, setToastVisible] = useState(false);
  const [agentsList, setAgentsList] = useState(initialAgents);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setToastVisible(true);
    setTimeout(() => setToastVisible(false), 3000);
  };

  const handleSaveAgent = (newAgent: any) => {
    setAgentsList(prev => [...prev, newAgent]);
  };

  const tabs = [
    { id: 'dashboard', label: '📊 Dashboard' },
    { id: 'agents', label: '🤖 KI-Agenten' },
    { id: 'copilot', label: '🚀 Upwork Copilot' },
    { id: 'responder', label: '💬 Client Responder' },
    { id: 'blueprint', label: '🧪 Blueprint Builder' },
    { id: 'mcp', label: '🔌 MCP-Integrationen' },
    { id: 'skills', label: '🛠️ Built-in Skills' },
    { id: 'setup', label: '⚙️ Setup Guide' },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b border-border bg-bg/95 backdrop-blur-md sticky top-0 z-40 px-8">
        <div className="max-w-[1400px] mx-auto h-16 flex items-center gap-8">
          <div className="font-head font-extrabold text-xl text-cyan tracking-tight flex items-center gap-2 drop-shadow-[0_0_15px_rgba(0,245,212,0.4)]">
            <Settings className="w-6 h-6" />
            P2C-Plattform
          </div>
          <div className="w-2 h-2 rounded-full bg-cyan shadow-[0_0_8px_#00f5d4] animate-pulse-glow"></div>
          
          <div className="ml-auto hidden md:flex gap-6 text-[0.72rem] text-muted">
            <div className="flex items-center gap-1.5">AI Core <span className="font-bold gemini-grad-text">✦ Gemini 3.0 Flash</span></div>
            <div className="flex items-center gap-1.5">Agenten <span className="text-cyan font-medium">{agentsList.length} aktiv</span></div>
            <div className="flex items-center gap-1.5">VPS <span className="text-cyan font-medium">Hostinger</span></div>
            <div className="flex items-center gap-1.5">Workers <span className="text-cyan font-medium">Ollama / DeepSeek</span></div>
          </div>
        </div>
      </header>

      {/* Tabs Navigation */}
      <nav className="border-b border-border bg-bg2 px-8 overflow-x-auto no-scrollbar">
        <div className="max-w-[1400px] mx-auto flex">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-3.5 text-[0.78rem] uppercase tracking-widest whitespace-nowrap border-b-2 transition-all ${
                activeTab === tab.id 
                  ? 'border-cyan text-cyan drop-shadow-[0_0_10px_rgba(0,245,212,0.4)]' 
                  : 'border-transparent text-muted hover:text-text'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 max-w-[1400px] w-full mx-auto p-8">
        {activeTab === 'dashboard' && <DashboardTab />}
        {activeTab === 'agents' && <AgentsTab agentsList={agentsList} setAgentsList={setAgentsList} showToast={showToast} />}
        {activeTab === 'copilot' && <CopilotTab agentsList={agentsList} showToast={showToast} />}
        {activeTab === 'responder' && <ResponderTab showToast={showToast} />}
        {activeTab === 'blueprint' && <BlueprintTab onSaveAgent={handleSaveAgent} agentsList={agentsList} showToast={showToast} />}
        {activeTab === 'mcp' && <MCPTab />}
        {activeTab === 'skills' && <SkillsTab />}
        {activeTab === 'setup' && <SetupTab />}
      </main>

      <Toast message={toastMsg} isVisible={toastVisible} />
    </div>
  );
}
