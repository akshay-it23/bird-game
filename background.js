class Background {
    constructor(game) {
        this.game = game;
        this.x = 0;
        this.y = 0;
        this.width = this.game.width;
        this.height = this.game.height;
        this.background1 = document.getElementById('background');
     
    }

    resize() {
        this.width = this.game.width;
        this.height = this.game.height;
    }

    update() {
        this.x -= 1 * this.game.ratio;
        if (this.x <= -this.width) {
            this.x = 0;
        }
    }

    draw() {
        // Draw the background twice so it can scroll seamlessly
        if (this.background1 && this.background1.complete && this.background1.naturalWidth > 0) {
            this.game.ctx.drawImage(this.background1, this.x, this.y, this.width, this.height);
            this.game.ctx.drawImage(this.background1, this.x + this.width, this.y, this.width, this.height);
        } else {
            // fallback placeholder so canvas isn't blank
            this.game.ctx.fillStyle = '#3aa0ff';
            this.game.ctx.fillRect(this.x, this.y, this.width, this.height);
            this.game.ctx.fillRect(this.x + this.width, this.y, this.width, this.height);
        }

    }
}
