import Game from "../engine/game.js"
import Platform from "./platform.js";
import Confiner from "../engine/confiner.js"
import Player from "./player.js"
import {Images} from "../engine/resources.js"
import Renderer from "../engine/renderer.js"
import Enemy from "./enemy.js"
import HealthBar from "./healthBar.js";
import Button from "./Button.js";
import Checkpoint from "./Checkpoint.js";
import Background from "./Background.js";
import Tower from "./Tower.js";
import Princess from "./princess.js";
import prinUI from "./prinUI.js";

class Level extends Game
{
    constructor(canvas, canvasHeight)
    {
        super(canvas);
        let bg = new Background(0, 0, this.canvas.width, this.canvas.height, Images.background);
        this.addGameObject(bg);
        //this.player = new Player(700, 4100, Images.player, canvasHeight);
        this.player = new Player(700, 4100, Images.player, canvasHeight);
        this.camera.target = this.player;
        this.camera.confiner = new Confiner (0,0,this.canvas.width, 9000)
        let canHeight = this.canvas.height;

        let tower =
        [new Tower(300,300, 800, 10000, 'brown', Images.tower)
        ]

        for (const t of tower)
        {
            this.addGameObject(t);
        }

        let platforms = 
            //tower top
            [new Platform(250,canHeight-400, 900, 30, 'yellow', Images.tile), 
            //last platform    
            new Platform(900,canHeight-270, 30, 10, 'yellow', Images.tile),
            new Platform(600,canHeight-130, 30, 10, 'yellow', Images.tile),
            new Platform(800,canHeight-1, 30, 10, 'yellow', Images.tile),
            new Platform(500,canHeight+100, 30, 10, 'yellow', Images.tile),
            new Platform(700,canHeight+200, 30, 10, 'yellow', Images.tile),
            new Platform(800,canHeight+300, 30, 10, 'yellow', Images.tile),
            new Platform(600,canHeight+420, 30, 10, 'yellow', Images.tile),
            new Platform(900,canHeight+540, 50, 10, 'yellow', Images.tile),
            new Platform(600,canHeight+660, 30, 10, 'yellow', Images.tile),
            new Platform(800,canHeight+780, 30, 10, 'yellow', Images.tile),
            new Platform(400,canHeight+920, 30, 10, 'yellow', Images.tile),
            new Platform(300,canHeight+1040, 30, 10, 'yellow', Images.tile),
            new Platform(700,canHeight+1160, 30, 10, 'yellow', Images.tile),
            new Platform(600,canHeight+1280, 30, 10, 'yellow', Images.tile),
            new Platform(300,canHeight+1300, 30, 10, 'yellow', Images.tile),
            new Platform(500,canHeight+1420, 30, 10, 'yellow', Images.tile),
            new Platform(600,canHeight+1540, 30, 10, 'yellow', Images.tile),
            new Platform(1000,canHeight+1660, 50, 10, 'yellow', Images.tile),
            new Platform(600,canHeight+1780, 30, 10, 'yellow', Images.tile),
            new Platform(400,canHeight+1900, 30, 10, 'yellow', Images.tile),
            new Platform(600,canHeight+2020, 30, 10, 'yellow', Images.tile),
            new Platform(800,canHeight+2140, 30, 10, 'yellow', Images.tile),
            new Platform(500,canHeight+2260, 30, 10, 'yellow', Images.tile),
            new Platform(600,canHeight+2380, 30, 10, 'yellow', Images.tile),
            new Platform(700,canHeight+2500, 30, 10, 'yellow', Images.tile),
            new Platform(400,canHeight+2600, 30, 10, 'yellow', Images.tile),
            new Platform(600,canHeight+2780, 30, 10, 'yellow', Images.tile),
            new Platform(700,canHeight+2900, 30, 10, 'yellow', Images.tile),    
            new Platform(500,canHeight+3000, 50, 10, 'yellow', Images.tile),    
            new Platform(900,canHeight+3100, 30, 10, 'yellow', Images.tile),    
            new Platform(700,canHeight+3200, 30, 10, 'yellow', Images.tile),    
            new Platform(600,canHeight+3300, 30, 10, 'yellow', Images.tile),
            //first platform
            new Platform(700,canHeight+3400, 30, 10, 'yellow', Images.tile),
            //starting ground
            new Platform(0,canHeight+3500, 3000, 3000, 'yellow', Images.tile),

            //random platforms
            new Platform(900,canHeight+2120, 30, 10, 'yellow', Images.tile),
            new Platform(300,canHeight+2580, 30, 10, 'yellow', Images.tile),
            new Platform(900,canHeight+3300, 30, 10, 'yellow', Images.tile),
            new Platform(330,canHeight+3100, 30, 10, 'yellow', Images.tile),
            new Platform(900,canHeight+2600, 30, 10, 'yellow', Images.tile),
            new Platform(900,canHeight+1780, 30, 10, 'yellow', Images.tile),
            new Platform(900,canHeight+1420, 30, 10, 'yellow', Images.tile)
            ];
            

        for (const p of platforms)
            {
                this.addGameObject(p);
            }

        let checkpoints = 
            [new Checkpoint (490,canHeight+2900, 60, 50, 'gold', Images.checkpoint),
            new Checkpoint (990,canHeight+1600, 60, 50, 'gold', Images.checkpoint),
            new Checkpoint (900,canHeight+400, 60, 50, 'gold', Images.checkpoint)
            ];


            for (const ch of checkpoints)
            {
                this.addGameObject(ch);
            } 

            let princess = 
            [new Princess (900,canHeight-450, 50, 50, 'pink', Images.princess)];

            for (const pr of princess)
            {
                this.addGameObject(pr);
            } 

            let enemies = 
                [new Enemy(10,canHeight-300, 70, 70, 'red', Images.enemy, 20),
                new Enemy(1000,canHeight-100, 90, 90, 'red', Images.enemy, 20),
                new Enemy(1200,canHeight+300, 90, 90, 'red', Images.enemy, 20),
                new Enemy(1200,canHeight+900, 90, 90, 'red', Images.enemy, 20),
                new Enemy(200,canHeight+1400, 90, 90, 'red', Images.enemy, 20),
                new Enemy(100,canHeight+2500, 90, 90, 'red', Images.enemy, 20),
        
            ];

            for(const e of enemies)
            {
            this.addGameObject(e);

            e.healthbar = new HealthBar(0,-30, e.getComponent(Renderer).width, 20, e, e.health, 'red');
            this.addGameObject(e.healthbar);
            }

            let playerHealthBar = new HealthBar (10,10,250,20,this.camera, 100, 'green');
            this.addGameObject(playerHealthBar);
            this.player.start();
            this.player.setHealthBar(playerHealthBar);
            this.addGameObject(this.player);
            this.addGameObject(new Button(this.canvas.width/2-50, 10, 100, 30, 'darkred', "Pause"));

    }

    update(deltaTime)
    {
        if (this.player.winCon)
        {
            this.player.speed = 0;
            this.player.jumpForce = 0;
            this.winCon = new prinUI(800,200);
            this.addGameObject(this.winCon);
        }
        super.update(deltaTime);

    }

}

export default Level
