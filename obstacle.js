class Obstacle {
    constructor(game, x) {
        this.game = game;
        this.x = x;
        this.y = Math.random() * (this.game.height - 200) + 50;
        // configurable visual size: baseSize * ratio * scale
        this.baseSize = 100; // change this to increase/decrease obstacle size
        this.scale = 1.0; // default scale (0.6 makes obstacles noticeably smaller)
        this.width = this.baseSize * this.game.ratio * this.scale;
        this.height = this.baseSize * this.game.ratio * this.scale;
        this.image = document.getElementById('smallGears');
        // sprite sheet frame info
        this.frameCount = 1;
        this.frameIndex = 0;
        if (this.image) {
            if (this.image.complete && this.image.naturalWidth > 0 && this.image.naturalHeight > 0) {
                // assume square frames (frame width = naturalHeight) or divide evenly
                const approxFrame = Math.max(1, Math.floor(this.image.naturalWidth / this.image.naturalHeight));
                this.frameCount = approxFrame;
                this.frameIndex = Math.floor(Math.random() * this.frameCount);
            } else {
                // compute when loaded
                this.image.addEventListener('load', () => {
                    const approxFrame = Math.max(1, Math.floor(this.image.naturalWidth / this.image.naturalHeight));
                    this.frameCount = approxFrame;
                    this.frameIndex = Math.floor(Math.random() * this.frameCount);
                });
            }
        }
        this.collisionRadius = this.width / 2;
        this.collisionX = this.x + this.width / 2;
        this.collisionY = this.y + this.height / 2;
        this.scored = false;
    }

    resize() {
        this.width = this.baseSize * this.game.ratio * this.scale;
        this.height = this.baseSize * this.game.ratio * this.scale;
        this.collisionRadius = this.width / 2;
        this.scored = false;
        // recalc frame size/count in case image exists now
        if (this.image && this.image.complete && this.image.naturalWidth > 0 && this.image.naturalHeight > 0) {
            this.frameCount = Math.max(1, Math.floor(this.image.naturalWidth / this.image.naturalHeight));
            // clamp existing frameIndex
            this.frameIndex = this.frameIndex % this.frameCount;
        }
    }

    update() {
        this.x -= this.game.speed;
        this.y += Math.sin(this.x * 0.05) * 5;  // Makes the gear move up and down

        if (this.x + this.width <= 0) {
            // move the obstacle offscreen to the right with some spacing
            this.x = this.game.width + Math.random() * 200;
            this.y = Math.random() * (this.game.height - 200) + 50;
            // pick a new frame and allow scoring again when respawned
            if (this.image && this.image.complete && this.image.naturalWidth > 0 && this.image.naturalHeight > 0) {
                this.frameCount = Math.max(1, Math.floor(this.image.naturalWidth / this.image.naturalHeight));
                this.frameIndex = Math.floor(Math.random() * this.frameCount);
            } else {
                this.frameIndex = 0;
            }
            this.scored = false;
        }
        this.collisionX = this.x + this.width / 2;
        this.collisionY = this.y + this.height / 2;
    }

    draw() {
        if (this.image && this.image.complete && this.image.naturalWidth > 0 && this.image.naturalHeight > 0) {
            // draw a single frame from the horizontal sprite sheet
            const frameH = this.image.naturalHeight;
            const frameW = Math.floor(this.image.naturalWidth / this.frameCount);
            const sx = this.frameIndex * frameW;
            const sy = 0;
            const sWidth = frameW;
            const sHeight = frameH;
            this.game.ctx.drawImage(this.image, sx, sy, sWidth, sHeight, this.x, this.y, this.width, this.height);
        } else {
            // draw a placeholder gear (simple circle)
            this.game.ctx.fillStyle = '#b8860b';
            this.game.ctx.beginPath();
            this.game.ctx.arc(this.x + this.width / 2, this.y + this.height / 2, Math.min(this.width, this.height) / 2, 0, Math.PI * 2);
            this.game.ctx.fill();
        }
    }
}
