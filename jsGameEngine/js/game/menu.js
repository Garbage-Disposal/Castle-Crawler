import Game from "../engine/game.js"
import Button from "./Button.js"

class Menu extends Game
{

    constructor (canvasID)
    {
        super(canvasID);
        let start = new Button (this.canvas.width/2-50,100,100,40, 'darkred', "Start");
        this.addGameObject(start);
        this.camera.target = start;
    }
}

export default Menu;