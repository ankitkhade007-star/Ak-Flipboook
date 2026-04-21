/**
 * Audio / Text-to-Speech utilities
 */

export interface AudioOptions {
  rate?: number;
  pitch?: number;
  volume?: number;
  onBoundary?: (event: SpeechSynthesisEvent) => void;
  onEnd?: () => void;
  onStart?: () => void;
}

class AudioService {
  private synth: SpeechSynthesis | null = typeof window !== 'undefined' ? window.speechSynthesis : null;
  private currentUtterance: SpeechSynthesisUtterance | null = null;

  speak(text: string, options: AudioOptions = {}) {
    if (!this.synth) return;

    this.stop();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = options.rate || 1.0;
    utterance.pitch = options.pitch || 1.0;
    utterance.volume = options.volume || 1.0;

    if (options.onBoundary) utterance.onboundary = options.onBoundary;
    if (options.onEnd) utterance.onend = options.onEnd;
    if (options.onStart) utterance.onstart = options.onStart;

    this.currentUtterance = utterance;
    this.synth.speak(utterance);
  }

  pause() {
    this.synth?.pause();
  }

  resume() {
    this.synth?.resume();
  }

  stop() {
    this.synth?.cancel();
    this.currentUtterance = null;
  }

  get isSpeaking() {
    return this.synth?.speaking || false;
  }

  get isPaused() {
    return this.synth?.paused || false;
  }
}

export const audioService = new AudioService();
