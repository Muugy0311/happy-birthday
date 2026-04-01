const targetDate = new Date('2026-04-02T00:00:00+08:00');
const particles = document.getElementById('particles');
const birthdayBox = document.getElementById('birthdayBox');
const letterBox = document.getElementById('letterBox');
const surpriseBox = document.getElementById('surpriseBox');
const musicBtn = document.getElementById('musicBtn');

let audioCtx = null;
let isPlaying = false;
let activeOscillators = [];
let musicTimeout = null;

function updateCountdown(){
  const now = new Date();
  const diff = targetDate - now;

  if(diff <= 0){
    ['days','hours','minutes','seconds'].forEach(id => {
      document.getElementById(id).textContent = '00';
    });
    birthdayBox.classList.remove('hidden');
    burstParticles(24);
    return;
  }

  const total = Math.floor(diff / 1000);
  const days = Math.floor(total / 86400);
  const hours = Math.floor((total % 86400) / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;

  document.getElementById('days').textContent = String(days).padStart(2, '0');
  document.getElementById('hours').textContent = String(hours).padStart(2, '0');
  document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
  document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}

function makeSpark(){
  const el = document.createElement('div');
  el.className = 'spark';
  el.textContent = Math.random() > 0.5 ? '✦' : '♡';
  el.style.left = Math.random() * 100 + 'vw';
  el.style.bottom = '-30px';
  el.style.fontSize = (14 + Math.random() * 18) + 'px';
  el.style.animationDuration = (6 + Math.random() * 6) + 's';
  particles.appendChild(el);
  setTimeout(() => el.remove(), 13000);
}

function burstParticles(count=12){
  for(let i = 0; i < count; i++){
    setTimeout(makeSpark, i * 100);
  }
}

setInterval(makeSpark, 1200);

document.getElementById('openLetter').addEventListener('click', () => {
  letterBox.classList.toggle('hidden');
  if(!letterBox.classList.contains('hidden')){
    letterBox.scrollIntoView({behavior:'smooth', block:'start'});
    burstParticles(10);
  }
});

document.getElementById('openSurprise').addEventListener('click', () => {
  surpriseBox.classList.toggle('hidden');
  if(!surpriseBox.classList.contains('hidden')){
    surpriseBox.scrollIntoView({behavior:'smooth', block:'start'});
    burstParticles(10);
  }
});


function noteFrequency(note) {
  const map = {
    'C4': 261.63, 'D4': 293.66, 'E4': 329.63, 'F4': 349.23, 'G4': 392.00,
    'A4': 440.00, 'Bb4': 466.16, 'C5': 523.25
  };
  return map[note];
}

function playTone(freq, start, duration){
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = 'triangle';
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.linearRampToValueAtTime(0.12, start + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start(start);
  osc.stop(start + duration);
  activeOscillators.push(osc);
}

function stopMusic(){
  activeOscillators.forEach(osc => {
    try{ osc.stop(); }catch(e){}
  });
  activeOscillators = [];
  if(musicTimeout){
    clearTimeout(musicTimeout);
    musicTimeout = null;
  }
}

function playHappyBirthday(){
  if(!audioCtx){
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  const melody = [
    ['C4',0.34], ['C4',0.18], ['D4',0.5], ['C4',0.5], ['F4',0.5], ['E4',0.92],
    ['C4',0.34], ['C4',0.18], ['D4',0.5], ['C4',0.5], ['G4',0.5], ['F4',0.92],
    ['C4',0.34], ['C4',0.18], ['C5',0.5], ['A4',0.5], ['F4',0.5], ['E4',0.5], ['D4',0.92],
    ['Bb4',0.34], ['Bb4',0.18], ['A4',0.5], ['F4',0.5], ['G4',0.5], ['F4',1.02]
  ];
  let t = audioCtx.currentTime + 0.05;
  melody.forEach(([note, len]) => {
    playTone(noteFrequency(note), t, len);
    t += len;
  });
}

musicBtn.addEventListener('click', async () => {
  if(isPlaying){
    stopMusic();
    isPlaying = false;
    musicBtn.textContent = '🎵 Happy Birthday ая';
    return;
  }

  try{
    if(!audioCtx){
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if(audioCtx.state === 'suspended'){
      await audioCtx.resume();
    }
    playHappyBirthday();
    burstParticles(18);
    isPlaying = true;
    musicBtn.textContent = '⏸ Ая зогсоох';
    musicTimeout = setTimeout(() => {
      isPlaying = false;
      musicBtn.textContent = '🎵 Happy Birthday ая';
    }, 14000);
  }catch(e){
    alert('Browser дуу тоглуулах permission шаардаж магадгүй.');
  }
});

updateCountdown();
setInterval(updateCountdown, 1000);


const giftBoxBtn = document.getElementById('giftBoxBtn');
const giftReveal = document.getElementById('giftReveal');
if(giftBoxBtn && giftReveal){
  giftBoxBtn.addEventListener('click', () => {
    giftBoxBtn.classList.toggle('open');
    giftReveal.classList.toggle('hidden');
    if(!giftReveal.classList.contains('hidden')){
      burstParticles(14);
    }
  });
}

