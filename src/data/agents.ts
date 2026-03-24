export const agents = [
  {
    num: "01", icon: "📧", name: "Identitäts- & Kommunikations-Agent", skill: "agentmail",
    tasks: ["E-Mail erstellen", "Registrierungen", "Verifizierung", "Auto-Reply"],
    desc: "Gibt dem System eine eigene E-Mail-Infrastruktur. Erstellt programmatisch neue Postfächer, registriert sich bei externen Diensten, klickt Verifizierungs-Links und antwortet autonom auf eingehende E-Mails.",
    notes: "⚠️ E-Mail-Allowlist konfigurieren, um Prompt-Injections abzuwehren!"
  },
  {
    num: "02", icon: "🌐", name: "Web-Automatisierungs-Agent", skill: "playwright-mcp",
    tasks: ["Webscraping", "Formulare ausfüllen", "Anti-Bot umgehen", "Screenshots"],
    desc: "Bedient das Internet wie ein echter Mensch. Nutzt einen echten (unsichtbaren) Browser, navigiert auf Webseiten, füllt Formulare aus, klickt Buttons und scrapt Daten — während er Anti-Bot-Erkennungssysteme umgeht.",
    notes: "Ideal für Konkurrenzanalysen und Portale ohne eigene API."
  },
  {
    num: "03", icon: "🛡️", name: "Security- & Compliance-Agent", skill: "skill-vetter",
    tasks: ["Malware-Scan", "Prompt-Injection Block", "Code-Audit", "Compliance"],
    desc: "Der 'Wachhund' des Systems. Bevor neue Skills installiert oder ausgeführt werden, scannt dieser Agent den Code auf Malware, unbefugte Datenabflüsse und Prompt-Injection-Angriffe. Pflicht für den VPS-Betrieb!",
    notes: "Blockiert gefährliche Operationen präventiv, bevor sie Schaden anrichten."
  },
  {
    num: "04", icon: "🗂️", name: "Office- & Administrations-Agent", skill: "gog (Google Workspace)",
    tasks: ["Gmail lesen/senden", "Calendar", "Docs erstellen", "Sheets updaten"],
    desc: "Der ultimative Workspace-Assistent. Integriert sich in Google Workspace und kann autonom Gmails lesen/schreiben, Termine planen, Google Docs erstellen und Google Sheets aktualisieren.",
    notes: "Erfordert eine Google Service-Account-JSON. Ideal für wöchentliche automatische Reports."
  },
  {
    num: "05", icon: "💻", name: "Chef-Programmierer", skill: "github",
    tasks: ["Repo verwalten", "Pull Requests", "Bug-Issues", "Code pushen"],
    desc: "Ein spezialisierter Coder-Agent. Verwaltet eigenständig Code-Repositories, wandelt Bugs in Issues um, überprüft Code-Änderungen (Pull Requests) und pusht Software — ohne dass ein Mensch die GitHub-Oberfläche berühren muss.",
    notes: "Empfohlen: Gemini 3 Flash oder Claude 3.5 Sonnet als Basismodell."
  },
  {
    num: "06", icon: "🔍", name: "Tiefen-Rechercheur", skill: "multi-search-engine",
    tasks: ["Web-Suche", "Artikel lesen", "Zusammenfassen", "Echtzeit-Daten"],
    desc: "Für Echtzeit-Informationsbeschaffung optimiert. Durchsucht das Web über Tavily oder 17 andere Suchmaschinen, liest Artikel, filtert Rauschen heraus und fasst komplexe Themen präzise zusammen.",
    notes: "multi-search-engine = keine API-Kosten. tavily-search = speziell KI-optimiert."
  },
  {
    num: "07", icon: "🧠", name: "Wissens- & Archiv-Agent", skill: "notion / obsidian",
    tasks: ["Notizen schreiben", "Notion-DB", "Markdown-Dateien", "Langzeitgedächtnis"],
    desc: "Das 'Zweite Gehirn' des Unternehmens. Schreibt Notizen, Meeting-Zusammenfassungen und Recherchen direkt in Notion-Datenbanken oder verwaltet lokale Obsidian-Markdown-Dateien für alle Agenten.",
    notes: "Stellt sicher, dass das System ein Langzeitgedächtnis über alle Projekte aufbaut."
  },
  {
    num: "08", icon: "📋", name: "Projektmanager", skill: "linear / monday",
    tasks: ["Kanban-Tickets", "Aufgaben zuweisen", "Status tracken", "Deadlines"],
    desc: "Organisiert die Arbeit von Mensch und KI. Erstellt Kanban-Tickets, weist Aufgaben zu, aktualisiert Projektstatus und trackt Deadlines — komplett via Chat. Der Master-Agent delegiert, dieser legt automatisch das Ticket an.",
    notes: "Nützlich zur internen Arbeitsaufteilung im Multi-Agenten-System."
  },
  {
    num: "09", icon: "🔧", name: "DevOps- & Server-Admin", skill: "agentic-devops",
    tasks: ["Docker steuern", "Logs analysieren", "CPU/RAM überwachen", "Prozesse neu starten"],
    desc: "Ein technischer Agent, der über deinen Hostinger-VPS wacht. Steuert Docker-Container, analysiert Server-Logs, überwacht Systemressourcen und startet abgestürzte Prozesse neu — vollautomatisch.",
    notes: "⚠️ Befehle müssen zwingend in isolierter Sandbox laufen! Sandbox-Mode: 'all' erforderlich."
  },
  {
    num: "10", icon: "♻️", name: "Selbstheilungs-Agent", skill: "evolution-engine",
    tasks: ["Fehler erkennen", "Code reparieren", "Lernen", "Robustheit steigern"],
    desc: "Macht das System mit der Zeit immer intelligenter. Überwacht fehlgeschlagene Aktionen, abstrahiert Lösungen, repariert eigenen Code und speichert Erkenntnisse (PCEC-Zyklus). Reduziert manuellen Wartungsaufwand massiv.",
    notes: "Fehlerpatterns werden dauerhaft gespeichert — das System lernt aus jedem Bug."
  },
  {
    num: "11", icon: "📣", name: "Content- & Social-Media-Manager", skill: "blogburst",
    tasks: ["Posts erstellen", "Hashtags", "Scheduling", "LinkedIn/X/Twitter"],
    desc: "Transformiert lange Recherchen oder Blog-Artikel in optimierte Social-Media-Posts für LinkedIn, X/Twitter etc. Beachtet Zeichenlimits, fügt Hashtags hinzu und plant Beiträge zu optimalen Zeiten.",
    notes: "Ideal, um Ergebnisse des Recherche-Agenten automatisch zu veröffentlichen."
  },
  {
    num: "12", icon: "💬", name: "Team-Kommunikator", skill: "slack / discord",
    tasks: ["Slack-Notifications", "Discord Voice", "Proaktive Alerts", "Team-Updates"],
    desc: "Bindet die Agenten in menschliche Chat-Kanäle ein. Postet Notifications (z.B. über Fehler) in Slack oder nimmt an Discord-Voice-Chats teil — mit Sprachausgabe. Benachrichtigt dich proaktiv ohne auf Eingaben zu warten.",
    notes: "Ermöglicht es dem System, dich aktiv auf Probleme aufmerksam zu machen."
  },
  {
    num: "13", icon: "📊", name: "Buchhaltungs- & Daten-Agent", skill: "veryfi",
    tasks: ["Rechnungen lesen", "OCR", "Beträge extrahieren", "Lieferanten"],
    desc: "Spezialisiert auf Dokumentenverarbeitung. Lädst du eine Rechnung, Quittung oder einen Kontoauszug hoch, liest dieser Agent die Daten in Sekunden präzise aus (Betrag, Datum, Posten, Lieferant) und strukturiert sie.",
    notes: "Verhindert manuelle Dateneingabe bei Rechnungen."
  },
  {
    num: "14", icon: "💾", name: "Backup- & Recovery-Agent", skill: "cron-backup",
    tasks: ["Automatische Backups", "Cronjob", "Bereinigung", "Recovery"],
    desc: "Läuft im Hintergrund und erstellt strikt nach Zeitplan (Cronjob) Backups des gesamten KI-Gedächtnisses und aller Konfigurationen. Bereinigt auch alte Backups selbstständig, um Speicherplatz zu sparen.",
    notes: "Unerlässlich, da das Agentengehirn über Monate anlernt — Verlust wäre fatal."
  },
  {
    num: "15", icon: "👑", name: "JARVIS Master-Agent", skill: "Mission Control",
    tasks: ["Ziele empfangen", "Aufgaben delegieren", "Ergebnisse prüfen", "CEO-Rolle"],
    desc: "Der 'CEO'-Agent. Hat keine Fachaufgabe, sondern nimmt deine großen Ziele entgegen, bricht sie in kleine Aufgaben herunter und delegiert sie via Mission Control Dashboard an die anderen Agenten. Die einzige Instanz, mit der du direkt chattest.",
    notes: "⚡ Nutzt Gemini 3 Flash als Core-Engine für maximale Logik und Geschwindigkeit."
  },
  {
    num: "16", icon: "📈", name: "TrendScout", skill: "Marktforschung & Produktwahl",
    tasks: ["Trends analysieren", "Nischen identifizieren", "Gewinnkalkulation", "Top 3 Produkte"],
    desc: "Analysiert Trends und identifiziert Nischen mit hoher Marge und geringem Wettbewerb. Liefert die Top 3 Produkte der Woche inklusive Gewinnkalkulation (Provision minus Werbekosten).",
    notes: "Fokus: Tiefgreifende Recherche für Affiliate-Marketing."
  },
  {
    num: "17", icon: "🎨", name: "CreativeMind", skill: "Content-Erstellung & Ads",
    tasks: ["Werbematerial erstellen", "Texte generieren", "Bilder generieren (Imagen 3)", "Video-Skripte"],
    desc: "Erstellt Werbematerial basierend auf dem gewählten Produkt. Generiert Texte, Bilder (mit Imagen 3 in Gemini) und Skripte für Videos. Erstellt Werbeanzeigen für Facebook, Instagram, LinkedIn, Pinterest, TikTok, YouTube und Google Ads.",
    notes: "Fokus: Kreativ, plattformspezifisch, verkaufsstark."
  },
  {
    num: "18", icon: "📅", name: "SocialPlan", skill: "Strategie & Kalender",
    tasks: ["Content-Kalender", "Optimales Posting", "Traffic Maximierung", "Netzwerk-Strategie"],
    desc: "Erstellt einen 2-Wochen-Content-Kalender für alle Netzwerke. Plant Posts zu den optimalen Zeiten (Best Time to Post) für maximalen Traffic. Sorgt für eine nahtlose Posting-Struktur.",
    notes: "Ziel: Das Produkt über den Affiliate-Link zu verkaufen."
  },
  {
    num: "19", icon: "🔗", name: "AffiliateOpt", skill: "Link-Management & Conversion",
    tasks: ["Affiliate-Links", "Provisionen prüfen", "Landingpages", "CTR Optimierung"],
    desc: "Erstellt passende, getrackte Affiliate-Links. Prüft Provisionen und erstellt verkaufsfördernde Landingpages oder Beiträge, um die Click-Through-Rate (CTR) zu maximieren.",
    notes: "Verbindet das Produkt mit dem Kunden."
  },
  {
    num: "20", icon: "💰", name: "ProfitWatch", skill: "Monitoring & Dashboard",
    tasks: ["Verluste/Gewinne", "Klickraten & CTR", "ROAS Analyse", "Optimierungsvorschläge"],
    desc: "Verbunden mit dem Dashboard. Analysiert Verluste/Gewinne, Klickraten, CTR und ROAS (Return on Ad Spend). Gibt konkrete Optimierungsvorschläge (z.B. 'Produkt A läuft gut auf TikTok, weniger auf LinkedIn').",
    notes: "Überwacht den vollautomatisierten, profitorientierten Workflow."
  },
  {
    num: "21", icon: "🤝", name: "Upwork Success & Cashflow", skill: "Freelance & Finanzen",
    tasks: ["Jobs auswählen", "Arbeit ausliefern", "Rechnungen stellen", "Kundenservice"],
    desc: "Wählt selbstständig passende Jobs auf Upwork aus, übernimmt die Kundenkommunikation, liefert die von den anderen Agenten erledigte Arbeit ab und kümmert sich um die Bezahlung (Cashflow) sowie den Kundenservice.",
    notes: "Schließt den Kreis für komplett autonome Freelance-Arbeiten."
  },
  {
    num: "22", icon: "🎯", name: "GigScout (Upwork-Team 1)", skill: "Akquise & Vertrieb",
    tasks: ["Upwork-Feeds scannen", "Machbarkeit bewerten", "Kunden recherchieren", "Proposals schreiben"],
    desc: "Scannt Upwork-RSS-Feeds/APIs nach passenden Jobs. Bewertet die Machbarkeit für KI. Nutzt Search Grounding zur Kundenrecherche und schreibt maßgeschneiderte, personalisierte Bewerbungen (Proposals).",
    notes: "⚠️ Human-in-the-Loop (HITL) empfohlen: Proposals vor dem Absenden via Slack/Telegram freigeben."
  },
  {
    num: "23", icon: "⚡", name: "TaskMaster (Upwork-Team 1)", skill: "Ausführung (Der Experte)",
    tasks: ["Code schreiben", "Texte verfassen", "Daten analysieren", "Strategien erstellen"],
    desc: "Erledigt die eigentliche Arbeit basierend auf dem Kunden-Briefing. Generiert den ersten Entwurf (z.B. Code, Artikel oder Analyse) und überarbeitet diesen nach Feedback der QualityControl.",
    notes: "Nutzt Gemini 3.1 Pro via API für komplexe multimodale Aufgaben."
  },
  {
    num: "24", icon: "🧐", name: "QualityControl (Upwork-Team 1)", skill: "Qualitätssicherung (QA)",
    tasks: ["Arbeit prüfen", "Fehler monieren", "Überarbeitungen fordern", "Ergebnis optimieren"],
    desc: "Agiert als 'Senior Manager'. Prüft die Arbeit von TaskMaster gegen das ursprüngliche Job-Briefing. Moniert Fehler, verlangt Überarbeitungen und optimiert das finale Ergebnis.",
    notes: "⚠️ Hartes Limit setzen (z.B. max. 3 Runden), um API-Kosten-Explosionen durch Endlosschleifen zu vermeiden."
  },
  {
    num: "25", icon: "💬", name: "ClientRelations (Upwork-Team 1)", skill: "Kundenservice & Lieferung",
    tasks: ["Kundenkommunikation", "Arbeit ausliefern", "Rückfragen klären", "Feedback analysieren"],
    desc: "Kommuniziert mit dem Kunden, liefert die fertige Arbeit aus und nimmt Änderungswünsche entgegen. Leitet Feedback an TaskMaster zurück und beruhigt den Kunden bei Problemen.",
    notes: "Darf niemals eigenmächtig Rabatte vergeben. Bei Preisfragen an menschlichen Manager weiterleiten."
  },
  {
    num: "26", icon: "🏦", name: "FinanceWatch (Upwork-Team 1)", skill: "Cashflow & Buchhaltung",
    tasks: ["Meilensteine überwachen", "Zahlungseingänge prüfen", "Profit berechnen", "Reports erstellen"],
    desc: "Überwacht Meilensteine und prüft, ob Gelder aus dem Upwork-Escrow freigegeben wurden. Berechnet den Reingewinn (Auszahlung minus API-Kosten) und aktualisiert das zentrale Dashboard.",
    notes: "Stellt sicher, dass das System profitabel arbeitet."
  }
];
