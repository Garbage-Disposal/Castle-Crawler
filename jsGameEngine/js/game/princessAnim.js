
let prinIdle = [];
for(let i = 0; i < 2; i++)
{
    let img = new Image();
    img.src = "./resources/images/princess/idle/princess"+ (i+1) +".png";
    prinIdle.push(img);    
}

export {prinIdle}