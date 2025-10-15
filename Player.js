class Player {
    constructor(game) {
        this.game = game;
        this.x = 20;
        this.y = 0;
        this.spriteWidth = 200;
        this.spriteHeight = 200;
        this.width = 0;
        this.height = 0;
        this.speedY = 0;
        this.flapSpeed = 0;
        this.collisionX = 0;
        this.collisionY = 0;
        this.collisionRadius = 0;
        this.collided = false;
        this.energy = 30;
        this.maxEnergy = this.energy * 2;
        this.minEnergy = 15;
        this.barSize = 0;
        this.charging = false;
        this.image = document.getElementById('player_fish');
        this.frameY = 0;
    }

    draw() {
        // draw debug outline even if image missing
        this.game.ctx.save();
        if (this.image && this.image.complete && this.image.naturalWidth > 0) {
            // draw one frame vertically from sprite sheet: frameY selects row
            this.game.ctx.drawImage(
                this.image,
                0,
                this.frameY * this.spriteHeight,
                this.spriteWidth,
                this.spriteHeight,
                this.x,
                this.y,
                this.width,
                this.height
            );
        } else {
            // fallback visual
            this.game.ctx.fillStyle = 'red';
            this.game.ctx.fillRect(this.x, this.y, this.width, this.height);
        }

        if (this.game.debug) {
            this.game.ctx.strokeStyle = 'yellow';
            this.game.ctx.lineWidth = 1;
            this.game.ctx.strokeRect(this.x, this.y, this.width, this.height);
            this.game.ctx.beginPath();
            this.game.ctx.arc(this.collisionX, this.collisionY, this.collisionRadius, 0, Math.PI * 2);
            this.game.ctx.stroke();
        }
        this.game.ctx.restore();
    }

    update(deltaTime) {
        // energy handling and gravity
        this.handleEnergy();
        if (this.speedY >= 0) this.wingsUp();
        this.y += this.speedY;
        this.collisionY = this.y + this.height * 0.5;

        if (!this.isTouchingBottom() && !this.charging) {
            this.speedY += this.game.gravity;
        } else if (this.charging) {
            // charging holds the player in place
            // don't apply gravity
        } else {
            this.speedY = 0;
        }

        if (this.isTouchingBottom()) {
            this.y = this.game.height - this.height;
            this.wingsIdle();
        }

        // update collisionX as well (in case x or width changed)
        this.collisionX = this.x + this.width * 0.5;

        // optional: cap energy values
        if (this.energy > this.maxEnergy) this.energy = this.maxEnergy;
        if (this.energy < 0) this.energy = 0;
    }

    resize() {
        this.width = this.spriteWidth * this.game.ratio;
        this.height = this.spriteHeight * this.game.ratio;
        this.y = this.game.height * 0.5 - this.height * 0.5;
        this.speedY = -8 * this.game.ratio;
        this.flapSpeed = 5 * this.game.ratio;
        this.collisionRadius = 40 * this.game.ratio;
        this.collisionX = this.x + this.width * 0.5;
        this.collided = false;
        this.barSize = Math.floor(5 * this.game.ratio);
        this.energy = 30;
        this.frameY = 0;
        this.charging = false;

        // Refresh reference to image and measure available frames if needed
        this.image = document.getElementById('player_fish');
    }

    startCharge() {
        if (this.energy >= this.minEnergy && !this.charging) {
            this.charging = true;
            this.game.speed = this.game.maxSpeed;
            this.wingsCharge();
            if (this.game.sound && this.game.sound.charge) this.game.sound.play(this.game.sound.charge);
        } else {
            this.stopCharge();
        }
    }

    stopCharge() {
        this.charging = false;
        this.game.speed = this.game.minSpeed;
    }

    wingsIdle() {
        this.frameY = 0;
    }

    wingsDown() {
        if (!this.charging) this.frameY = 1;
    }

    wingsUp() {
        if (!this.charging) this.frameY = 2;
    }

    wingsCharge() {
        this.frameY = 3;
    }

    isTouchingTop() {
        return this.y <= 0;
    }

    isTouchingBottom() {
        return this.y >= this.game.height - this.height;
    }

    handleEnergy() {
        if (this.game.eventUpdate) {
            if (this.energy < this.maxEnergy) {
                this.energy += 0.1;
            }
            if (this.charging) {
                this.energy -= 6;
                if (this.energy <= 0) {
                    this.energy = 0;
                    this.stopCharge();
                }
            }
        }
    }

    flap() {
        this.stopCharge();

        if (!this.isTouchingTop()) {
            this.speedY = -this.flapSpeed;
            if (this.game.sound && this.game.sound.flapSounds) {
                const sounds = this.game.sound.flapSounds;
                const s = sounds[Math.floor(Math.random() * sounds.length)];
                if (s) this.game.sound.play(s);
            }
            this.wingsDown();
        }
    }
}
