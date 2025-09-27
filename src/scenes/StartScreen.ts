// You can write more code here

/* START OF COMPILED CODE */

import Phaser from "phaser";

/* START-USER-IMPORTS */
/* END-USER-IMPORTS */

export default class StartScreen extends Phaser.Scene {

	constructor() {
		super("StartScreen");

		/* START-USER-CTR-CODE */
		// Write your code here.
		/* END-USER-CTR-CODE */
	}

	editorCreate(): void {

		// background
		const background = this.add.image(0, 0, "Volcano Level Set_Background - Layer 00");
		background.setOrigin(0, 0);
		const scaleX = this.cameras.main.width / background.width;
		const scaleY = this.cameras.main.height / background.height;
		const scale = Math.max(scaleX, scaleY);
		background.setScale(scale);

		// title panel
		const titlePanel = this.add.image(512, 200, "menu", "panel");
		titlePanel.setScale(2, 1);

		// title
		const title = this.add.text(512, 200, "DINO ADVENTURE", {});
		title.setOrigin(0.5, 0.5);
		title.setStyle({ "color": "#ffffff", "fontFamily": "Arial", "fontSize": "48px", "stroke": "#000000", "strokeThickness": 4 });

		// startButton
		const startButton = this.add.image(512, 350, "menu", "play");
		startButton.setInteractive();
		startButton.on('pointerdown', () => {
			this.scene.start('LevelSelection');
		});
		startButton.on('pointerover', () => {
			startButton.setScale(1.1);
		});
		startButton.on('pointerout', () => {
			startButton.setScale(1);
		});

		// levelButton
		const levelButton = this.add.image(512, 420, "menu", "level");
		levelButton.setInteractive();
		levelButton.on('pointerdown', () => {
			this.scene.start('LevelSelection');
		});
		levelButton.on('pointerover', () => {
			levelButton.setScale(1.1);
		});
		levelButton.on('pointerout', () => {
			levelButton.setScale(1);
		});

		// quitButton
		const quitButton = this.add.image(512, 490, "menu", "quit");
		quitButton.setInteractive();
		quitButton.on('pointerdown', () => {
			// Optional: do nothing or show message
		});
		quitButton.on('pointerover', () => {
			quitButton.setScale(1.1);
		});
		quitButton.on('pointerout', () => {
			quitButton.setScale(1);
		});

		this.events.emit("scene-awake");
	}

	/* START-USER-CODE */

	// Write your code here

	create() {

		this.editorCreate();

	}

	/* END-USER-CODE */
}

/* END OF COMPILED CODE */

// You can write more code here