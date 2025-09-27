// You can write more code here

/* START OF COMPILED CODE */

/* START-USER-IMPORTS */
/* END-USER-IMPORTS */

export default class InitialScreen extends Phaser.Scene {

	constructor() {
		super("InitialScreen");

		/* START-USER-CTR-CODE */
		// Write your code here.
		/* END-USER-CTR-CODE */
	}

	editorCreate(): void {

		// backgroundLayer
		const backgroundLayer = this.add.layer();

		// background
		const background = this.add.image(0, 0, "Volcano Level Set_Background - Layer 00");
		background.scaleX = 1.5;
		background.scaleY = 1.5;
		background.setOrigin(0, 0);
		backgroundLayer.add(background);

		// uiLayer
		const uiLayer = this.add.layer();

		// titlePanel
		const titlePanel = this.add.image(640, 200, "menu", "panel_mid");
		titlePanel.scaleX = 1.5;
		uiLayer.add(titlePanel);

		// title
		const title = this.add.text(640, 200, "", {});
		title.setOrigin(0.5, 0.5);
		title.text = "DINO ADVENTURE";
		title.setStyle({  });
		uiLayer.add(title);

		// playButton
		const playButton = this.add.image(640, 400, "menu", "menu");
		playButton.scaleX = 2;
		playButton.scaleY = 2;
		playButton.setInteractive();
		playButton.on('pointerdown', () => {
			this.scene.start('LevelSelect');
		});
		uiLayer.add(playButton);

		// quitButton
		const quitButton = this.add.image(640, 550, "menu", "quit");
		quitButton.scaleX = 2;
		quitButton.scaleY = 2;
		uiLayer.add(quitButton);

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
