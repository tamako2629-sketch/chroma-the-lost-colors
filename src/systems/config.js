export function createConfig(GameScene) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  return {
    type: Phaser.AUTO,
    parent: 'game-container',
    width: 1280,
    height: 720,
    resolution: dpr,
    backgroundColor: '#182033',
    pixelArt: false,
    antialias: true,
    antialiasGL: true,
    roundPixels: false,
    render: {
      antialias: true,
      pixelArt: false,
      roundPixels: false,
      powerPreference: 'high-performance',
    },
    physics: {
      default: 'arcade',
      arcade: { debug: false },
    },
    scale: {
      mode: Phaser.Scale.FIT,
      autoCenter: Phaser.Scale.CENTER_BOTH,
      expandParent: true,
    },
    scene: [GameScene],
  };
}