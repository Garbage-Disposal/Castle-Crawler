import GameObject from "../engine/gameobject.js";

class Background extends GameObject
{
    constructor(x, y, w, h, img)
    {
        super(x, y);
        this.image = img;
        this.width = w;
        this.height = h;
    }

    draw(ctx)
    {
        ctx.drawImage(this.image, this.game.camera.x, this.game.camera.y, this.width, this.height);
    }
}

export default Background;