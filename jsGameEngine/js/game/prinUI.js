import GameObject from "../engine/gameobject.js"
import UI from "../engine/ui.js"

 
 class prinUI extends GameObject
{ 
 constructor(x,y)
    {
    super(x,y);

    this.uiComponent = new UI ("Congrats!! You made it =D!!", x,y);
    this.addComponent(this.uiComponent);
    }
}

export default prinUI