// 1. Submarine Flashlight Cursor Effect
const spotlight = document.getElementById('spotlight');
if (spotlight) {
  window.addEventListener('mousemove', (e) => {
    spotlight.style.left = `${e.clientX}px`;
    spotlight.style.top = `${e.clientY}px`;
  });
}

// 2. Generate Rising Underwater Bubbles
const oceanStage = document.getElementById('oceanStage');
if (oceanStage) {
  for (let i = 0; i < 20; i++) {
    const bubble = document.createElement('div');
    bubble.classList.add('bubble');
    const size = Math.random() * 14 + 6;
    bubble.style.width = `${size}px`;
    bubble.style.height = `${size}px`;
    bubble.style.left = `${Math.random() * 100}%`;
    bubble.style.animationDuration = `${Math.random() * 8 + 6}s`;
    bubble.style.animationDelay = `${Math.random() * 5}s`;
    oceanStage.appendChild(bubble);
  }
}

// 3. Web Audio API Synthesized Ocean Waves (Zero MP3 Files Needed)
let audioCtx = null;
let waveNode = null;
let isPlayingAudio = false;
const audioToggle = document.getElementById('audioToggle');

if (audioToggle) {
  audioToggle.addEventListener('click', () => {
    if (!isPlayingAudio) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const bufferSize = 2 * audioCtx.sampleRate;
      const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      let lastOut = 0.0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        output[i] = (lastOut + 0.02 * white) / 1.02;
        lastOut = output[i];
        output[i] *= 0.25; // Gentle ocean rumble volume
      }

      waveNode = audioCtx.createBufferSource();
      waveNode.buffer = noiseBuffer;
      waveNode.loop = true;

      const filter = audioCtx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 320;

      waveNode.connect(filter);
      filter.connect(audioCtx.destination);
      waveNode.start(0);

      isPlayingAudio = true;
      audioToggle.textContent = '🔊 Ocean Audio ON';
      audioToggle.classList.add('playing');
    } else {
      if (waveNode) waveNode.stop();
      if (audioCtx) audioCtx.close();
      isPlayingAudio = false;
      audioToggle.textContent = '🔇 Ocean Audio';
      audioToggle.classList.remove('playing');
    }
  });
}

// 4. Filter Sea Creatures & Shells (creatures.html)
const tabBtns = document.querySelectorAll('.tab-btn');
const specimens = document.querySelectorAll('.specimen');

if (tabBtns.length > 0) {
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.type;
      specimens.forEach(card => {
        card.style.display = (filter === 'all' || card.dataset.type === filter) ? 'block' : 'none';
      });
    });
  });
}

// 5. Interactive Ocean Depth Simulator (explore.html)
const depthSlider = document.getElementById('depthSlider');
const depthBody = document.getElementById('depthBody');

if (depthSlider && depthBody) {
  depthSlider.addEventListener('input', () => {
    const depth = parseInt(depthSlider.value, 10);
    document.getElementById('depthReadout').textContent = `${depth} m`;

    const temp = Math.max(2, Math.round(24 - (depth / 4000) * 22));
    const atm = Math.round(1 + depth / 10);
    document.getElementById('tempReadout').textContent = `${temp} °C`;
    document.getElementById('pressureReadout').textContent = `${atm} ATM`;

    const zoneName = document.getElementById('zoneName');
    const sonarNote = document.getElementById('sonarNote');

    if (depth <= 200) {
      depthBody.style.background = 'linear-gradient(180deg, #0e7490 0%, #083344 60%, #041c32 100%)';
      zoneName.textContent = 'Sunlight Zone';
      sonarNote.textContent = '☀️ Bright turquoise waters filled with coral reefs, clownfish, and sunlit sea shells.';
    } else if (depth <= 1000) {
      depthBody.style.background = 'linear-gradient(180deg, #083344 0%, #041c32 60%, #020b16 100%)';
      zoneName.textContent = 'Twilight Zone';
      sonarNote.textContent = '🌊 Fading sapphire light—silver fish and sea turtles glide through cool currents.';
    } else {
      depthBody.style.background = 'linear-gradient(180deg, #031120 0%, #020813 60%, #00040a 100%)';
      zoneName.textContent = 'Midnight Abyss';
      sonarNote.textContent = '🪼 Pitch-black abyssal depths illuminated by bioluminescent jellyfish and neon squid.';
    }
  });
}

// 6. Conservation Pledge Wall with localStorage (conservation.html)
const pledgeForm = document.getElementById('pledgeForm');
const pledgeList = document.getElementById('pledgeList');
const pledgeCount = document.getElementById('pledgeCount');

if (pledgeForm && pledgeList) {
  const defaultPledges = [
    { name: 'Aarav K.', action: 'Zero single-use plastics at beaches' },
    { name: 'Meera S.', action: 'Leave live shells & coral undisturbed' },
    { name: 'Rohan V.', action: 'Join a campus coastal clean-up drive' }
  ];

  let savedPledges = JSON.parse(localStorage.getItem('oceanPledges')) || defaultPledges;

  function renderPledges() {
    pledgeList.innerHTML = '';
    savedPledges.forEach(item => {
      const li = document.createElement('li');
      li.innerHTML = `<strong>🐚 ${item.name}</strong> — ${item.action}`;
      pledgeList.appendChild(li);
    });
    pledgeCount.textContent = savedPledges.length;
  }

  pledgeForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameInput = document.getElementById('guardianName');
    const actionInput = document.getElementById('pledgeAction');

    savedPledges.unshift({
      name: nameInput.value.trim(),
      action: actionInput.value
    });

    localStorage.setItem('oceanPledges', JSON.stringify(savedPledges));
    nameInput.value = '';
    renderPledges();
  });

  renderPledges();
}
