import GameObject from "../engine/gameobject.js"
import Physics from "../engine/physics.js";
import Renderer from "../engine/renderer.js"
import Projectile from "./projectile.js";
import {Images} from "../engine/resources.js"
import healthbar from "./healthBar.js";



class Enemy extends GameObject{
    constructor(x, y, w, h, colour, img, moveLimit)
    {
        super(x,y);
        this.addComponent(new Renderer(colour, w, h, img));
        this.addComponent(new Physics({x:0, y:50}, {x:0, y:0}, {x:0, y:0}));
        this.tag = "enemy";
        this.hb = new healthbar(x, -30, w, 20, 100, this, "red");
        this.moveLimit = moveLimit;
        this.amountMoved = 0;
        this.direction = 1;
        this.radius = 500;
        this.coolDownElapsed = 0;
        this.coolDownTime = 0.5;
        this.healthbar= null;
        this.health = 5;
    }

    hit ()
    {
        this.health --;
        this.healthbar.setCurrentHealth(this.health);
        if(this.health==0)
        {
            this.game.removeGameObject(this);
            this.game.removeGameObject(this.healthbar);
        }
    }
     update(deltaTime)
     {
        const physics = this.getComponent(Physics);

        if(this.amountMoved < this.moveLimit)
        {
            this.amountMoved  += Math.abs(physics.velocity.y) * deltaTime;
        }

        else
        {
            physics.velocity.y *=- 1;
            this.movingRight = false;
            this.direction *=-1;
            this.amountMoved = 0;
        }

        let platforms = this.game.gameObjects.filter((obj)=>obj.tag=="platform");
        for (let p of platforms)
            {
                if(physics.isColliding(p.getComponent(Physics)))
                {
                    physics.velocity.y = 0;
                    physics.acceleration.y = 0;
                    this.y = p.y - this.getComponent(Renderer).height;
                }
            }

        let player = this.game.gameObjects.filter((obj)=>obj.tag=="Player")[0];
        let xDiff = player.x - this.x;
        let yDiff = player.y - this.y;
        let distancetToPlayer = Math.sqrt(xDiff*xDiff + yDiff*yDiff);
        
        if(distancetToPlayer < this.radius && this.coolDownElapsed <= 0)
        {
            this.fire(xDiff);
        }
        this.coolDownElapsed -= deltaTime;
        super.update(deltaTime);
    }

    fire(xDiff)
    {
        this.coolDownElapsed = this.coolDownTime;

        if(xDiff < 0 && this.direction == 1)
            {
                this.game.addGameObject(new Projectile(this.x,this.y, {x:-150, y:0}, Images.projectile, this));
            }
        else if (xDiff > 0 && this.direction == -1)
            {
                this.game.addGameObject(new Projectile (this.x, this.y, {x: 150, y:0}, Images.projectile, this));
            }
    }
}
    
export default Enemy