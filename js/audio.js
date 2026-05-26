/* ===========================================
   红柳社团 · 民族乐器音频合成器
   使用 Web Audio API 实时合成乐器音色
   无需音频文件，离线可用
   =========================================== */

class InstrumentSynth {
    constructor() {
        this.ctx = null;
        this.currentSource = null;
        this.currentGain = null;
        this.timers = [];
    }

    initContext() {
        if (!this.ctx) {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            this.ctx = new AudioContext();
        }
        if (this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
        return this.ctx;
    }

    stop() {
        this.timers.forEach(t => clearTimeout(t));
        this.timers = [];
        if (this.currentGain) {
            try {
                const now = this.ctx.currentTime;
                this.currentGain.gain.cancelScheduledValues(now);
                this.currentGain.gain.setValueAtTime(this.currentGain.gain.value, now);
                this.currentGain.gain.linearRampToValueAtTime(0, now + 0.05);
            } catch (e) {}
        }
    }

    /* 弹拨乐器：模拟冬不拉/都塔尔/扎木聂/热瓦普 */
    playPluck(config) {
        const ctx = this.initContext();
        const { freq, dur, type } = config;
        const now = ctx.currentTime;

        // 主基频
        this.playPluckNote(freq, now, dur, type, 0.35);
        // 五度泛音
        this.timers.push(setTimeout(() => {
            this.playPluckNote(freq * 1.5, ctx.currentTime, dur * 0.8, type, 0.2);
        }, 200));
        // 八度
        this.timers.push(setTimeout(() => {
            this.playPluckNote(freq * 2, ctx.currentTime, dur * 0.6, type, 0.15);
        }, 400));
        // 旋律装饰
        const melody = [1, 1.125, 1.25, 1.5, 1.25, 1.125, 1];
        melody.forEach((ratio, i) => {
            this.timers.push(setTimeout(() => {
                this.playPluckNote(freq * ratio, ctx.currentTime, 0.6, type, 0.18);
            }, 700 + i * 150));
        });
    }

    playPluckNote(freq, when, dur, type, vol) {
        const ctx = this.ctx;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const filter = ctx.createBiquadFilter();

        osc.type = type;
        osc.frequency.value = freq;

        filter.type = 'lowpass';
        filter.frequency.value = freq * 6;
        filter.Q.value = 2;

        // 拨弦包络：快速起音 → 衰减
        gain.gain.setValueAtTime(0, when);
        gain.gain.linearRampToValueAtTime(vol, when + 0.005);
        gain.gain.exponentialRampToValueAtTime(0.001, when + dur);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);

        osc.start(when);
        osc.stop(when + dur);
        this.currentGain = gain;
    }

    /* 拉弦乐器：模拟马头琴 */
    playBow(config) {
        const ctx = this.initContext();
        const { freq, dur, type } = config;
        const now = ctx.currentTime;

        // 旋律：草原长调
        const notes = [
            { f: freq, t: 0, d: 1.0 },
            { f: freq * 1.125, t: 1.0, d: 0.8 },
            { f: freq * 1.25, t: 1.8, d: 1.2 },
            { f: freq * 1.5, t: 3.0, d: 1.5 },
            { f: freq * 1.25, t: 4.5, d: 1.0 },
            { f: freq, t: 5.5, d: 1.5 }
        ];

        notes.forEach(n => {
            this.timers.push(setTimeout(() => {
                this.playBowNote(n.f, ctx.currentTime, n.d, type);
            }, n.t * 400));
        });
    }

    playBowNote(freq, when, dur, type) {
        const ctx = this.ctx;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        const filter = ctx.createBiquadFilter();

        osc.type = type;
        osc.frequency.value = freq;

        // Vibrato
        lfo.frequency.value = 5.5;
        lfoGain.gain.value = freq * 0.015;
        lfo.connect(lfoGain);
        lfoGain.connect(osc.frequency);

        filter.type = 'lowpass';
        filter.frequency.value = freq * 8;
        filter.Q.value = 1.5;

        // 拉弦包络：缓起 → 持续 → 缓收
        gain.gain.setValueAtTime(0, when);
        gain.gain.linearRampToValueAtTime(0.3, when + 0.15);
        gain.gain.setValueAtTime(0.28, when + dur - 0.2);
        gain.gain.linearRampToValueAtTime(0, when + dur);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);

        osc.start(when);
        osc.stop(when + dur);
        lfo.start(when);
        lfo.stop(when + dur);
        this.currentGain = gain;
    }

    /* 吹奏乐器：模拟葫芦丝/口弦 */
    playFlute(config) {
        const ctx = this.initContext();
        const { freq, dur, type } = config;
        const now = ctx.currentTime;

        // 葫芦丝旋律：傣家小调
        const notes = [
            { f: freq, t: 0, d: 0.5 },
            { f: freq * 1.122, t: 0.5, d: 0.4 },
            { f: freq * 1.26, t: 0.9, d: 0.6 },
            { f: freq * 1.5, t: 1.5, d: 1.0 },
            { f: freq * 1.26, t: 2.5, d: 0.6 },
            { f: freq * 1.122, t: 3.1, d: 0.5 },
            { f: freq, t: 3.6, d: 1.4 }
        ];

        notes.forEach(n => {
            this.timers.push(setTimeout(() => {
                this.playFluteNote(n.f, ctx.currentTime, n.d, type);
            }, n.t * 400));
        });
    }

    playFluteNote(freq, when, dur, type) {
        const ctx = this.ctx;
        const osc = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const gain = ctx.createGain();
        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.value = freq;
        osc2.type = 'sine';
        osc2.frequency.value = freq * 2;
        osc2.detune.value = 5;

        lfo.frequency.value = 6;
        lfoGain.gain.value = freq * 0.012;
        lfo.connect(lfoGain);
        lfoGain.connect(osc.frequency);

        const osc2Gain = ctx.createGain();
        osc2Gain.gain.value = 0.15;

        gain.gain.setValueAtTime(0, when);
        gain.gain.linearRampToValueAtTime(0.32, when + 0.1);
        gain.gain.setValueAtTime(0.3, when + dur - 0.15);
        gain.gain.linearRampToValueAtTime(0, when + dur);

        osc.connect(gain);
        osc2.connect(osc2Gain);
        osc2Gain.connect(gain);
        gain.connect(ctx.destination);

        osc.start(when); osc.stop(when + dur);
        osc2.start(when); osc2.stop(when + dur);
        lfo.start(when); lfo.stop(when + dur);
        this.currentGain = gain;
    }

    /* 簧管乐器：模拟芦笙（多管和声） */
    playReed(config) {
        const ctx = this.initContext();
        const { freq, dur, type } = config;

        const chords = [
            { freqs: [freq, freq * 1.25, freq * 1.5], t: 0, d: 1.0 },
            { freqs: [freq * 1.122, freq * 1.4, freq * 1.68], t: 1.0, d: 1.0 },
            { freqs: [freq * 1.25, freq * 1.5, freq * 1.875], t: 2.0, d: 1.2 },
            { freqs: [freq, freq * 1.25, freq * 1.5], t: 3.2, d: 1.5 }
        ];

        chords.forEach(c => {
            this.timers.push(setTimeout(() => {
                c.freqs.forEach(f => this.playReedNote(f, ctx.currentTime, c.d, type));
            }, c.t * 400));
        });
    }

    playReedNote(freq, when, dur, type) {
        const ctx = this.ctx;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const filter = ctx.createBiquadFilter();

        osc.type = type;
        osc.frequency.value = freq;

        filter.type = 'bandpass';
        filter.frequency.value = freq * 2;
        filter.Q.value = 3;

        gain.gain.setValueAtTime(0, when);
        gain.gain.linearRampToValueAtTime(0.18, when + 0.05);
        gain.gain.setValueAtTime(0.16, when + dur - 0.2);
        gain.gain.linearRampToValueAtTime(0, when + dur);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);

        osc.start(when);
        osc.stop(when + dur);
        this.currentGain = gain;
    }

    /* 主入口：根据乐器配置选择合成方式 */
    play(instrumentName, soundConfig) {
        this.stop();

        // 根据乐器名称分发
        const lowName = instrumentName;
        if (lowName === '马头琴') {
            this.playBow(soundConfig);
        } else if (lowName === '葫芦丝' || lowName === '口弦') {
            this.playFlute(soundConfig);
        } else if (lowName === '芦笙') {
            this.playReed(soundConfig);
        } else {
            // 弹拨类：冬不拉、都塔尔、扎木聂、热瓦普
            this.playPluck(soundConfig);
        }
    }
}

const synth = new InstrumentSynth();
