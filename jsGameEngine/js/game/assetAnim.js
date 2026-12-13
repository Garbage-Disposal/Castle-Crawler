let assetRun = [];
for(let i = 0; i < 4; i++)
{
    let img = new Image();
    img.src = "./resources/images/player/run/run ("+(i+1)+").png";
    assetRun.push(img);    
}

let assetIdle = [];
for(let i = 0; i < 4; i++)
{
    let img = new Image();
    img.src = "./resources/images/player/idle/idle ("+ (i+1) +").png";
    assetIdle.push(img);    
}

let assetJump = [];
for(let i = 0; i < 4; i++)
{
    let img = new Image();
    img.src = "./resources/images/player/jump/jump ("+ (i+1) +").png";
    assetJump.push(img);    
}

export {assetRun, assetIdle, assetJump}