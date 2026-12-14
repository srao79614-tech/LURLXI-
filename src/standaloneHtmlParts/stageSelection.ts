/**
 * Stage Onboarding Sequence for Standalone LURL HTML
 * Stage 0: 3D Facet Hero Animation & Sign In
 * Stage 1: Gmail OTP Verification
 * Stage 2: Executive Track Selection
 */
export function getStageSelection(): string {
  return `  <!-- ==================== STAGE 0: HERO & 3D FACET ANIMATION ==================== -->
  <section id="hero-stage" class="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-20 text-center flex flex-col items-center">
    <div onclick="enterStep1()" class="logo-3d-wrap w-32 h-32 sm:w-44 sm:h-44 rounded-full border-4 border-[#d47a37] p-3 flex items-center justify-center bg-[#0e1118] shadow-[0_0_55px_rgba(212,122,55,0.45)] mb-8 cursor-pointer hover:scale-105 transition-all">
      <svg viewBox="0 0 200 200" class="w-full h-full drop-shadow-[0_0_15px_rgba(248,177,121,0.6)]">
        <circle cx="100" cy="100" r="90" fill="none" stroke="#d47a37" stroke-width="12" />
        <path d="M 54 50 C 40 85 45 130 82 142 C 105 150 120 135 125 110 C 130 85 115 65 95 65 C 75 65 68 85 72 108 C 76 130 92 145 120 145 C 148 145 158 115 156 85" fill="none" stroke="#f8b179" stroke-width="16" stroke-linecap="round"/>
      </svg>
    </div>

    <div class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#d47a37]/15 border border-[#d47a37]/35 text-[#f8b179] text-xs font-semibold mb-4">
      <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
      <span>Autonomous Executive Platform • Standalone Edition</span>
    </div>

    <h1 class="cinzel text-3xl sm:text-5xl md:text-6xl font-extrabold text-white mb-4 tracking-wide">
      LURL <span class="gold-text">EXECUTIVE CODEX</span>
    </h1>

    <p class="text-xs sm:text-sm md:text-base text-gray-300 max-w-2xl mx-auto mb-8 leading-relaxed font-normal">
      High-performance algorithmic trading terminal, Wyckoff accumulation blueprints, AI dropshipping systems, and enterprise venture architecture.
    </p>

    <div class="flex flex-col sm:flex-row items-center gap-3.5 w-full max-w-md justify-center">
      <button onclick="enterStep1()" class="w-full sm:w-auto px-8 py-3.5 rounded-2xl gold-gradient text-white text-sm font-bold shadow-[0_4px_25px_rgba(212,122,55,0.4)] hover:scale-105 active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-2">
        <span>Enter Terminal / Sign In</span>
        <span>→</span>
      </button>
      <button onclick="completeSelectionProcess('trading')" class="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-[#121622] hover:bg-[#1a2234] text-gray-300 hover:text-white border border-[#252c3d] text-sm font-semibold transition-all cursor-pointer">
        Direct Workspace
      </button>
    </div>
  </section>

  <!-- ==================== STAGE 1: GMAIL & OTP VERIFICATION ==================== -->
  <section id="verification-stage" class="relative z-10 max-w-lg mx-auto px-4 sm:px-6 py-12 sm:py-20 text-center flex flex-col items-center hidden w-full">
    <div class="w-16 h-16 rounded-2xl bg-[#141824] border border-[#d47a37]/50 flex items-center justify-center text-2xl mb-5 shadow-lg">
      🔐
    </div>

    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#d47a37]/15 border border-[#d47a37]/35 text-[#f8b179] text-xs font-semibold mb-3">
      <span>✦ Step 1: Verification</span>
    </div>

    <h2 class="cinzel text-2xl sm:text-3xl font-extrabold text-white mb-2">VERIFY EXECUTIVE GMAIL</h2>
    <p class="text-xs text-gray-400 mb-6 max-w-sm">
      Enter your executive Gmail address to receive your instant verification code.
    </p>

    <div class="w-full p-6 rounded-2xl bg-[#0e1118] border border-[#252c3d] shadow-2xl space-y-4 text-left">
      <div>
        <label class="block text-xs font-semibold text-gray-300 mb-1.5">Executive Gmail Address</label>
        <div class="flex gap-2">
          <input id="onboard-email-input" type="email" value="executive@lurl.vip" placeholder="executive@gmail.com" class="flex-1 px-3.5 py-2.5 rounded-xl bg-[#080a0f] border border-[#252c3d] text-white text-xs outline-none focus:border-[#d47a37]">
          <button onclick="sendOtpCode()" class="px-4 py-2.5 rounded-xl gold-gradient text-white text-xs font-bold shrink-0 cursor-pointer shadow-sm">
            Send OTP
          </button>
        </div>
      </div>

      <!-- Instant OTP Banner -->
      <div id="otp-alert-box" class="p-3 rounded-xl bg-gradient-to-r from-emerald-950/40 to-[#0e1624] border border-emerald-500/40 text-emerald-300 text-xs flex items-center justify-between">
        <div class="flex items-center gap-2">
          <span>✓</span>
          <span>Instant OTP Generated:</span>
          <strong id="active-otp-display" class="font-mono text-white text-sm bg-black/40 px-2 py-0.5 rounded border border-emerald-500/30">102938</strong>
        </div>
        <button onclick="fillOtpCode()" class="text-[11px] text-[#f8b179] font-bold hover:underline cursor-pointer">Auto-Fill</button>
      </div>

      <div>
        <label class="block text-xs font-semibold text-gray-300 mb-1.5">6-Digit Verification Code</label>
        <input id="onboard-otp-input" type="text" maxlength="6" placeholder="Enter 6-digit OTP" class="w-full px-3.5 py-2.5 rounded-xl bg-[#080a0f] border border-[#252c3d] text-white text-xs font-mono text-center tracking-widest outline-none focus:border-[#d47a37]">
      </div>

      <button onclick="verifyOtpAndProceed()" class="w-full py-3 rounded-xl gold-gradient text-white text-xs font-bold shadow-md hover:scale-[1.01] active:scale-[0.99] transition-all cursor-pointer">
        Verify & Proceed to Step 2 →
      </button>

      <div class="flex items-center justify-between pt-2 text-[11px] text-gray-400">
        <button onclick="backToWelcome()" class="hover:text-white cursor-pointer">← Back</button>
        <button onclick="proceedToTrackSelectionDirect()" class="text-[#f8b179] hover:underline cursor-pointer">Skip to Step 2</button>
      </div>
    </div>
  </section>

  <!-- ==================== STAGE 2: SELECTION PROCESS (TRACKS) ==================== -->
  <section id="selection-stage" class="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-16 text-center flex flex-col items-center hidden w-full">
    <div onclick="toggleSlidebar(true)" class="logo-3d-wrap w-24 h-24 sm:w-28 sm:h-28 rounded-full border-4 border-[#d47a37] p-2 flex items-center justify-center bg-[#0e1118] shadow-[0_0_35px_rgba(212,122,55,0.4)] mb-5 cursor-pointer hover:scale-105 transition-transform">
      <svg viewBox="0 0 200 200" class="w-full h-full">
        <circle cx="100" cy="100" r="90" fill="none" stroke="#d47a37" stroke-width="12" />
        <path d="M 54 50 C 40 85 45 130 82 142 C 105 150 120 135 125 110 C 130 85 115 65 95 65 C 75 65 68 85 72 108 C 76 130 92 145 120 145 C 148 145 158 115 156 85" fill="none" stroke="#f8b179" stroke-width="16" stroke-linecap="round"/>
      </svg>
    </div>

    <div class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#d47a37]/15 border border-[#d47a37]/35 text-[#f8b179] text-xs font-semibold mb-3">
      <span>✦ Step 2: Track Selection</span>
    </div>

    <h2 class="cinzel text-2xl sm:text-4xl md:text-5xl font-extrabold text-white mb-3">SELECT YOUR BUSINESS TRACK</h2>
    <p class="text-xs sm:text-sm text-gray-400 max-w-xl mx-auto mb-10 leading-relaxed">
      Choose your primary executive domain to begin. After your selection, the full platform, interactive Bitcoin demo terminal, autonomous AI advisor, codex directives, and navigation slidebar will unlock.
    </p>

    <!-- 4 Domain Selection Grid -->
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-5 w-full text-left max-w-4xl">
      <!-- 01: Trading -->
      <div onclick="completeSelectionProcess('trading')" class="group p-6 rounded-2xl bg-[#0e1118] border-2 border-[#252c3d] hover:border-[#d47a37] cursor-pointer transition-all duration-300 hover:scale-[1.02] shadow-lg relative overflow-hidden">
        <div class="flex items-center justify-between mb-3">
          <span class="text-xs font-mono text-[#f8b179] font-bold">01 // TRACK</span>
          <span class="text-2xl">📈</span>
        </div>
        <h3 class="cinzel text-xl font-bold text-white mb-2 group-hover:text-[#f8b179] transition-colors">Trading Core & Bitcoin</h3>
        <p class="text-xs text-gray-400 mb-4 leading-relaxed">Wyckoff accumulation, liquidity sweep mechanics, live candlestick simulation, and strict 1% risk management.</p>
        <div class="inline-flex items-center gap-1.5 text-xs font-bold text-[#f8b179] group-hover:translate-x-1 transition-transform">
          <span>Select Track & Unlock Platform</span>
          <span>→</span>
        </div>
      </div>

      <!-- 02: Dropshipping -->
      <div onclick="completeSelectionProcess('dropshipping')" class="group p-6 rounded-2xl bg-[#0e1118] border-2 border-[#252c3d] hover:border-[#d47a37] cursor-pointer transition-all duration-300 hover:scale-[1.02] shadow-lg relative overflow-hidden">
        <div class="flex items-center justify-between mb-3">
          <span class="text-xs font-mono text-[#f8b179] font-bold">02 // TRACK</span>
          <span class="text-2xl">⚡</span>
        </div>
        <h3 class="cinzel text-xl font-bold text-white mb-2 group-hover:text-[#f8b179] transition-colors">AI Dropshipping</h3>
        <p class="text-xs text-gray-400 mb-4 leading-relaxed">Algorithmic product vetting, 3-second viral TikTok hook scripts, and 48-hour automated ERP fulfillment chains.</p>
        <div class="inline-flex items-center gap-1.5 text-xs font-bold text-[#f8b179] group-hover:translate-x-1 transition-transform">
          <span>Select Track & Unlock Platform</span>
          <span>→</span>
        </div>
      </div>

      <!-- 03: E-Commerce -->
      <div onclick="completeSelectionProcess('ecommerce')" class="group p-6 rounded-2xl bg-[#0e1118] border-2 border-[#252c3d] hover:border-[#d47a37] cursor-pointer transition-all duration-300 hover:scale-[1.02] shadow-lg relative overflow-hidden">
        <div class="flex items-center justify-between mb-3">
          <span class="text-xs font-mono text-[#f8b179] font-bold">03 // TRACK</span>
          <span class="text-2xl">🛍️</span>
        </div>
        <h3 class="cinzel text-xl font-bold text-white mb-2 group-hover:text-[#f8b179] transition-colors">E-Commerce Architecture</h3>
        <p class="text-xs text-gray-400 mb-4 leading-relaxed">Direct-to-consumer brand equity, checkout conversion rate optimization, and 90-day LTV compounding workflows.</p>
        <div class="inline-flex items-center gap-1.5 text-xs font-bold text-[#f8b179] group-hover:translate-x-1 transition-transform">
          <span>Select Track & Unlock Platform</span>
          <span>→</span>
        </div>
      </div>

      <!-- 04: AI Startup -->
      <div onclick="completeSelectionProcess('startup')" class="group p-6 rounded-2xl bg-[#0e1118] border-2 border-[#252c3d] hover:border-[#d47a37] cursor-pointer transition-all duration-300 hover:scale-[1.02] shadow-lg relative overflow-hidden">
        <div class="flex items-center justify-between mb-3">
          <span class="text-xs font-mono text-[#f8b179] font-bold">04 // TRACK</span>
          <span class="text-2xl">🚀</span>
        </div>
        <h3 class="cinzel text-xl font-bold text-white mb-2 group-hover:text-[#f8b179] transition-colors">AI Startup Moats</h3>
        <p class="text-xs text-gray-400 mb-4 leading-relaxed">Proprietary vector embeddings, enterprise systems of record, ARR expansion velocity, and seed pitch architecture.</p>
        <div class="inline-flex items-center gap-1.5 text-xs font-bold text-[#f8b179] group-hover:translate-x-1 transition-transform">
          <span>Select Track & Unlock Platform</span>
          <span>→</span>
        </div>
      </div>
    </div>
  </section>`;
}

