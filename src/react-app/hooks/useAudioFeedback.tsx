import { useCallback, useRef } from 'react';

type SoundType = 'scan' | 'success' | 'warning' | 'error' | 'complete';

// Web Audio API sound generation
class AudioFeedback {
  private audioContext: AudioContext | null = null;

  private getAudioContext(): AudioContext {
    if (!this.audioContext) {
      this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    return this.audioContext;
  }

  private playTone(frequency: number, duration: number, type: OscillatorType = 'sine', delay = 0) {
    const ctx = this.getAudioContext();
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.frequency.value = frequency;
    oscillator.type = type;

    // Envelope for smoother sound
    const now = ctx.currentTime + delay;
    gainNode.gain.setValueAtTime(0, now);
    gainNode.gain.linearRampToValueAtTime(0.3, now + 0.01);
    gainNode.gain.exponentialRampToValueAtTime(0.01, now + duration);

    oscillator.start(now);
    oscillator.stop(now + duration);
  }

  playScanSound() {
    // Futuristic scanning sound - ascending frequencies
    const frequencies = [440, 554, 659, 784];
    frequencies.forEach((freq, index) => {
      this.playTone(freq, 0.15, 'sine', index * 0.08);
    });
  }

  playSuccessSound() {
    // Major chord - C major (C, E, G)
    this.playTone(523.25, 0.3, 'sine', 0);    // C5
    this.playTone(659.25, 0.3, 'sine', 0.05); // E5
    this.playTone(783.99, 0.4, 'sine', 0.1);  // G5
  }

  playWarningSound() {
    // Alert tone - two quick beeps
    this.playTone(800, 0.15, 'square', 0);
    this.playTone(800, 0.15, 'square', 0.2);
  }

  playErrorSound() {
    // Descending sequence - error indication
    this.playTone(600, 0.2, 'sawtooth', 0);
    this.playTone(500, 0.2, 'sawtooth', 0.15);
    this.playTone(400, 0.3, 'sawtooth', 0.3);
  }

  playCompleteSound() {
    // Completion chime - triumphant sequence
    this.playTone(523.25, 0.2, 'sine', 0);    // C5
    this.playTone(659.25, 0.2, 'sine', 0.15); // E5
    this.playTone(783.99, 0.2, 'sine', 0.3);  // G5
    this.playTone(1046.50, 0.4, 'sine', 0.45); // C6
  }
}

export function useAudioFeedback() {
  const audioRef = useRef<AudioFeedback | null>(null);

  if (!audioRef.current) {
    audioRef.current = new AudioFeedback();
  }

  const playSound = useCallback((type: SoundType) => {
    if (!audioRef.current) return;

    try {
      switch (type) {
        case 'scan':
          audioRef.current.playScanSound();
          break;
        case 'success':
          audioRef.current.playSuccessSound();
          break;
        case 'warning':
          audioRef.current.playWarningSound();
          break;
        case 'error':
          audioRef.current.playErrorSound();
          break;
        case 'complete':
          audioRef.current.playCompleteSound();
          break;
      }
    } catch (error) {
      console.warn('Audio playback failed:', error);
    }
  }, []);

  return { playSound };
}
