// You can write more code here

/* START OF COMPILED CODE */

import Phaser from "phaser";

/* START-USER-IMPORTS */
/* END-USER-IMPORTS */

export default class LevelSelection extends Phaser.Scene {

	constructor() {
		super("LevelSelection");

		/* START-USER-CTR-CODE */
		// Write your code here.
		/* END-USER-CTR-CODE */
	}

	editorCreate(): void {

		// background
		const background = this.add.image(512, 384, "volcano", "Volcano Level Set_Platformer - Ground Additional 03.png");
		background.scaleX = 2;
		background.scaleY = 2;

		// title
		const title = this.add.text(512, 150, "SELECT LEVEL", {});
		title.setOrigin(0.5, 0.5);
		title.setStyle({ "color": "#ffffff", "fontFamily": "Arial", "fontSize": "36px", "stroke": "#000000", "strokeThickness": 3 });

		// level1Button
		const level1Button = this.add.image(256, 300, "volcano", "Volcano Level Set_Platformer - Stone.png");
		level1Button.setInteractive();
		level1Button.on('pointerdown', () => {
			this.scene.start('IntroLevel');
		});

		// level1Text
		const level1Text = this.add.text(256, 350, "Introduction Level", {});
		level1Text.setOrigin(0.5, 0.5);
		level1Text.setStyle({ "color": "#ffffff", "fontFamily": "Arial", "fontSize": "18px", "stroke": "#000000", "strokeThickness": 2 });

		// level2Button
		const level2Button = this.add.image(512, 300, "volcano", "Volcano Level Set_Platformer - Stone.png");
		level2Button.setInteractive();
		level2Button.on('pointerdown', () => {
			this.scene.start('Level');
		});

		// level2Text
		const level2Text = this.add.text(512, 350, "Extreme Programming\nPrinciples", {});
		level2Text.setOrigin(0.5, 0.5);
		level2Text.setStyle({ "color": "#ffffff", "fontFamily": "Arial", "fontSize": "16px", "stroke": "#000000", "strokeThickness": 2 });

		// level3Button
		const level3Button = this.add.image(768, 300, "volcano", "Volcano Level Set_Platformer - Stone.png");
		level3Button.setInteractive();
		level3Button.on('pointerdown', () => {
			this.scene.start('JumpChallenge');
		});

		// level3Text
		const level3Text = this.add.text(768, 350, "Basic Jump Challenge", {});
		level3Text.setOrigin(0.5, 0.5);
		level3Text.setStyle({ "color": "#ffffff", "fontFamily": "Arial", "fontSize": "16px", "stroke": "#000000", "strokeThickness": 2 });

		// backButton
		const backButton = this.add.image(100, 600, "volcano", "Volcano Level Set_Environment - Signpost 01.png");
		backButton.scaleX = 0.5;
		backButton.scaleY = 0.5;
		backButton.setInteractive();
		backButton.on('pointerdown', () => {
			this.scene.start('InitialScreen');
		});

		// backText
		const backText = this.add.text(100, 650, "Back", {});
		backText.setOrigin(0.5, 0.5);
		backText.setStyle({ "color": "#ffffff", "fontFamily": "Arial", "fontSize": "16px", "stroke": "#000000", "strokeThickness": 1 });

		this.events.emit("scene-awake");
	}

	/* START-USER-CODE */

	// Write your code here

	create() {

		this.editorCreate();

		// Load progress
		const progress = this.loadProgress();

		// Update button states
		this.updateLevelButtons(progress);

	}

	private loadProgress() {
		const saved = localStorage.getItem('dinoGameProgress');
		return saved ? JSON.parse(saved) : { intro: false, xp: false, jump: false };
	}

	private saveProgress(progress: any) {
		localStorage.setItem('dinoGameProgress', JSON.stringify(progress));
	}

	private updateLevelButtons(progress: any) {
		// Add completion indicators
		if (progress.intro) {
			this.add.image(320, 280, "volcano", "Volcano Level Set_Environment - Red Flag.png").setScale(0.5);
		}
		if (progress.xp) {
			this.add.image(576, 280, "volcano", "Volcano Level Set_Environment - Red Flag.png").setScale(0.5);
		}
		if (progress.jump) {
			this.add.image(832, 280, "volcano", "Volcano Level Set_Environment - Red Flag.png").setScale(0.5);
		}
	}

	/* END-USER-CODE */
}

/* END OF COMPILED CODE */

// You can write more code here