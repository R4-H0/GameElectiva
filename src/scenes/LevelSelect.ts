// You can write more code here

/* START OF COMPILED CODE */

import Phaser from "phaser";

/* START-USER-IMPORTS */
/* END-USER-IMPORTS */

export default class LevelSelect extends Phaser.Scene {

	constructor() {
		super("LevelSelect");

		/* START-USER-CTR-CODE */
		// Write your code here.
		/* END-USER-CTR-CODE */
	}

	editorCreate(): void {

		// background
		const background = this.add.image(0, 0, "Volcano Level Set_Background - Layer 00");
		background.setOrigin(0, 0);
		background.scaleX = 1.5;
		background.scaleY = 1.5;

		// uiLayer
		const uiLayer = this.add.layer();

		// title
		const title = this.add.text(640, 50, "SELECT LEVEL", {});
		title.setOrigin(0.5, 0.5);
		title.setStyle({ "color": "#ffffff", "fontFamily": "Arial", "fontSize": "36px", "stroke": "#000000", "strokeThickness": 4 });
		uiLayer.add(title);

		// backButton
		const backButton = this.add.image(100, 100, "menu", "quit");
		backButton.scaleX = 1.5;
		backButton.scaleY = 1.5;
		backButton.setInteractive();
		backButton.on('pointerdown', () => {
			this.scene.start('InitialScreen');
		});
		backButton.on('pointerover', () => {
			backButton.setScale(1.6);
		});
		backButton.on('pointerout', () => {
			backButton.setScale(1.5);
		});

		// level1Button
		const level1Button = this.add.image(400, 250, "menu", "level");
		level1Button.scaleX = 1.5;
		level1Button.scaleY = 1.5;
		level1Button.setInteractive();
		level1Button.on('pointerdown', () => {
			this.scene.start('IntroLevel');
		});
		level1Button.on('pointerover', () => {
			level1Button.setScale(1.6);
		});
		level1Button.on('pointerout', () => {
			level1Button.setScale(1.5);
		});

		// level2Button
		const level2Button = this.add.image(640, 250, "menu", "level");
		level2Button.scaleX = 1.5;
		level2Button.scaleY = 1.5;
		level2Button.setInteractive();
		level2Button.on('pointerdown', () => {
			this.scene.start('Level');
		});
		level2Button.on('pointerover', () => {
			level2Button.setScale(1.6);
		});
		level2Button.on('pointerout', () => {
			level2Button.setScale(1.5);
		});

		// level3Button
		const level3Button = this.add.image(880, 250, "menu", "level");
		level3Button.scaleX = 1.5;
		level3Button.scaleY = 1.5;
		level3Button.setInteractive();
		level3Button.on('pointerdown', () => {
			this.scene.start('JumpChallenge');
		});
		level3Button.on('pointerover', () => {
			level3Button.setScale(1.6);
		});
		level3Button.on('pointerout', () => {
			level3Button.setScale(1.5);
		});

		// level4Button
		const level4Button = this.add.image(400, 350, "menu", "level");
		level4Button.scaleX = 1.5;
		level4Button.scaleY = 1.5;
		level4Button.setInteractive();
		level4Button.on('pointerdown', () => {
			// Placeholder
		});
		level4Button.on('pointerover', () => {
			level4Button.setScale(1.6);
		});
		level4Button.on('pointerout', () => {
			level4Button.setScale(1.5);
		});

		// level5Button
		const level5Button = this.add.image(640, 350, "menu", "level");
		level5Button.scaleX = 1.5;
		level5Button.scaleY = 1.5;
		level5Button.setInteractive();
		level5Button.on('pointerdown', () => {
			// Placeholder
		});
		level5Button.on('pointerover', () => {
			level5Button.setScale(1.6);
		});
		level5Button.on('pointerout', () => {
			level5Button.setScale(1.5);
		});

		// level6Button
		const level6Button = this.add.image(880, 350, "menu", "level");
		level6Button.scaleX = 1.5;
		level6Button.scaleY = 1.5;
		level6Button.setInteractive();
		level6Button.on('pointerdown', () => {
			// Placeholder
		});
		level6Button.on('pointerover', () => {
			level6Button.setScale(1.6);
		});
		level6Button.on('pointerout', () => {
			level6Button.setScale(1.5);
		});

		// level7Button
		const level7Button = this.add.image(400, 450, "menu", "level");
		level7Button.scaleX = 1.5;
		level7Button.scaleY = 1.5;
		level7Button.setInteractive();
		level7Button.on('pointerdown', () => {
			// Placeholder
		});
		level7Button.on('pointerover', () => {
			level7Button.setScale(1.6);
		});
		level7Button.on('pointerout', () => {
			level7Button.setScale(1.5);
		});

		// level8Button
		const level8Button = this.add.image(640, 450, "menu", "level");
		level8Button.scaleX = 1.5;
		level8Button.scaleY = 1.5;
		level8Button.setInteractive();
		level8Button.on('pointerdown', () => {
			// Placeholder
		});
		level8Button.on('pointerover', () => {
			level8Button.setScale(1.6);
		});
		level8Button.on('pointerout', () => {
			level8Button.setScale(1.5);
		});

		// level9Button
		const level9Button = this.add.image(880, 450, "menu", "level");
		level9Button.scaleX = 1.5;
		level9Button.scaleY = 1.5;
		level9Button.setInteractive();
		level9Button.on('pointerdown', () => {
			// Placeholder
		});
		level9Button.on('pointerover', () => {
			level9Button.setScale(1.6);
		});
		level9Button.on('pointerout', () => {
			level9Button.setScale(1.5);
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