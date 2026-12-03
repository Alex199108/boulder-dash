class Player {
  constructor(x, y) {
    this.isAlive = true;
    this.deathFrame = 0;
    this.diamonds = 0;
    this.x = x;
    this.y = y;
  }

  move(direction, world) {
    if(!this.isAlive){
      return;
    }
    const tile = world.elementsMap;
    let newX = this.x;
    let newY = this.y;

    if (direction === "right") {
      newX++;
    } else if (direction === "left") {
      newX--;
    } else if (direction === "up") {
      newY--;
    } else if (direction === "down") {
      newY++;
    }

    const nextTile = world.elements[newY][newX];

    if (nextTile === tile.wall) {
      return;
    }


    if (nextTile === tile.stone) {
      const dx = newX - this.x;
      const behindX = newX + dx;
      console.log("dx:", dx, world.elements[newY][behindX]);
      if (world.elements[newY][behindX] === tile.empty) {
        world.elements[newY][behindX] = tile.stone;
      }

      else {
        return;
      }
    }


    if (nextTile === tile.diamond) {
      this.diamonds++;
      console.log(this.diamonds);
    }
    world.elements[newY][newX] = tile.player;
    world.elements[this.y][this.x] = tile.empty;
    this.x = newX;
    this.y = newY;
  }
}
