class Mapp {

  player = null;


  constructor() {
    //prettier-ignore
    this.elements = [
      ["W", "W", "W", "W", "W", "W", "W", "W", "W", "W", "W", "W", "W", "W", "W", "W", "W", "W", "W", "W"],
      ["W", "P", "S", "E", "G", "G", "G", "G", "S", "G", "G", "G", "G", "G", "G", "G", "S", "G", "G", "W"],
      ["W", "G", "G", "D", "G", "G", "G", "G", "G", "G", "G", "G", "D", "G", "G", "G", "G", "G", "G", "W"],
      ["W", "G", "G", "G", "G", "S", "G", "G", "G", "G", "G", "G", "G", "G", "G", "S", "G", "G", "G", "W"],
      ["W", "G", "G", "G", "G", "G", "G", "G", "G", "D", "G", "G", "G", "G", "G", "G", "G", "G", "G", "W"],
      ["W", "G", "W", "W", "W", "W", "W", "G", "G", "G", "G", "G", "G", "G", "W", "W", "W", "W", "G", "W"],
      ["W", "G", "G", "G", "G", "G", "G", "G", "G", "G", "G", "G", "G", "G", "G", "G", "G", "G", "G", "W"],
      ["W", "G", "G", "S", "G", "G", "G", "G", "E", "E", "E", "G", "G", "G", "G", "G", "S", "G", "G", "W"],
      ["W", "G", "G", "G", "G", "G", "G", "G", "E", "D", "G", "G", "G", "G", "G", "G", "G", "G", "G", "W"],
      ["W", "G", "D", "G", "G", "G", "G", "G", "G", "G", "G", "G", "G", "G", "G", "G", "G", "D", "G", "W"],
      ["W", "G", "G", "G", "G", "W", "W", "W", "W", "G", "G", "W", "W", "W", "W", "G", "G", "G", "G", "W"],
      ["W", "G", "G", "G", "S", "G", "G", "G", "G", "G", "G", "G", "G", "G", "G", "G", "S", "G", "G", "W"],
      ["W", "G", "G", "G", "G", "G", "G", "D", "G", "G", "G", "G", "D", "G", "G", "G", "G", "G", "G", "W"],
      ["W", "G", "G", "G", "G", "G", "G", "G", "G", "G", "G", "G", "G", "G", "G", "G", "G", "G", "D", "W"],
      ["W", "W", "W", "W", "W", "W", "W", "W", "W", "W", "W", "W", "W", "W", "W", "W", "W", "W", "W", "W"],
    ];

    this.initialElements = this.elements.map(row => [...row]);

     this.elementsMap = {
      wall: "W",
      empty: "E",
      diamond: "D",
      stone: "S",
      player: "P",
      ground: "G"
    };

    this.totalDiamonds = this.countDiamonds();
    this.levelDone = false;

    this.spriteMap = {
      wall: { x: 3, y: 6 },
      player: { x: 0, y: 0 },
      diamond: { x: 2, y: 7 },
      stone: { x: 0, y: 7 },
      ground: { x: 1, y: 7 },
      explosion:{x:1, y:0}
    };

   

    this.rows = 15;
    this.cols = 20;
    //this.fillGround();
    //this.addBorder();

    //this.elements[this.player.y][this.player.x] = "P";
    this.tileSize = 32;
    this.spriteSize = 32;
    this.canvas = document.createElement("canvas");
    this.canvas.width = this.cols * this.tileSize;
    this.canvas.height = this.rows * this.tileSize;
    document.body.appendChild(this.canvas);
    this.ctx = this.canvas.getContext("2d");
    this.image = document.createElement("img");
    this.image.src = "img/sprites.png";
  }

  reset(){
    this.elements = this.initialElements.map(row => [...row]);
    this.player = null;
    this.levelDone = false;
    this.draw();
  }

  fillGround() {
    this.elements = [];
    for (let y = 0; y < this.rows; y++) {
      let row = [];
      for (let x = 0; x < this.cols; x++) {
        row.push(this.elementsMap.ground);
      }
      this.elements.push(row);
    }
  }

  addBorder() {
    for (let y = 0; y < this.rows; y++) {
      for (let x = 0; x < this.cols; x++) {
        if (y === 0 || y === this.rows - 1 || x === 0 || x === this.cols - 1) {
          this.elements[y][x] = this.elementsMap.wall;
        }
      }
    }
  }

  countDiamonds() {
    let count = 0;
    this.elements.forEach((row) => {
      row.forEach((letter) => {
        if (letter === this.elementsMap.diamond) {
          count += 1;
        }
      });
    });
    return count;
  }

  isRound(letter){
    const tile = this.elementsMap;
    return letter === tile.diamond || letter === tile.stone;
  }

  updateFalling() {
    const tile = this.elementsMap;
    for (let y = this.elements.length - 2; y >= 0; y--) {
      for (let x = 0; x < this.elements[y].length; x++) {
          const currentBlock = this.elements[y][x];



          const myObject = new GameObject(currentBlock, this.elementsMap, this.elements, y, x);
          const fallPosition = myObject.fall();
          const rollPosition = myObject.roll();

          if (fallPosition !== false || rollPosition !== false)
            this.elements[y][x] = tile.empty;

          if (fallPosition !== false){
            this.elements[fallPosition.y][fallPosition.x] = currentBlock;
            if(this.elements[fallPosition.y+1][fallPosition.x] === tile.player){
              this.player.isAlive = false;
            }
          }

          else if(rollPosition !== false){
            this.elements[rollPosition.y][rollPosition.x] = currentBlock;
            if(rollPosition.x > x){
              x++;
            }
          }

      }
    }
  }

  draw() {
    const tile = this.elementsMap;
    this.elements.forEach((row, y) => {
      row.forEach((letter, x) => {
        this.ctx.fillStyle = "Black";
        this.ctx.fillRect(
          x * this.tileSize,
          y * this.tileSize,
          this.tileSize,
          this.tileSize,
        );

        if (letter === tile.wall) {
          this.drawSprite(this.spriteMap.wall, x, y);
        } else if (letter === tile.empty) {
          this.ctx.fillStyle = "Red";
        } else if (letter === tile.player) {
          if(this.player === null){
          this.player = new Player(x, y);
          }
          if(!this.player.isAlive){
            //console.log("Dead")
            const explosionSprite ={
              x: this.spriteMap.explosion.x + this.player.deathFrame - 1,
              y: this.spriteMap.explosion.y
            }
             this.drawSprite(explosionSprite, x,y);
          }else{
          //this.ctx.fillStyle = "Black";
          this.drawSprite(this.spriteMap.player, x, y);
          }
        } else if (letter === tile.diamond) {
          this.drawSprite(this.spriteMap.diamond, x, y);
        } else if (letter === tile.ground) {
          this.drawSprite(this.spriteMap.ground, x, y);
        } else if (letter === tile.stone) {
          this.drawSprite(this.spriteMap.stone, x, y);
        }
      });
    });
  }

  drawSprite(sprite, x, y) {
    this.ctx.drawImage(
      this.image,
      sprite.x * this.spriteSize,
      sprite.y * this.spriteSize,
      this.spriteSize,
      this.spriteSize,
      x * this.tileSize,
      y * this.tileSize,
      this.tileSize,
      this.tileSize,
    );
  }
}