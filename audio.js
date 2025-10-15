class AudioControl {
    constructor() {
        this.charge = document.getElementById('charge');
        this.flapSounds = [
            document.getElementById('flap1'),
            document.getElementById('flap2'),
            document.getElementById('flap3'),
            document.getElementById('flap4'),
            document.getElementById('flap5')
        ];
        this.win = document.getElementById('win');
        this.lose = document.getElementById('lose');
    }

    play(sound) {
        try {
            if (!sound) return;
            // Some browsers block play until user gesture; be defensive
            if (typeof sound.currentTime !== 'undefined') sound.currentTime = 0;
            if (typeof sound.play === 'function') sound.play().catch(() => {});
        } catch (e) {
            // swallow errors to avoid breaking game loop
            console.warn('Audio playback failed or element missing', e);
        }
    }
}
