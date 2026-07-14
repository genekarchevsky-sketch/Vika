class ItalyChaseAudioSynth {
    constructor() {
        this.ctx = null;
        this.initialized = false;
        
        // Channel Gains
        this.masterGain = null;
        this.musicGain = null;
        this.engineGain = null;
        this.sfxGain = null;
        
        // Sound state variables
        this.isPlaying = false;
        this.engineOscs = [];
        this.engineSubOscs = [];
        this.engineFilter = null;
        
        // Mandolin sequencer state
        this.nextNoteTime = 0.0;
        this.tempo = 135; // Cheerful tempo (BPM)
        this.beatDuration = 60.0 / this.tempo; // Duration of one quarter note (approx 0.44s)
        this.stepIndex = 0;
        this.timerId = null;
        
        // Chord progression for Italian Waltz (3/4 time)
        // Am (4 beats) -> Dm (4 beats) -> G (4 beats) -> C (4 beats) -> F (4 beats) -> E7 (4 beats)
        // Wait, waltz is 3 beats per measure.
        // Let's define measures:
        // Measure 0: Am, Measure 1: Am
        // Measure 2: Dm, Measure 3: Dm
        // Measure 4: G7, Measure 5: G7
        // Measure 6: C,  Measure 7: E7
        this.progression = [
            { bass: 110.00, chord: [220.00, 261.63, 329.63] }, // Am (Bass: A2, Chord: A3-C4-E4)
            { bass: 110.00, chord: [220.00, 261.63, 329.63] }, // Am
            { bass: 146.83, chord: [220.00, 293.66, 349.23] }, // Dm (Bass: D3, Chord: A3-D4-F4)
            { bass: 146.83, chord: [220.00, 293.66, 349.23] }, // Dm
            { bass: 97.99,  chord: [196.00, 246.94, 293.66, 349.23] }, // G7 (Bass: G2, Chord: G3-B3-D4-F4)
            { bass: 97.99,  chord: [196.00, 246.94, 293.66, 349.23] }, // G7
            { bass: 130.81, chord: [261.63, 329.63, 392.00] }, // C (Bass: C3, Chord: C4-E4-G4)
            { bass: 82.41,  chord: [246.94, 329.63, 415.30] }  // E7 (Bass: E2, Chord: B3-E4-G#4)
        ];
        
        // A simple happy melody to play over the chords (each element represents a note index or frequency)
        // Let's write notes in midi/freq
        // Measures:
        // Measure 0: A4 -> B4 -> C5
        // Measure 1: E5 (dotted half)
        // Measure 2: D5 -> C5 -> D5
        // Measure 3: F5 (dotted half)
        // Measure 4: B4 -> C5 -> D5
        // Measure 5: G5 -> F5 -> D5
        // Measure 6: C5 -> E5 -> C5
        // Measure 7: B4 (dotted half)
        this.melody = [
            [440.00, 493.88, 523.25], // M0: A4, B4, C5
            [659.25, 659.25, 659.25], // M1: E5 (tremolo!)
            [587.33, 523.25, 587.33], // M2: D5, C5, D5
            [698.46, 698.46, 698.46], // M3: F5 (tremolo!)
            [493.88, 523.25, 587.33], // M4: B4, C5, D5
            [783.99, 698.46, 587.33], // M5: G5, F5, D5
            [523.25, 659.25, 523.25], // M6: C5, E5, C5
            [493.88, 493.88, 493.88]  // M7: B4
        ];
    }
    
    init() {
        if (this.initialized) return;
        
        try {
            const AudioContextClass = window.AudioContext || window.webkitAudioContext;
            this.ctx = new AudioContextClass();
            
            // Create Gains
            this.masterGain = this.ctx.createGain();
            this.musicGain = this.ctx.createGain();
            this.engineGain = this.ctx.createGain();
            this.sfxGain = this.ctx.createGain();
            
            // Connect architecture
            this.musicGain.connect(this.masterGain);
            this.engineGain.connect(this.masterGain);
            this.sfxGain.connect(this.masterGain);
            this.masterGain.connect(this.ctx.destination);
            
            // Initial volumes
            this.masterGain.gain.setValueAtTime(0.8, this.ctx.currentTime);
            this.musicGain.gain.setValueAtTime(0.7, this.ctx.currentTime);
            this.engineGain.gain.setValueAtTime(0.0, this.ctx.currentTime); // Off until started
            this.sfxGain.gain.setValueAtTime(0.8, this.ctx.currentTime);
            
            this.setupEngine();
            this.initialized = true;
            console.log("Audio Synthesizer Initialized Successfully");
        } catch (e) {
            console.error("Failed to initialize AudioContext:", e);
        }
    }
    
    setupEngine() {
        if (!this.ctx) return;
        
        this.engineFilter = this.ctx.createBiquadFilter();
        this.engineFilter.type = 'lowpass';
        this.engineFilter.frequency.setValueAtTime(140, this.ctx.currentTime);
        this.engineFilter.Q.setValueAtTime(3.0, this.ctx.currentTime);
        this.engineFilter.connect(this.engineGain);
        
        // Chorus of 3 Vespas
        const detunes = [0, 1.8, -1.8]; // detuning in Hz for each scooter
        for (let i = 0; i < 3; i++) {
            const osc = this.ctx.createOscillator();
            const subOsc = this.ctx.createOscillator();
            
            osc.type = 'sawtooth';
            subOsc.type = 'triangle';
            
            const oscGain = this.ctx.createGain();
            const subGain = this.ctx.createGain();
            
            // Slightly different volumes for texture
            oscGain.gain.setValueAtTime(0.08, this.ctx.currentTime);
            subGain.gain.setValueAtTime(0.12, this.ctx.currentTime);
            
            osc.connect(oscGain);
            subOsc.connect(subGain);
            
            oscGain.connect(this.engineFilter);
            subGain.connect(this.engineFilter);
            
            // Frequencies + detunes
            osc.frequency.setValueAtTime(75 + detunes[i], this.ctx.currentTime);
            subOsc.frequency.setValueAtTime(37.5 + detunes[i]/2, this.ctx.currentTime);
            
            osc.start();
            subOsc.start();
            
            this.engineOscs.push(osc);
            this.engineSubOscs.push(subOsc);
        }
    }
    
    start() {
        if (!this.initialized) this.init();
        if (this.isPlaying) return;
        
        this.isPlaying = true;
        
        if (this.ctx && this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
        
        // Start engine audio hum by ramping gain
        const engineVolSetting = document.getElementById('volEngine') ? document.getElementById('volEngine').value / 100 : 0.6;
        this.engineGain.gain.setTargetAtTime(engineVolSetting * 0.4, this.ctx.currentTime, 0.1);
        
        // Start mandolin scheduler
        this.nextNoteTime = this.ctx.currentTime + 0.05;
        this.scheduler();
    }
    
    pause() {
        if (!this.isPlaying) return;
        this.isPlaying = false;
        
        if (this.timerId) {
            clearTimeout(this.timerId);
            this.timerId = null;
        }
        
        // Fade engine hum
        if (this.engineGain) {
            this.engineGain.gain.setTargetAtTime(0.0, this.ctx.currentTime, 0.15);
        }
    }
    
    setMusicVolume(vol) {
        if (!this.initialized) return;
        this.musicGain.gain.setTargetAtTime(vol * 0.7, this.ctx.currentTime, 0.05);
    }
    
    setEngineVolume(vol) {
        if (!this.initialized) return;
        if (this.isPlaying) {
            this.engineGain.gain.setTargetAtTime(vol * 0.4, this.ctx.currentTime, 0.05);
        }
    }
    
    setSfxVolume(vol) {
        if (!this.initialized) return;
        this.sfxGain.gain.setTargetAtTime(vol * 0.8, this.ctx.currentTime, 0.05);
    }
    
    // Scheduler loops ahead of time to schedule Web Audio events
    scheduler() {
        if (!this.isPlaying) return;
        
        while (this.nextNoteTime < this.ctx.currentTime + 0.1) {
            this.scheduleStep(this.stepIndex, this.nextNoteTime);
            this.advanceStep();
        }
        
        this.timerId = setTimeout(() => this.scheduler(), 30);
    }
    
    advanceStep() {
        this.stepIndex = (this.stepIndex + 1) % 24; // 8 measures of 3 beats (waltz) = 24 steps
        this.nextNoteTime += this.beatDuration;
    }
    
    scheduleStep(step, time) {
        const measure = Math.floor(step / 3) % this.progression.length;
        const beat = step % 3; // 0, 1, 2
        
        const currentChord = this.progression[measure];
        
        // 1. Play Bass Note on Beat 0 (Waltz: Pluck-chord-chord)
        if (beat === 0) {
            this.playMandolinPluck(currentChord.bass, 0.35, time, 0.4); // Longer decay for bass
        } 
        // 2. Play Chords on Beat 1 and 2
        else {
            currentChord.chord.forEach((freq, idx) => {
                // Stagger slightly (arpeggiate the strum)
                const strumDelay = idx * 0.015;
                this.playMandolinPluck(freq, 0.22, time + strumDelay, 0.25);
            });
        }
        
        // 3. Play Melody
        const measureMelody = this.melody[measure];
        if (measureMelody) {
            const noteFreq = measureMelody[beat];
            // Mandolin tremolo effect on long notes (beat 1 and 2 of measure 1 and 3)
            if ((measure === 1 || measure === 3) && beat > 0) {
                // Pluck rapidly! 4 quick plucks during the beat
                for (let i = 0; i < 4; i++) {
                    const tremoloTime = time + (i * this.beatDuration / 4);
                    this.playMandolinPluck(noteFreq, 0.12, tremoloTime, 0.2);
                }
            } else {
                this.playMandolinPluck(noteFreq, 0.25, time, 0.35);
            }
        }
    }
    
    playMandolinPluck(freq, decay, startTime, volume) {
        if (!this.ctx) return;
        
        // Mandolin double-string simulation (two detuned oscillators)
        const osc1 = this.ctx.createOscillator();
        const osc2 = this.ctx.createOscillator();
        const pluckGain = this.ctx.createGain();
        
        osc1.type = 'triangle';
        osc2.type = 'sine';
        
        // Double string detune
        osc1.frequency.setValueAtTime(freq, startTime);
        osc2.frequency.setValueAtTime(freq + 2.5, startTime);
        
        // Envelopes
        pluckGain.gain.setValueAtTime(0, startTime);
        pluckGain.gain.linearRampToValueAtTime(volume * 0.15, startTime + 0.005);
        pluckGain.gain.exponentialRampToValueAtTime(0.001, startTime + decay);
        
        osc1.connect(pluckGain);
        osc2.connect(pluckGain);
        pluckGain.connect(this.musicGain);
        
        osc1.start(startTime);
        osc2.start(startTime);
        
        osc1.stop(startTime + decay + 0.05);
        osc2.stop(startTime + decay + 0.05);
    }
    
    // Dynamically updates engine frequency based on the Vespa's motion in the scene
    updateEngineState(speedFraction, acceleration) {
        if (!this.initialized || !this.isPlaying) return;
        
        const now = this.ctx.currentTime;
        const targetPitch = 65 + (speedFraction * 90) + (acceleration * 25);
        
        const detunes = [0, 1.8, -1.8];
        for (let i = 0; i < 3; i++) {
            if (this.engineOscs[i]) {
                this.engineOscs[i].frequency.setTargetAtTime(targetPitch + detunes[i], now, 0.08);
            }
            if (this.engineSubOscs[i]) {
                this.engineSubOscs[i].frequency.setTargetAtTime((targetPitch * 0.5) + detunes[i]/2, now, 0.08);
            }
        }
        
        const targetFilter = 120 + (speedFraction * 350) + (acceleration * 100);
        this.engineFilter.frequency.setTargetAtTime(targetFilter, now, 0.1);
    }
    
    playSfx(type) {
        if (!this.initialized) return;
        
        const now = this.ctx.currentTime;
        
        switch(type) {
            case 'unwrap':
                this.playUnwrapSound(now);
                break;
            case 'pageflip':
                this.playPageFlipSound(now);
                break;
            case 'portal':
                this.playPortalSound(now);
                break;
            case 'splash':
                this.playSplashSound(now);
                break;
            case 'screech':
                this.playScreechSound(now);
                break;
            case 'bell':
                this.playBellSound(now);
                break;
            case 'cheer':
                this.playCheerSound(now);
                break;
        }
    }
    
    playPortalSound(time) {
        // Bright resonant chime for the golden coin!
        // We use three sine waves at high harmonic pitches (B5, E6, B6)
        const frequencies = [987.77, 1318.51, 1975.53]; 
        const gains = [0.15, 0.12, 0.08];
        
        frequencies.forEach((freq, idx) => {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, time);
            
            gain.gain.setValueAtTime(0, time);
            gain.gain.linearRampToValueAtTime(gains[idx], time + 0.005);
            // Long decay for ringing resonance
            gain.gain.exponentialRampToValueAtTime(0.0001, time + 1.5);
            
            osc.connect(gain);
            gain.connect(this.sfxGain);
            
            osc.start(time);
            osc.stop(time + 1.6);
        });
    }
    
    playPageFlipSound(time) {
        // Synthesizes a paper rustle / page turn swoosh sound using filtered white noise
        const bufferSize = this.ctx.sampleRate * 0.45; // 0.45s flip
        const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        
        for (let i = 0; i < bufferSize; i++) {
            data[i] = Math.random() * 2 - 1;
        }
        
        const noiseNode = this.ctx.createBufferSource();
        noiseNode.buffer = buffer;
        
        const filter = this.ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(1800, time);
        filter.Q.setValueAtTime(1.5, time);
        // Sweep filter down to simulate the air swoosh
        filter.frequency.exponentialRampToValueAtTime(350, time + 0.4);
        
        const gain = this.ctx.createGain();
        gain.gain.setValueAtTime(0, time);
        gain.gain.linearRampToValueAtTime(0.25, time + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, time + 0.45);
        
        noiseNode.connect(filter);
        filter.connect(gain);
        gain.connect(this.sfxGain);
        
        noiseNode.start(time);
        noiseNode.stop(time + 0.5);
    }
    
    playUnwrapSound(time) {
        // 1. Friction sweep (satin ribbon slides off) using bandpass filtered white noise
        const bufferSize = this.ctx.sampleRate * 0.8; // 0.8s slide
        const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            data[i] = Math.random() * 2 - 1;
        }
        
        const noiseNode = this.ctx.createBufferSource();
        noiseNode.buffer = buffer;
        
        const filter = this.ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(1000, time);
        filter.Q.setValueAtTime(1.0, time);
        filter.frequency.exponentialRampToValueAtTime(1800, time + 0.8);
        
        const noiseGain = this.ctx.createGain();
        noiseGain.gain.setValueAtTime(0, time);
        noiseGain.gain.linearRampToValueAtTime(0.18, time + 0.15);
        noiseGain.gain.exponentialRampToValueAtTime(0.001, time + 0.8);
        
        noiseNode.connect(filter);
        filter.connect(noiseGain);
        noiseGain.connect(this.sfxGain);
        
        noiseNode.start(time);
        noiseNode.stop(time + 0.85);
        
        // 2. Sparkling magic chime arpeggio (C5 -> E5 -> G5 -> C6)
        const notes = [523.25, 659.25, 783.99, 1046.50];
        notes.forEach((freq, idx) => {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, time + 0.3 + idx * 0.1);
            
            gain.gain.setValueAtTime(0, time + 0.3 + idx * 0.1);
            gain.gain.linearRampToValueAtTime(0.15, time + 0.3 + idx * 0.1 + 0.005);
            gain.gain.exponentialRampToValueAtTime(0.001, time + 0.3 + idx * 0.1 + 0.8);
            
            osc.connect(gain);
            gain.connect(this.sfxGain);
            
            osc.start(time + 0.3 + idx * 0.1);
            osc.stop(time + 0.3 + idx * 0.1 + 0.9);
        });
    }
    
    playSplashSound(time) {
        // Synthesize water splash using filtered noise
        const bufferSize = this.ctx.sampleRate * 0.6; // 0.6s splash
        const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        
        // Populate white noise
        for (let i = 0; i < bufferSize; i++) {
            data[i] = Math.random() * 2 - 1;
        }
        
        const noiseNode = this.ctx.createBufferSource();
        noiseNode.buffer = buffer;
        
        const filter = this.ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(600, time);
        filter.Q.setValueAtTime(2.0, time);
        // Sweep filter down to simulate falling water splash
        filter.frequency.exponentialRampToValueAtTime(150, time + 0.6);
        
        const gain = this.ctx.createGain();
        gain.gain.setValueAtTime(0.01, time);
        gain.gain.linearRampToValueAtTime(0.35, time + 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, time + 0.6);
        
        noiseNode.connect(filter);
        filter.connect(gain);
        gain.connect(this.sfxGain);
        
        noiseNode.start(time);
        noiseNode.stop(time + 0.65);
    }
    
    playScreechSound(time) {
        // Synthesize tire screech using high-pass filtered white noise
        const bufferSize = this.ctx.sampleRate * 0.7; // 0.7s screech
        const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        
        for (let i = 0; i < bufferSize; i++) {
            data[i] = Math.random() * 2 - 1;
        }
        
        const noiseNode = this.ctx.createBufferSource();
        noiseNode.buffer = buffer;
        
        const filter = this.ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(1400, time);
        filter.Q.setValueAtTime(8.0, time);
        
        const gain = this.ctx.createGain();
        gain.gain.setValueAtTime(0.01, time);
        gain.gain.linearRampToValueAtTime(0.12, time + 0.05);
        gain.gain.linearRampToValueAtTime(0.10, time + 0.5);
        gain.gain.exponentialRampToValueAtTime(0.001, time + 0.7);
        
        noiseNode.connect(filter);
        filter.connect(gain);
        gain.connect(this.sfxGain);
        
        noiseNode.start(time);
        noiseNode.stop(time + 0.75);
    }
    
    playBellSound(time) {
        // Double high-pitch chime (Gelato Bell!)
        const osc1 = this.ctx.createOscillator();
        const osc2 = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        
        osc1.type = 'sine';
        osc2.type = 'sine';
        
        osc1.frequency.setValueAtTime(1200, time);
        osc2.frequency.setValueAtTime(2250, time);
        
        gain.gain.setValueAtTime(0, time);
        gain.gain.linearRampToValueAtTime(0.2, time + 0.003);
        gain.gain.exponentialRampToValueAtTime(0.001, time + 0.8);
        
        osc1.connect(gain);
        osc2.connect(gain);
        gain.connect(this.sfxGain);
        
        osc1.start(time);
        osc2.start(time);
        
        osc1.stop(time + 0.9);
        osc2.stop(time + 0.9);
    }
    
    playCheerSound(time) {
        // High harmonic whistle chord for ending celebration
        const frequencies = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
        frequencies.forEach((freq, idx) => {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(freq, time + idx * 0.02);
            
            gain.gain.setValueAtTime(0, time + idx * 0.02);
            gain.gain.linearRampToValueAtTime(0.05, time + idx * 0.02 + 0.05);
            gain.gain.exponentialRampToValueAtTime(0.001, time + 1.2);
            
            osc.connect(gain);
            gain.connect(this.sfxGain);
            
            osc.start(time + idx * 0.02);
            osc.stop(time + 1.5);
        });
    }
}

// Bind to window for cross-module accessibility
window.ItalyChaseAudioSynth = ItalyChaseAudioSynth;
