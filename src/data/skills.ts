export const builtInSkills = [
  {
    name: "1password",
    icon: "🔐",
    desc: "Set up and use 1Password CLI (op). Use when installing the CLI, enabling desktop app integration, signing in (single or multi-account), or reading/injecting/running secrets via op.",
    source: "openclaw-bundled",
    status: "eligible"
  },
  {
    name: "apple-notes",
    icon: "📝",
    desc: "Manage Apple Notes via the `memo` CLI on macOS (create, view, edit, delete, search, move, and export notes).",
    source: "openclaw-bundled",
    status: "blocked",
    missing: "bin:memo, os:darwin"
  },
  {
    name: "apple-reminders",
    icon: "⏰",
    desc: "Manage Apple Reminders via remindctl CLI (list, add, edit, complete, delete). Supports lists, date filters, and JSON/plain output.",
    source: "openclaw-bundled",
    status: "blocked",
    missing: "bin:remindctl, os:darwin"
  },
  {
    name: "bear-notes",
    icon: "🐻",
    desc: "Create, search, and manage Bear notes via grizzly CLI.",
    source: "openclaw-bundled",
    status: "blocked",
    missing: "bin:grizzly, os:darwin"
  },
  {
    name: "blogwatcher",
    icon: "📰",
    desc: "Monitor blogs and RSS/Atom feeds for updates using the blogwatcher CLI.",
    source: "openclaw-bundled",
    status: "eligible"
  },
  {
    name: "blucli",
    icon: "🫐",
    desc: "BluOS CLI (blu) for discovery, playback, grouping, and volume.",
    source: "openclaw-bundled",
    status: "blocked",
    missing: "bin:blu"
  },
  {
    name: "bluebubbles",
    icon: "🫧",
    desc: "Use when you need to send or manage iMessages via BlueBubbles (recommended iMessage integration).",
    source: "openclaw-bundled",
    status: "blocked",
    missing: "config:channels.bluebubbles"
  },
  {
    name: "camsnap",
    icon: "📸",
    desc: "Capture frames or clips from RTSP/ONVIF cameras.",
    source: "openclaw-bundled",
    status: "blocked",
    missing: "bin:camsnap"
  },
  {
    name: "clawhub",
    icon: "📦",
    desc: "Use the ClawHub CLI to search, install, update, and publish agent skills from clawhub.com.",
    source: "openclaw-bundled",
    status: "eligible"
  },
  {
    name: "coding-agent",
    icon: "🧩",
    desc: "Delegate coding tasks to Codex, Claude Code, or Pi agents via background process.",
    source: "openclaw-bundled",
    status: "blocked"
  },
  {
    name: "discord",
    icon: "🎮",
    desc: "Discord ops via the message tool (channel=discord).",
    source: "openclaw-bundled",
    status: "blocked",
    missing: "config:channels.discord.token"
  },
  {
    name: "eightctl",
    icon: "🎛️",
    desc: "Control Eight Sleep pods (status, temperature, alarms, schedules).",
    source: "openclaw-bundled",
    status: "blocked",
    missing: "bin:eightctl"
  },
  {
    name: "gemini",
    icon: "♊️",
    desc: "Gemini CLI for one-shot Q&A, summaries, and generation.",
    source: "openclaw-bundled",
    status: "blocked",
    missing: "bin:gemini"
  },
  {
    name: "gh-issues",
    icon: "🐙",
    desc: "Fetch GitHub issues, spawn sub-agents to implement fixes and open PRs, then monitor and address PR review comments.",
    source: "openclaw-bundled",
    status: "eligible"
  },
  {
    name: "gifgrep",
    icon: "🧲",
    desc: "Search GIF providers with CLI/TUI, download results, and extract stills/sheets.",
    source: "openclaw-bundled",
    status: "eligible"
  },
  {
    name: "github",
    icon: "🐙",
    desc: "GitHub operations via `gh` CLI: issues, PRs, CI runs, code review, API queries.",
    source: "openclaw-bundled",
    status: "eligible"
  },
  {
    name: "gog",
    icon: "🎮",
    desc: "Google Workspace CLI for Gmail, Calendar, Drive, Contacts, Sheets, and Docs.",
    source: "openclaw-bundled",
    status: "eligible"
  },
  {
    name: "goplaces",
    icon: "📍",
    desc: "Query Google Places API (New) via the goplaces CLI for text search, place details, resolve, and reviews.",
    source: "openclaw-bundled",
    status: "blocked",
    missing: "env:GOOGLE_PLACES_API_KEY"
  },
  {
    name: "healthcheck",
    icon: "🛡️",
    desc: "Host security hardening and risk-tolerance configuration for OpenClaw deployments.",
    source: "openclaw-bundled",
    status: "eligible"
  },
  {
    name: "himalaya",
    icon: "📧",
    desc: "CLI to manage emails via IMAP/SMTP.",
    source: "openclaw-bundled",
    status: "blocked",
    missing: "bin:himalaya"
  },
  {
    name: "imsg",
    icon: "📨",
    desc: "iMessage/SMS CLI for listing chats, history, and sending messages via Messages.app.",
    source: "openclaw-bundled",
    status: "blocked",
    missing: "bin:imsg, os:darwin"
  },
  {
    name: "mcporter",
    icon: "📦",
    desc: "Use the mcporter CLI to list, configure, auth, and call MCP servers/tools directly (HTTP or stdio).",
    source: "openclaw-bundled",
    status: "eligible"
  },
  {
    name: "model-usage",
    icon: "📊",
    desc: "Use CodexBar CLI local cost usage to summarize per-model usage for Codex or Claude.",
    source: "openclaw-bundled",
    status: "blocked",
    missing: "bin:codexbar, os:darwin"
  },
  {
    name: "nano-banana-pro",
    icon: "🍌",
    desc: "Generate or edit images via Gemini 3 Pro Image (Nano Banana Pro).",
    source: "openclaw-bundled",
    status: "blocked",
    missing: "bin:uv, env:GEMINI_API_KEY"
  },
  {
    name: "nano-pdf",
    icon: "📄",
    desc: "Edit PDFs with natural-language instructions using the nano-pdf CLI.",
    source: "openclaw-bundled",
    status: "blocked",
    missing: "bin:nano-pdf"
  },
  {
    name: "notion",
    icon: "📝",
    desc: "Notion API for creating and managing pages, databases, and blocks.",
    source: "openclaw-bundled",
    status: "blocked",
    missing: "env:NOTION_API_KEY"
  },
  {
    name: "obsidian",
    icon: "💎",
    desc: "Work with Obsidian vaults (plain Markdown notes) and automate via obsidian-cli.",
    source: "openclaw-bundled",
    status: "blocked",
    missing: "bin:obsidian-cli"
  },
  {
    name: "openai-image-gen",
    icon: "🖼️",
    desc: "Batch-generate images via OpenAI Images API. Random prompt sampler + `index.html` gallery.",
    source: "openclaw-bundled",
    status: "blocked",
    missing: "env:OPENAI_API_KEY"
  },
  {
    name: "openai-whisper",
    icon: "🎙️",
    desc: "Local speech-to-text with the Whisper CLI (no API key).",
    source: "openclaw-bundled",
    status: "blocked",
    missing: "bin:whisper"
  },
  {
    name: "openai-whisper-api",
    icon: "☁️",
    desc: "Transcribe audio via OpenAI Audio Transcriptions API (Whisper).",
    source: "openclaw-bundled",
    status: "blocked",
    missing: "env:OPENAI_API_KEY"
  },
  {
    name: "openhue",
    icon: "💡",
    desc: "Control Philips Hue lights and scenes via the OpenHue CLI.",
    source: "openclaw-bundled",
    status: "blocked",
    missing: "bin:openhue"
  },
  {
    name: "oracle",
    icon: "🧿",
    desc: "Best practices for using the oracle CLI (prompt + file bundling, engines, sessions, and file attachment patterns).",
    source: "openclaw-bundled",
    status: "blocked",
    missing: "bin:oracle"
  },
  {
    name: "ordercli",
    icon: "🛵",
    desc: "Foodora-only CLI for checking past orders and active order status (Deliveroo WIP).",
    source: "openclaw-bundled",
    status: "blocked",
    missing: "bin:ordercli"
  },
  {
    name: "peekaboo",
    icon: "👀",
    desc: "Capture and automate macOS UI with the Peekaboo CLI.",
    source: "openclaw-bundled",
    status: "blocked",
    missing: "bin:peekaboo, os:darwin"
  },
  {
    name: "sag",
    icon: "🗣️",
    desc: "ElevenLabs text-to-speech with mac-style say UX.",
    source: "openclaw-bundled",
    status: "blocked",
    missing: "bin:sag, env:ELEVENLABS_API_KEY"
  },
  {
    name: "session-logs",
    icon: "📜",
    desc: "Search and analyze your own session logs (older/parent conversations) using jq.",
    source: "openclaw-bundled",
    status: "eligible"
  },
  {
    name: "sherpa-onnx-tts",
    icon: "🗣️",
    desc: "Local text-to-speech via sherpa-onnx (offline, no cloud)",
    source: "openclaw-bundled",
    status: "blocked",
    missing: "env:SHERPA_ONNX_RUNTIME_DIR, env:SHERPA_ONNX_MODEL_DIR"
  },
  {
    name: "skill-creator",
    icon: "🛠️",
    desc: "Create or update AgentSkills. Use when designing, structuring, or packaging skills with scripts, references, and assets.",
    source: "openclaw-bundled",
    status: "eligible"
  },
  {
    name: "slack",
    icon: "💬",
    desc: "Use when you need to control Slack from OpenClaw via the slack tool.",
    source: "openclaw-bundled",
    status: "blocked",
    missing: "config:channels.slack"
  },
  {
    name: "songsee",
    icon: "🌊",
    desc: "Generate spectrograms and feature-panel visualizations from audio with the songsee CLI.",
    source: "openclaw-bundled",
    status: "blocked",
    missing: "bin:songsee"
  },
  {
    name: "sonoscli",
    icon: "🔊",
    desc: "Control Sonos speakers (discover/status/play/volume/group).",
    source: "openclaw-bundled",
    status: "blocked",
    missing: "bin:sonos"
  },
  {
    name: "spotify-player",
    icon: "🎵",
    desc: "Terminal Spotify playback/search via spogo (preferred) or spotify_player.",
    source: "openclaw-bundled",
    status: "blocked"
  },
  {
    name: "summarize",
    icon: "🧾",
    desc: "Summarize or extract text/transcripts from URLs, podcasts, and local files.",
    source: "openclaw-bundled",
    status: "eligible"
  },
  {
    name: "things-mac",
    icon: "✅",
    desc: "Manage Things 3 via the `things` CLI on macOS.",
    source: "openclaw-bundled",
    status: "blocked",
    missing: "bin:things, os:darwin"
  },
  {
    name: "tmux",
    icon: "🧵",
    desc: "Remote-control tmux sessions for interactive CLIs by sending keystrokes and scraping pane output.",
    source: "openclaw-bundled",
    status: "eligible"
  },
  {
    name: "trello",
    icon: "📋",
    desc: "Manage Trello boards, lists, and cards via the Trello REST API.",
    source: "openclaw-bundled",
    status: "blocked",
    missing: "env:TRELLO_API_KEY, env:TRELLO_TOKEN"
  },
  {
    name: "video-frames",
    icon: "🎞️",
    desc: "Extract frames or short clips from videos using ffmpeg.",
    source: "openclaw-bundled",
    status: "eligible"
  },
  {
    name: "voice-call",
    icon: "📞",
    desc: "Start voice calls via the OpenClaw voice-call plugin.",
    source: "openclaw-bundled",
    status: "blocked",
    missing: "config:plugins.entries.voice-call.enabled"
  },
  {
    name: "wacli",
    icon: "📱",
    desc: "Send WhatsApp messages to other people or search/sync WhatsApp history via the wacli CLI.",
    source: "openclaw-bundled",
    status: "blocked",
    missing: "bin:wacli"
  },
  {
    name: "weather",
    icon: "🌤️",
    desc: "Get current weather and forecasts via wttr.in or Open-Meteo.",
    source: "openclaw-bundled",
    status: "eligible"
  },
  {
    name: "xurl",
    icon: "𝕏",
    desc: "A CLI tool for making authenticated requests to the X (Twitter) API.",
    source: "openclaw-bundled",
    status: "eligible"
  }
];
