// Create an Images object to hold the Image instances for the player and the enemy.
const Images = {
  player: new Image(), // The Image instance for the player.
  enemy: new Image(),
  // collectible: new Image(),// The Image instance for the enemy.
  tile: new Image(),
  tower: new Image(),
  projectile:new Image(),
  sword:new Image(),
  background: new Image(), // The Image instance for the background.
  checkpoint: new Image(),
  princess: new Image()
};

// Create an AudioFiles object to hold the file paths of the audio resources.
const AudioFiles = {
  collect: new Audio('./resources/audio/collectNoise.mp3'),
  swing: new Audio('./resources/audio/swing.mp3'),
  win: new Audio('./resources/audio/win.mp3')
   // The file path of the jump sound.
  //collect: './resources/audio/collect.mp3', // The file path of the collect sound.
  // Add more audio file paths as needed
};

// Set the source of the player image.
Images.player.src = './resources/images/player/Santa.png'; // Update the image path
Images.tile.src = './resources/images/Ground/Grass.png';
Images.tower.src = './resources/images/Ground/block.png';

// Set the source of the enemy image.
Images.enemy.src = './resources/images/enemy/enemy.png'; // Update the image path
Images.background.src = './resources/images/Ground/Backdrop.png';
Images.projectile.src = './resources/images/enemy/laser-bullet.png';
Images.sword.src = './resources/images/player/sword.png';
// Images.collectible.src = './resources/images/collectible/star.png';
Images.checkpoint.src = './resources/images/checkpoint.png';
Images.princess.src = '/resources/images/princess/idle/princess.png';
// Export the Images and AudioFiles objects so they can be imported and used in other modules.
export { Images, AudioFiles };
