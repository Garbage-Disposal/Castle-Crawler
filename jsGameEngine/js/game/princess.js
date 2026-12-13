import GameObject from "../engine/gameobject.js";
import Renderer from "../engine/renderer.js";
import Physics from "../engine/physics.js";

import Animator from "../engine/Animator.js"
import Animation from "../engine/Animation.js"
import {prinIdle} from "./princessAnim.js"

class Princess extends GameObject
{
    constructor(x, y, w, h, colour, img)

    {
    super(x,y);
    //this.addComponent(new Renderer(colour, w, h, img));
    this.addComponent(new Physics({x:0, y:0}, {x:0, y:0}, {x:0, y:0}, {x:0, y:0}));
    this.tag = "princess";

    this.animator = new Animator('pink', w,h);
    this.addComponent(this.animator);

    let idle = new Animation('pink', w, h, prinIdle, 2);
    this.animator.addAnimation("Idle", idle);
    this.animator.setAnimation("Idle");
    this.renderer = this.animator;
    }

}

export default Princess