import Phaser from "phaser";
import { ELEMENTS,type ElementType } from "../config";

export class Player extends Phaser.Physics.Arcade.Sprite {
  private currentElement: ElementType = "fire";
  private keys: Record<string, Phaser.Input.Keyboard.Key>;
  private moveSpeed = 220;
  private lastShot = 0;
  private shotCooldown = 220; // мс

  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, "player");
    scene.add.existing(this);
    scene.physics.add.existing(this);

    const body = this.body as Phaser.Physics.Arcade.Body;
    body.setCircle(16, 0, 0);
    this.setCollideWorldBounds(true);

    const kb = scene.input.keyboard!;
    this.keys = kb.addKeys("W,A,S,D,ONE,TWO,THREE") as Record<
      string,
      Phaser.Input.Keyboard.Key
    >;
  }

  update(time: number, _delta: number) {
    // Движение WASD
    const vx = (this.keys.D.isDown ? 1 : 0) - (this.keys.A.isDown ? 1 : 0);
    const vy = (this.keys.S.isDown ? 1 : 0) - (this.keys.W.isDown ? 1 : 0);
    const dir = new Phaser.Math.Vector2(vx, vy);
    if (dir.lengthSq() > 0) {
      dir.normalize().scale(this.moveSpeed);
    }
    this.setVelocity(dir.x, dir.y);

    // Персонаж смотрит на курсор
    const pointer = this.scene.input.activePointer;
    const angle = Phaser.Math.Angle.Between(
      this.x,
      this.y,
      pointer.worldX,
      pointer.worldY,
    );
    this.rotation = angle;

    // Переключение стихии: 1 / 2 / 3
    if (Phaser.Input.Keyboard.JustDown(this.keys.ONE))
      this.currentElement = "fire";
    if (Phaser.Input.Keyboard.JustDown(this.keys.TWO))
      this.currentElement = "ice";
    if (Phaser.Input.Keyboard.JustDown(this.keys.THREE))
      this.currentElement = "water";

    // Стрельба: ЛКМ (зажатие работает)
    if (pointer.isDown && time - this.lastShot > this.shotCooldown) {
      this.shoot(angle);
      this.lastShot = time;
    }
  }

  private shoot(angle: number) {
    const cfg = ELEMENTS[this.currentElement];

    // Спавним чуть впереди игрока, чтобы снаряд «вылетал» из посоха
    const offset = 24;
    const spawnX = this.x + Math.cos(angle) * offset;
    const spawnY = this.y + Math.sin(angle) * offset;

    const projectile = this.scene.physics.add.sprite(
      spawnX,
      spawnY,
      `projectile-${this.currentElement}`,
    );
    projectile.setRotation(angle);

    const body = projectile.body as Phaser.Physics.Arcade.Body;
    this.scene.physics.velocityFromRotation(angle, cfg.speed, body.velocity);

    // Автоуничтожение через 2 секунды
    this.scene.time.delayedCall(2000, () => {
      if (projectile.active) projectile.destroy();
    });
  }

  getElement(): ElementType {
    return this.currentElement;
  }
}
