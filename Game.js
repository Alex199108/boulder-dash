class Game {
    constructor(mapp, input){
        this.mapp = mapp;
        this.input = input;
        this.timer = null;
    }

    restartGame(){
        if(!this.mapp.player.isAlive && this.mapp.player.deathFrame >=4){
        this.mapp.reset();
        this.startGameLoop();
        }
    }

 startGameLoop(){
    this.timer = setInterval(() => {
        const direction = this.input.getDirection();
        if (direction) {
            this.mapp.player.move(direction, this.mapp);
        }
        this.mapp.updateFalling();
        if (this.mapp.player.diamonds >= this.mapp.totalDiamonds && !this.mapp.levelDone) {
            console.log("Level geschafft");
            this.mapp.levelDone = true;
        }
        if(!this.mapp.player.isAlive){
            this.mapp.player.deathFrame++;
            if(this.mapp.player.deathFrame >= 4){
                console.log("Game Over");
            clearInterval(this.timer);
            }
        }
        this.mapp.draw();
    }, 150);
}

}
