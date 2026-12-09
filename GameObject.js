class GameObject {

    constructor( type, elementsMap,  elements, y, x ) {
        this.type = type;
        this.elementsMap = elementsMap;
        this.elements = elements;
        this.position = {
            y,
            x
        }
    }

    fall(){
        if (this.type !== "S" && this.type !== "D")
            return false;

        if(this.isEmpty(this.position.y + 1, this.position.x) === false)
            return false;

        return {
            y: this.position.y + 1,
            x: this.position.x
        };
    }

    roll() {
        if (this.type !== "S" && this.type !== "D")
            return false;

        if (this.fall() === true)
            return false;


        let rollPossible = false;
        let newXPosition = null;
        [1, -1].forEach((direction) => {
            if (rollPossible === true )
                return;

            if (this.isEmpty(this.position.y, this.position.x + direction) === true && this.isEmpty(this.position.y + 1, this.position.x + direction) === true){
                if(this.getElement(this.position.y+1, this.position.x) === "D" || this.getElement(this.position.y+1, this.position.x) === "S"){
                    newXPosition = direction;
                    rollPossible = true;
                }

            }
            

        });

        if (rollPossible === false)
            return false;
        

        return {
            y: this.position.y,
            x: this.position.x + newXPosition
        };

    }

    isEmpty( y, x){
        return this.getElement(y,x) === this.elementsMap.empty;
    }

    getElement(y,x){
        return this.elements[y][x];
    }

    isRound(letter){
        const tile = this.elementsMap;
        return letter === tile.diamond || letter === tile.stone;
    }


}