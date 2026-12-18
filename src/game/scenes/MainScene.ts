import Phaser from 'phaser';
import { Player } from '../entities/Player';
import { ELEMENTS, GAME_WIDTH, GAME_HEIGHT } from '../config';

export class MainScene extends Phaser.Scene {
  private player!: Player;

  constructor() {
    super('MainScene');
  }

  preload() {
    this.createTextures();
  }

  create() {
    // Фон — ночной сад
    this.add.rectangle(0, 0, GAME_WIDTH, GAME_HEIGHT, 0x0d1b2a).setOrigin(0);

    // Россыпь «светлячков»/травы для атмосферы
    for (let i = 0; i < 60; i++) {
      const x = Phaser.Math.Between(0, GAME_WIDTH);
      const y = Phaser.Math.Between(0, GAME_HEIGHT);
      const r = Phaser.Math.Between(2, 6);
      this.add.circle(x, y, r, 0x2d5c2d, 0.35);
    }

    this.player = new Player(this, GAME_WIDTH / 2, GAME_HEIGHT / 2);

    // Подсказка
    this.add.text(16, 16, 'WASD — движение · ЛКМ — атака · 1/2/3 — стихия', {
      color: '#e0e0e0',
      fontSize: '15px',
      fontFamily: 'monospace',
    });
  }

  update(time: number, delta: number) {
    this.player.update(time, delta);
  }

  /**
   * Генерируем текстуры в рантайме — чтобы прототип работал без ассетов.
   * Потом заменим на реальные спрайты из public/assets.
   */
  private createTextures() {
    // Игрок — кружок с «посохом»
    const g = this.make.graphics({ x: 0, y: 0 }, false);
    g.fillStyle(0x88cc88, 1);
    g.fillCircle(16, 16, 16);
    g.lineStyle(2, 0xffffff, 1);
    g.strokeCircle(16, 16, 16);
    g.fillStyle(0xffffff, 1);
    g.fillRect(28, 13, 6, 6);
    g.generateTexture('player', 32, 32);
    g.destroy();

    // Снаряды для каждой стихии
    for (const [key, cfg] of Object.entries(ELEMENTS)) {
      const p = this.make.graphics({ x: 0, y: 0 }, false);
      p.fillStyle(cfg.color, 1);
      p.fillCircle(8, 8, 8);
      p.fillStyle(0xffffff, 0.7);
      p.fillCircle(6, 6, 3);
      p.generateTexture(`projectile-${key}`, 16, 16);
      p.destroy();
    }
  }
}