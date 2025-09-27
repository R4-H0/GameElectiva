// You can write more code here

/* START OF COMPILED CODE */

import Phaser from "phaser";
import Player from "../prefabs/Player";

/* START-USER-IMPORTS */
/* END-USER-IMPORTS */

export default class JumpChallenge extends Phaser.Scene {

	constructor() {
		super("JumpChallenge");

		/* START-USER-CTR-CODE */
		// Write your code here.
		/* END-USER-CTR-CODE */
	}

	editorCreate(): void {

		// background
		const background = this.add.image(0, 0, "Volcano Level Set_Background - Layer 00");
		background.setOrigin(0, 0);
		background.scaleX = 0.5;
		background.scaleY = 0.5;

		// startPlatform
		const startPlatform = this.add.image(200, 600, "volcano", "Volcano Level Set_Platformer - Ground 12.png") as Phaser.GameObjects.Image & { body: Phaser.Physics.Arcade.Body };
		this.physics.add.existing(startPlatform, false);
		startPlatform.body.checkCollision.down = false;
		startPlatform.body.checkCollision.left = false;
		startPlatform.body.checkCollision.right = false;
		startPlatform.body.pushable = false;
		startPlatform.body.immovable = true;
		startPlatform.body.setOffset(0, 8);
		startPlatform.body.setSize(128, 32, false);

		// endPlatform
		const endPlatform = this.add.image(600, 500, "volcano", "Volcano Level Set_Platformer - Ground 12.png") as Phaser.GameObjects.Image & { body: Phaser.Physics.Arcade.Body };
		this.physics.add.existing(endPlatform, false);
		endPlatform.body.checkCollision.down = false;
		endPlatform.body.checkCollision.left = false;
		endPlatform.body.checkCollision.right = false;
		endPlatform.body.pushable = false;
		endPlatform.body.immovable = true;
		endPlatform.body.setOffset(0, 8);
		endPlatform.body.setSize(128, 32, false);

		// flag
		const flag = this.add.image(650, 386, "volcano", "Volcano Level Set_Environment - Red Flag.png");

		// player
		const player = new Player(this, 150, 482, "player", "Idle_001");
		player.platforms = [startPlatform, endPlatform];

		// controls
		const leftBtn = this.add.image(100, 650, "ui", "btn-left");
		leftBtn.setInteractive();
		leftBtn.on('pointerdown', () => player.pressButton("left"));

		const rightBtn = this.add.image(200, 650, "ui", "btn-right");
		rightBtn.setInteractive();
		rightBtn.on('pointerdown', () => player.pressButton("right"));

		const upBtn = this.add.image(150, 650, "ui", "btn-up");
		upBtn.setInteractive();
		upBtn.on('pointerdown', () => player.pressButton("up"));

		this.flag = flag;
		this.player = player;

		this.events.emit("scene-awake");
	}

	private player!: Player;
	private flag!: Phaser.GameObjects.Image;

	/* START-USER-CODE */

	// Write your code here

	create() {

		this.editorCreate();

		this.cameras.main.setBounds(0, 0, 1024, 768);
		this.cameras.main.startFollow(this.player);

		// Challenge text
		const challengeText = this.add.text(400, 200, "Jump to the other platform to reach the flag!", { fontSize: '24px', color: '#ffffff', align: 'center' }).setOrigin(0.5);

	}

	update() {

		const dist = Phaser.Math.Distance.Between(this.player.x, this.player.y, this.flag.x, this.flag.y);

		if (dist < 100) {
			this.showCompletion();
		}

	}

	private showCompletion() {

		const panel = this.add.rectangle(512, 384, 400, 200, 0x000000, 0.8);
		const message = this.add.text(512, 334, "Well done! Level complete.", { fontSize: '24px', color: '#ffffff', align: 'center' }).setOrigin(0.5);

		this.time.delayedCall(3000, () => {
			const progress = JSON.parse(localStorage.getItem('dinoGameProgress') || '{"intro":false,"xp":false,"jump":false}');
			progress.jump = true;
			localStorage.setItem('dinoGameProgress', JSON.stringify(progress));
			this.scene.start('LevelSelection');
		});

	}

	/* END-USER-CODE */
}

/* END OF COMPILED CODE */

// You can write more code here