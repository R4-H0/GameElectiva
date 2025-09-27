// You can write more code here

/* START OF COMPILED CODE */

import Phaser from "phaser";
import Player from "../prefabs/Player";

/* START-USER-IMPORTS */
/* END-USER-IMPORTS */

export default class IntroLevel extends Phaser.Scene {

	constructor() {
		super("IntroLevel");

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

		// platform
		const platform = this.add.image(400, 600, "volcano", "Volcano Level Set_Platformer - Ground 11.png") as Phaser.GameObjects.Image & { body: Phaser.Physics.Arcade.Body };
		this.physics.add.existing(platform, false);
		platform.body.checkCollision.down = false;
		platform.body.checkCollision.left = false;
		platform.body.checkCollision.right = false;
		platform.body.pushable = false;
		platform.body.immovable = true;
		platform.body.setOffset(0, 8);
		platform.body.setSize(512, 32, false);

		// flag
		const flag = this.add.image(700, 486, "volcano", "Volcano Level Set_Environment - Red Flag.png");

		// player
		const player = new Player(this, 100, 482, "player", "Idle_001");
		player.platforms = [platform];

		// controls
		const leftBtn = this.add.image(100, 650, "ui", "btn-left");
		leftBtn.setInteractive();
		leftBtn.on('pointerdown', () => player.pressButton("left"));
		leftBtn.on('pointerup', () => {}); // No stop method, it handles internally

		const rightBtn = this.add.image(200, 650, "ui", "btn-right");
		rightBtn.setInteractive();
		rightBtn.on('pointerdown', () => player.pressButton("right"));
		rightBtn.on('pointerup', () => {});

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

		// Tutorial text
		const tutorialText = this.add.text(400, 200, "Use the buttons to move and jump to the flag!", { fontSize: '24px', color: '#ffffff', align: 'center' }).setOrigin(0.5);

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
			progress.intro = true;
			localStorage.setItem('dinoGameProgress', JSON.stringify(progress));
			this.scene.start('LevelSelection');
		});

	}

	/* END-USER-CODE */
}

/* END OF COMPILED CODE */

// You can write more code here