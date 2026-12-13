import GameObject from "../engine/gameobject.js";
import Physics from "../engine/physics.js";
import Renderer from "../engine/renderer.js";

class Projectile extends GameObject
{
    constructor (x,z, velocity, img, src)
    {
        super(x,z)
        this.addComponent(new Physics(velocity, {x:0, y:0}, {x:0, y:0}, {x:0, y:0}));
        this.addComponent(new Renderer('green', 32, 32, img));
        this.source = src;
        this.tag = "projectile";

    }

    update(deltaTime){
        let objs = this.game.gameObjects.filter(obj => obj.tag == "platform" || obj.tag == "Player" || obj.tag == "enemy");
        for(let obj of objs){
            if (this.getComponent(Physics).isColliding(obj.getComponent(Physics))){
                if(obj.tag == "Player" && this.source.tag != "Player"){
                    this.game.removeGameObject(this);
                    obj.hit();
                }
                else if (this.source.tag == "Player" && obj.tag == "enemy"){
                    this.game.removeGameObject(this);
                    obj.hit();
                }
                else if(this.source != obj){
                    this.game.removeGameObject(this);
                }
            }
            
        }
    super.update(deltaTime)
    }
}

export default Projectile