export function playChime() {
  const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
  
  // Create a pleasant, bell-like sound using two oscillators
  const playTone = (freq: number, startTime: number, duration: number) => {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, startTime);
    
    gain.gain.setValueAtTime(0, startTime);
    gain.gain.linearRampToValueAtTime(0.2, startTime + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
    
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    
    osc.start(startTime);
    osc.stop(startTime + duration);
  };

  const now = audioCtx.currentTime;
  playTone(880, now, 1.5); // A5
  playTone(1108.73, now + 0.1, 1.5); // C#6
}
