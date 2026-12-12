export function createConfig(GameScene) {
  const dpr = Math.min(Math.max(window.devicePixelRatio || 1, 1), 1.5);

  return {
    type: Phaser.AUTO,
    parent: 'game-container',
    width: 1280,
    height: 720,
    resolution: dpr,
    backgroundColor: '#140c29',
    pixelArt: false,
    antialias: true,
    antialiasGL: false,
    roundPixels: true,
    render: {
      antialias: true,
      pixelArt: false,
      roundPixels: true,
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