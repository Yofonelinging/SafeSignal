/* ─── APP LOGIC ─── */

// ── Screen Router ──────────────────────────────────────────────
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const target = document.getElementById(id);
  if (target) {
    target.classList.add('active');
    target.scrollTop = 0;
  }
  if (id === 'screen-call') initCall();
}

// ── Toast ───────────────────────────────────────────────────────
function showToast(msg, duration = 3000) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), duration);
}

// ── Call State ──────────────────────────────────────────────────
let callActive = false;
let callTimer  = null;
let waveTimer  = null;
let waveCtx    = null;
let threatLevel = 0;
let muted = false;
let speakerOn = true;

const SCENARIOS = {
  safe: {
    threat: 8,
    signals: [
      { tag: 'Normal Tone', cls: 'safe' },
      { tag: 'Relaxed Pace', cls: 'safe' },
      { tag: 'No Keywords', cls: 'safe' },
    ],
    transcript: [
      '"Hey Mom, I\'m fine. Just heading home now."',
      '"Yeah the traffic is a bit heavy, should be there in 20 mins."',
      '"No need to worry, I\'ll call when I reach."',
    ],
    tierAlert: null,
  },
  caution: {
    threat: 55,
    signals: [
      { tag: 'Code Word Detected', cls: 'caution' },
      { tag: 'Elevated Pitch', cls: 'caution' },
      { tag: 'Tier 2 Trigger', cls: 'caution' },
    ],
    transcript: [
      '"Hey Mom… I think I left the stove on."',
      '"Yeah, maybe you should come by. The weather is strange today."',
      '"I\'m near the usual place. Call me back later."',
    ],
    tierAlert: { tier: 2, msg: '⚠️ Tier 2 Alert — Contacts Notified with Location' },
  },
  danger: {
    threat: 92,
    signals: [
      { tag: 'HIGH STRESS VOICE', cls: 'danger' },
      { tag: 'Emergency Keyword', cls: 'danger' },
      { tag: 'Rapid Speech', cls: 'danger' },
      { tag: 'SOS Triggered', cls: 'danger' },
    ],
    transcript: [
      '"Hey Mom, can you pick me up? I think I left my keys inside."',
      '"Come home soon — like right now."',
      '"I\'m at the usual stop…"',
    ],
    tierAlert: { tier: 3, msg: '🚨 TIER 3 EMERGENCY — Live Location Sent!' },
  },
};

function initCall() {
  callActive = true;
  threatLevel = 0;
  muted = false;
  speakerOn = true;
  document.getElementById('call-status-text').textContent = 'Connecting…';
  document.getElementById('threat-bar').style.width = '0%';
  document.getElementById('threat-pct').textContent = '0%';
  document.getElementById('signal-tags').innerHTML = '<span class="signal-tag neutral">Listening…</span>';
  document.getElementById('transcript').textContent = '';
  document.getElementById('alert-status').style.display = 'none';

  setTimeout(() => {
    document.getElementById('call-status-text').textContent = 'On call · AI monitoring active';
    startWaveform();
    animateThreatTo(0);
  }, 1200);
}

function endCall() {
  callActive = false;
  clearInterval(waveTimer);
  showScreen('screen-home');
  showToast('✅ Call ended — Post-call safety check sent to contacts');
}

// ── Waveform Canvas ──────────────────────────────────────────────
function startWaveform() {
  const canvas = document.getElementById('waveform-canvas');
  waveCtx = canvas.getContext('2d');
  let offset = 0;

  function drawWave() {
    const W = canvas.width, H = canvas.height;
    waveCtx.clearRect(0, 0, W, H);

    const amplitude = 4 + (threatLevel / 100) * 16;
    const freq = 0.04 + (threatLevel / 100) * 0.06;

    // Background wave
    waveCtx.beginPath();
    for (let x = 0; x <= W; x++) {
      const y = H / 2 + Math.sin(x * freq + offset) * amplitude * 0.5;
      x === 0 ? waveCtx.moveTo(x, y) : waveCtx.lineTo(x, y);
    }
    waveCtx.strokeStyle = 'rgba(45,212,191,0.2)';
    waveCtx.lineWidth = 1.5;
    waveCtx.stroke();

    // Main wave
    const grad = waveCtx.createLinearGradient(0, 0, W, 0);
    if (threatLevel < 40) {
      grad.addColorStop(0, '#2DD4BF'); grad.addColorStop(1, '#0D9488');
    } else if (threatLevel < 70) {
      grad.addColorStop(0, '#FBBF24'); grad.addColorStop(1, '#F59E0B');
    } else {
      grad.addColorStop(0, '#F43F5E'); grad.addColorStop(1, '#BE123C');
    }

    waveCtx.beginPath();
    for (let x = 0; x <= W; x++) {
      const noise = (Math.random() - 0.5) * (threatLevel / 10);
      const y = H / 2
        + Math.sin(x * freq + offset) * amplitude
        + Math.sin(x * freq * 2.5 + offset * 1.3) * (amplitude * 0.4)
        + noise;
      x === 0 ? waveCtx.moveTo(x, y) : waveCtx.lineTo(x, y);
    }
    waveCtx.strokeStyle = grad;
    waveCtx.lineWidth = 2;
    waveCtx.stroke();

    offset += 0.06;
  }

  clearInterval(waveTimer);
  waveTimer = setInterval(drawWave, 30);
}

// ── Threat Animator ──────────────────────────────────────────────
function animateThreatTo(target, duration = 1200) {
  const start = threatLevel;
  const startTime = performance.now();

  function step(now) {
    const p = Math.min((now - startTime) / duration, 1);
    const eased = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
    threatLevel = start + (target - start) * eased;

    document.getElementById('threat-bar').style.width = `${threatLevel}%`;
    document.getElementById('threat-pct').textContent = `${Math.round(threatLevel)}%`;

    // Update color of percentage text
    const pctEl = document.getElementById('threat-pct');
    if (threatLevel < 40)      pctEl.style.color = '#2DD4BF';
    else if (threatLevel < 70) pctEl.style.color = '#FBBF24';
    else                       pctEl.style.color = '#F43F5E';

    if (p < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

// ── Scenario Simulator ───────────────────────────────────────────
let transcriptTimer = null;

function simulateScenario(type) {
  if (!callActive) return;
  const s = SCENARIOS[type];
  clearTimeout(transcriptTimer);

  // Animate threat
  animateThreatTo(s.threat, 1500);

  // Update signals
  setTimeout(() => {
    const tagsEl = document.getElementById('signal-tags');
    tagsEl.innerHTML = '';
    s.signals.forEach((sig, i) => {
      setTimeout(() => {
        const span = document.createElement('span');
        span.className = `signal-tag ${sig.cls}`;
        span.textContent = sig.tag;
        tagsEl.appendChild(span);
      }, i * 200);
    });
  }, 400);

  // Animate transcript
  const transcriptEl = document.getElementById('transcript');
  transcriptEl.textContent = '';
  let lineIndex = 0;
  function typeNextLine() {
    if (lineIndex < s.transcript.length) {
      transcriptEl.textContent = s.transcript[lineIndex++];
      transcriptTimer = setTimeout(typeNextLine, 2200);
    }
  }
  setTimeout(typeNextLine, 600);

  // Show tier alert
  const alertEl = document.getElementById('alert-status');
  const alertText = document.getElementById('alert-text');
  if (s.tierAlert) {
    setTimeout(() => {
      alertText.textContent = s.tierAlert.msg;
      alertEl.style.display = 'flex';
      if (s.tierAlert.tier === 3) {
        setTimeout(triggerEmergency, 1500);
      }
    }, 2000);
  } else {
    alertEl.style.display = 'none';
  }

  showToast(`🔍 Simulating: ${type.charAt(0).toUpperCase() + type.slice(1)} scenario`);
}

// ── Emergency Flow ───────────────────────────────────────────────
let emergencyCountdown = null;

function triggerEmergency() {
  const overlay = document.getElementById('emergency-overlay');
  const now = new Date();
  document.getElementById('emergency-time').textContent =
    now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
  overlay.style.display = 'flex';

  let sec = 30;
  document.getElementById('cancel-sec').textContent = sec;
  clearInterval(emergencyCountdown);
  emergencyCountdown = setInterval(() => {
    sec--;
    document.getElementById('cancel-sec').textContent = sec;
    if (sec <= 0) {
      clearInterval(emergencyCountdown);
    }
  }, 1000);
}

function cancelEmergency() {
  document.getElementById('emergency-overlay').style.display = 'none';
  clearInterval(emergencyCountdown);
  showToast('✅ Alert cancelled — Contacts notified: False alarm');
  // Reset threat
  animateThreatTo(5, 800);
  document.getElementById('alert-status').style.display = 'none';
  document.getElementById('signal-tags').innerHTML = '<span class="signal-tag safe">Situation Clear</span>';
  document.getElementById('transcript').textContent = '"Everything is fine now."';
}

// ── Call Controls ────────────────────────────────────────────────
function toggleMute() {
  muted = !muted;
  const btn = document.getElementById('mute-btn');
  btn.style.background = muted ? 'rgba(244,63,94,0.25)' : 'rgba(255,255,255,0.08)';
  btn.style.border = muted ? '1px solid rgba(244,63,94,0.4)' : 'none';
  showToast(muted ? '🔇 Microphone muted' : '🎤 Microphone active');
}

function toggleSpeaker() {
  speakerOn = !speakerOn;
  showToast(speakerOn ? '🔊 Speaker on' : '🔈 Speaker off');
}

// ── Contacts ─────────────────────────────────────────────────────
function addContact() {
  const name = prompt('Enter contact name:');
  if (!name) return;
  const phone = prompt(`Enter ${name}'s phone number:`);
  if (!phone) return;

  const colors = [
    'linear-gradient(135deg,#F43F5E,#BE123C)',
    'linear-gradient(135deg,#2DD4BF,#0D9488)',
    'linear-gradient(135deg,#A78BFA,#7C3AED)',
    'linear-gradient(135deg,#FBBF24,#F59E0B)',
  ];
  const color = colors[Math.floor(Math.random() * colors.length)];
  const initial = name.charAt(0).toUpperCase();

  const card = document.createElement('div');
  card.className = 'contact-card';
  card.innerHTML = `
    <div class="contact-avatar" style="background:${color}">${initial}</div>
    <div class="contact-info">
      <div class="contact-name">${name}</div>
      <div class="contact-phone">${phone}</div>
    </div>
    <div class="contact-badges">
      <span class="tier-badge t1">T1</span>
    </div>
    <button class="contact-call-btn" onclick="quickCall('${name}')">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 8.81 19.79 19.79 0 0112 .16 2 2 0 0114 2.34v3a2 2 0 01-1.45 1.94 16 16 0 00-4.83 3.2 16 16 0 00-3.2 4.83A2 2 0 012.36 17"></path></svg>
    </button>
  `;
  document.getElementById('contacts-list').appendChild(card);
  showToast(`✅ ${name} added as trusted contact`);
}

function quickCall(name) {
  showToast(`📞 Initiating safe call with ${name}…`);
  setTimeout(() => showScreen('screen-call'), 500);
}

// ── Settings ─────────────────────────────────────────────────────
function toggleSetting(id) {
  const el = document.getElementById(id);
  el.classList.toggle('active');
  const on = el.classList.contains('active');
  const name = el.closest('.setting-row')?.querySelector('.setting-name')?.textContent || 'Setting';
  showToast(`${on ? '✅' : '⛔'} ${name} ${on ? 'enabled' : 'disabled'}`);
}

function selectModel(id) {
  document.querySelectorAll('.model-option').forEach(m => m.classList.remove('selected'));
  document.getElementById(id).classList.add('selected');
  const name = document.getElementById(id).querySelector('.model-name').textContent;
  showToast(`🤖 AI Model set to: ${name}`);
}

// ── Init ─────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  showScreen('screen-home');

  // Start animated waveform on home background (decorative)
  const homeCanvas = document.createElement('canvas');
  homeCanvas.style.cssText = 'position:fixed;bottom:0;left:0;width:100%;height:120px;pointer-events:none;z-index:1;opacity:0.4;';
  document.body.appendChild(homeCanvas);

  const ctx = homeCanvas.getContext('2d');
  let offset = 0;

  function drawHomeWave() {
    homeCanvas.width  = window.innerWidth;
    homeCanvas.height = 120;
    const W = homeCanvas.width, H = homeCanvas.height;
    ctx.clearRect(0, 0, W, H);

    ['#2DD4BF', '#F43F5E', '#A78BFA'].forEach((color, i) => {
      ctx.beginPath();
      const amp = 20 - i * 4, freq = 0.008 + i * 0.003;
      for (let x = 0; x <= W; x++) {
        const y = H / 2 + Math.sin(x * freq + offset + i * 1.5) * amp;
        x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.strokeStyle = color + '55';
      ctx.lineWidth = 2;
      ctx.stroke();
    });
    offset += 0.02;
    requestAnimationFrame(drawHomeWave);
  }
  drawHomeWave();
  window.addEventListener('resize', () => {
    homeCanvas.width = window.innerWidth;
  });
});
