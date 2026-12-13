import GameObject from "../engine/gameobject.js"
import Renderer from "../engine/renderer.js"
import Physics from "../engine/physics.js"
import Input from "../engine/input.js"
//import ParticleSystem from "../engine/particleSystem.js"
import Projectile from "./projectile.js"
import {AudioFiles, Images} from "../engine/resources.js"
import Animator from "../engine/Animator.js"
import Animation from "../engine/Animation.js"
import {assetRun, assetIdle, assetJump} from "./assetAnim.js"


class Player extends GameObject
{
    constructor(x,y, img)
    {
        super(x,y);
        this.addComponent(new Physics({x:0, y:0}, {x:0, y:0}))
        this.addComponent(new Input());
        this.tag = "Player";
        this.speed = 300;
        this.direction = 1;

        this.isisOnPlatform = false;
        this.health = 100;
        this.isJumping = false;
        this.jumpForce= 300;
        this.jumpTime = 1;
        this.jumpTimer = 0;
        this.jumpCount = 0;
        this.healthbar = null;
        this.coolDownTimer = 0;
        this.coolDownValue = 0.5;
        this.Animator = new Animator("blue",35,50);
        this.addComponent(this.Animator);
        this.score = 0;
        this.lastCheckpoint = {x:x, y:y}

        this.winCon = false;

        this.checkpointGot = false; //fall damage variable
        
    }

    fire()
    {
        if(this.coolDownTimer > this.coolDownValue)
        {
            this.coolDownTimer = 0;
            let renderer = this.getComponent(Renderer);
            this.game.addGameObject(new Projectile
            (this.x+renderer.width/2,(this.y + renderer.height/2)-10, {x: 150*this.direction, y:0},
            Images.sword, this));
            AudioFiles.swing.play();
            
        }
    }

    setHealthBar(hb)
    {
        this.healthbar = hb;
    }

    updateHealthBar (newValue)
    {
        this.healthbar.setCurrentHealth(newValue);

    }

    hit ()
    {
        this.health -=20;
        this.updateHealthBar(this.health);
        if(this.health <= 0)
        {
            die();
        }
    }

    die()
    {
        this.x = this.lastCheckpoint.x;
        this.y = this.lastCheckpoint.y;
        this.health = 100;
        this.updateHealthBar(this.health);
    }

    start ()
    {
        let run = new Animation ('blue', 35,50, assetRun, 4);
        let idle = new Animation ('blue', 35,50, assetIdle, 4);
        let jump = new Animation ('blue', 35,50, assetJump, 4);
        this.Animator.addAnimation("run", run);
        this.Animator.addAnimation("idle", idle);
        this.Animator.addAnimation("jump", jump);
        this.Animator.setAnimation("jump");
        this.renderer = this.Animator;
    }
    update (deltaTime)
    {
        const physics = this.getComponent(Physics);
        const input = this.getComponent(Input);

        if (input.isKeyDown('ArrowLeft') || input.isKeyDown('KeyA'))
        {
            physics.velocity.x = -this.speed;
            this.direction=-1;
            this.Animator.setAnimation("run");
        }
        else if (input.isKeyDown('ArrowRight') || input.isKeyDown('KeyD'))
        {
            physics.velocity.x = this.speed;
            this.direction=1;
            this.Animator.setAnimation("run");
        }

        else
        {
            this.Animator.setAnimation("idle");
            physics.velocity.x = 0;
        }

        if (input.isKeyDown('Space') && this.isisOnPlatform)
        {
            this.startJump()
        }

        if(input.isKeyDown)

        if (this.isJumping)
        {
            this.updateJump(deltaTime);
            this.Animator.setAnimation("jump");
        }

        if(input.isKeyDown('Enter'))
        {
            this.fire();
        }

        let platforms = this.game.gameObjects.filter((obj) => obj.tag == 'platform');

        for (const p of platforms)
        {
            if(physics.isColliding(p.getComponent(Physics)))
            {
                if(!this.isJumping)
                {
                physics.velocity.y = 0;
                physics.acceleration.y = 0;
                this.y = p.y - this.renderer.height;
                this.isisOnPlatform = true;
                }

            }
        }

        // let collectibles = this.game.gameObjects.filter((obj) => obj.tag == "Collectible");
        // for(const c of collectibles)
        //     {
        //     if(physics.isColliding(c.getComponent(Physics)))
        //         {
        //             AudioFiles.collect.play();
        //             this.score += 10;
        //             this.emitParticles(c);
        //             this.game.removeGameObject(c);
        //         }
        //     }

        let checkpoints = this.game.gameObjects.filter((obj)=> obj.tag == "checkpoint");
        for (const ch of checkpoints)
        {
            if(physics.isColliding(ch.getComponent(Physics)))
            {
                this.lastCheckpoint = {x: ch.x, y: ch.y-this.getComponent(Renderer).height}
                this.checkpointGot = true; //once a checkpoint is got, player will now die when they hit the ground
            }
        }

        let enemies = this.game.gameObjects.filter((obj)=> obj.tag == "enemy");
        for (const e of enemies)
        {
            if(physics.isColliding(e.getComponent(Physics)))
            {
                this.die();
            }
        }
        this.groundLevel = this.game.canvas.height+3450;
        this.coolDownTimer += deltaTime;
        super.update(deltaTime);

        if(this.checkpointGot == true)
        {
            if(this.y > this.groundLevel)
            {
            this.die();
            }
        }

        let princesss = this.game.gameObjects.filter((obj)=> obj.tag == "princess");
        for (const pr of princesss)
        {
            if(physics.isColliding(pr.getComponent(Physics)))
            {
                this.winCon = true; //once princess is reached, win message displayed
                AudioFiles.win.play();
            }
        }

    }

    startJump()
    {
        if (this.isisOnPlatform)
        {
            this.isJumping = true;
            this.jumpTimer = this.jumpTime;
            this.getComponent(Physics).velocity.y = -this.jumpForce;
            this.isisOnPlatform = false;
            this.Animator.setAnimation("idle");
            AudioFiles.collect.play();
    
        }
    }

    updateJump(deltaTime)
    {
        const physics = this.getComponent(Physics);
        this.jumpTimer -= deltaTime;
        if(this.jumpTimer <0 || physics.velocity.y >=0)
        {
            this.isJumping = false;
        }
    }

}

export default Player