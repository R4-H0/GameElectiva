
// You can write more code here

/* START OF COMPILED CODE */

import ScrollFactorScript from "../script-nodes/ScrollFactorScript";
import MovingPlatform1 from "../prefabs/MovingPlatform1";
import HorizontalMoveScript from "../script-nodes/HorizontalMoveScript";
import MovingPlatform2 from "../prefabs/MovingPlatform2";
import Stone from "../prefabs/Stone";
import FollowObjectScript from "../script-nodes/FollowObjectScript";
import Ladder from "../prefabs/Ladder";
import Player from "../prefabs/Player";
import FoodItem from "../prefabs/FoodItem";
import PlayerButton from "../prefabs/PlayerButton";
import Token from "../prefabs/Token";
/* START-USER-IMPORTS */
/* END-USER-IMPORTS */

export default class Level extends Phaser.Scene {

	constructor() {
		super("Level");

		/* START-USER-CTR-CODE */
		// Write your code here.
		/* END-USER-CTR-CODE */
	}

	editorCreate(): void {

		// backgroundLayer
		const backgroundLayer = this.add.layer();

		// background
		const background = this.add.image(0, 1, "Volcano Level Set_Background - Layer 00");
		background.scaleX = 1.1;
		background.scaleY = 1.1;
		background.setOrigin(0, 0);
		background.tintTopLeft = 16777215;
		background.tintTopRight = 16777215;
		background.tintBottomLeft = 16777215;
		background.tintBottomRight = 16777215;
		backgroundLayer.add(background);

		// scrollFactorScript_1
		const scrollFactorScript_1 = new ScrollFactorScript(background);

		// platformBottomItemsLayer
		const platformBottomItemsLayer = this.add.layer();

		// signpost1
		const signpost1 = this.add.image(1536, -344, "volcano", "Volcano Level Set_Environment - Signpost 01.png");
		platformBottomItemsLayer.add(signpost1);

		// platformsLayer
		const platformsLayer = this.add.layer();
		this.platformsLayer = platformsLayer;

		// movingPlatform2
		const movingPlatform2 = new MovingPlatform1(this, 879, 256);
		platformsLayer.add(movingPlatform2);

		// horizontalMoveScript_3
		const horizontalMoveScript_3 = new HorizontalMoveScript(movingPlatform2);

		// movingPlatform1
		const movingPlatform1 = new MovingPlatform2(this, 311, 577);
		platformsLayer.add(movingPlatform1);

		// horizontalMoveScript_2
		const horizontalMoveScript_2 = new HorizontalMoveScript(movingPlatform1);

		// p4
		const p4 = this.add.image(128, 768, "volcano", "Volcano Level Set_Platformer - Ground Additional 03.png");
		platformsLayer.add(p4);

		// p3
		const p3 = this.add.image(256, 640, "volcano", "Volcano Level Set_Platformer - Ground 12.png");
		platformsLayer.add(p3);

		// p2
		const p2 = this.add.image(128, 640, "volcano", "Volcano Level Set_Platformer - Ground 11.png");
		platformsLayer.add(p2);

		// p1
		const p1 = this.add.image(0, 640, "volcano", "Volcano Level Set_Platformer - Ground 11.png") as Phaser.GameObjects.Image & { body: Phaser.Physics.Arcade.Body };
		this.physics.add.existing(p1, false);
		p1.body.checkCollision.down = false;
		p1.body.checkCollision.left = false;
		p1.body.checkCollision.right = false;
		p1.body.pushable = false;
		p1.body.immovable = true;
		p1.body.setOffset(0, 8);
		p1.body.setSize(374, 32, false);
		platformsLayer.add(p1);

		// movingPlatform3
		const movingPlatform3 = new MovingPlatform1(this, 1920, 0);
		platformsLayer.add(movingPlatform3);

		// horizontalMoveScript_1
		const horizontalMoveScript_1 = new HorizontalMoveScript(movingPlatform3);

		// movingPlatform4
		const movingPlatform4 = new MovingPlatform2(this, 1882, 590);
		platformsLayer.add(movingPlatform4);

		// horizontalMoveScript
		const horizontalMoveScript = new HorizontalMoveScript(movingPlatform4);

		// p9
		const p9 = this.add.image(2880, 640, "volcano", "Volcano Level Set_Platformer - Ground Additional 03.png");
		p9.setOrigin(0, 0);
		platformsLayer.add(p9);

		// p8
		const p8 = this.add.image(2816, 640, "volcano", "Volcano Level Set_Platformer - Ground 10.png") as Phaser.GameObjects.Image & { body: Phaser.Physics.Arcade.Body };
		this.physics.add.existing(p8, false);
		p8.body.checkCollision.down = false;
		p8.body.checkCollision.left = false;
		p8.body.checkCollision.right = false;
		p8.body.pushable = false;
		p8.body.immovable = true;
		p8.body.setOffset(10, 8);
		p8.body.setSize(541, 27, false);
		platformsLayer.add(p8);

		// p7
		const p7 = this.add.image(2944, 640, "volcano", "Volcano Level Set_Platformer - Ground 11.png");
		platformsLayer.add(p7);

		// p6
		const p6 = this.add.image(3073, 640, "volcano", "Volcano Level Set_Platformer - Ground 11.png");
		platformsLayer.add(p6);

		// p5
		const p5 = this.add.image(3200, 640, "volcano", "Volcano Level Set_Platformer - Ground 11.png");
		platformsLayer.add(p5);

		// p12
		const p12 = new Stone(this, 1536, 384);
		platformsLayer.add(p12);

		// p11
		const p11 = new Stone(this, 1536, -256);
		platformsLayer.add(p11);

		// p10
		const p10 = new Stone(this, 1664, -256);
		platformsLayer.add(p10);

		// p13
		const p13 = new Stone(this, 1792, -256);
		platformsLayer.add(p13);

		// movingPlatform
		const movingPlatform = new MovingPlatform1(this, 697, 575);
		platformsLayer.add(movingPlatform);

		// horizontalMoveScript_4
		const horizontalMoveScript_4 = new HorizontalMoveScript(movingPlatform);

		// platformTopItemsLayer
		const platformTopItemsLayer = this.add.layer();
		this.platformTopItemsLayer = platformTopItemsLayer;

		// endFlag
		const endFlag = this.add.image(2944, 526, "volcano", "Volcano Level Set_Environment - White Flag.png");
		platformTopItemsLayer.add(endFlag);
		this.endFlag = endFlag;

		// signpost
		const signpost = this.add.image(131, 519, "volcano", "Volcano Level Set_Environment - Signpost 01.png");
		platformTopItemsLayer.add(signpost);

		// skull1
		const skull1 = this.add.image(2093, -28, "volcano", "Volcano Level Set_Environment - Skull.png");
		platformTopItemsLayer.add(skull1);

		// followObjectScript_3
		const followObjectScript_3 = new FollowObjectScript(skull1);

		// lava2
		const lava2 = this.add.image(1059, 250, "volcano", "Volcano Level Set_Environment - Lava 02.png");
		platformTopItemsLayer.add(lava2);

		// followObjectScript_2
		const followObjectScript_2 = new FollowObjectScript(lava2);

		// lava1
		const lava1 = this.add.image(599, 576, "volcano", "Volcano Level Set_Environment - Lava 02.png");
		platformTopItemsLayer.add(lava1);

		// followObjectScript_1
		const followObjectScript_1 = new FollowObjectScript(lava1);

		// lava3
		const lava3 = this.add.image(233, 571, "volcano", "Volcano Level Set_Environment - Lava 02.png");
		platformTopItemsLayer.add(lava3);

		// laddersLayer
		const laddersLayer = this.add.layer();

		// ladder5
		const ladder5 = new Ladder(this, 1468, -150, "volcano", "Volcano Level Set_Platformer - Ladder.png");
		laddersLayer.add(ladder5);

		// ladder4
		const ladder4 = new Ladder(this, 1472, -272, "volcano", "Volcano Level Set_Platformer - Ladder.png");
		laddersLayer.add(ladder4);

		// ladder3
		const ladder3 = new Ladder(this, 1475, -22, "volcano", "Volcano Level Set_Platformer - Ladder.png");
		laddersLayer.add(ladder3);

		// ladder2
		const ladder2 = new Ladder(this, 1467, 106, "volcano", "Volcano Level Set_Platformer - Ladder.png");
		laddersLayer.add(ladder2);

		// ladder1
		const ladder1 = new Ladder(this, 1475, 208);
		laddersLayer.add(ladder1);

		// ladder6
		const ladder6 = new Ladder(this, 952, 321);
		laddersLayer.add(ladder6);

		// followObjectScript
		const followObjectScript = new FollowObjectScript(ladder6);

		// playerLayer
		const playerLayer = this.add.layer();

		// player
		const player = new Player(this, 104, 482, "player", "Idle_001");
		playerLayer.add(player);

		// pickItemsLayer
		const pickItemsLayer = this.add.layer();
		this.pickItemsLayer = pickItemsLayer;

		// meet3
		const meet3 = new FoodItem(this, 1232, 33, "volcano", "Volcano Level Set_Collectable Object - Meat.png");
		pickItemsLayer.add(meet3);

		// meet2
		const meet2 = new FoodItem(this, 2250, 278, "volcano", "Volcano Level Set_Collectable Object - Meat.png");
		pickItemsLayer.add(meet2);

		// meet1
		const meet1 = new FoodItem(this, 747, 386);
		pickItemsLayer.add(meet1);

		// controlsLayer
		const controlsLayer = this.add.layer();

		// btn_left
		const btn_left = new PlayerButton(this, 880, 640, "ui", "btn-left");
		controlsLayer.add(btn_left);

		// btn_right
		const btn_right = new PlayerButton(this, 1080, 640, "ui", "btn-right");
		controlsLayer.add(btn_right);

		// btn_up
		const btn_up = new PlayerButton(this, 126, 640);
		controlsLayer.add(btn_up);

		// debugLayer
		this.add.layer();

		// lists
		const platforms = [p1, movingPlatform1, movingPlatform2, movingPlatform3, movingPlatform4, p8, p12, p13, p10, p11, ladder1, ladder2, ladder3, ladder5, ladder4, ladder6];
		const foodItems = [meet1, meet3, meet2];

		// scrollFactorScript_1 (prefab fields)
		scrollFactorScript_1.x = 0.1;

		// horizontalMoveScript_3 (prefab fields)
		horizontalMoveScript_3.horizVelocity = -50;
		horizontalMoveScript_3.minX = 540;
		horizontalMoveScript_3.maxX = 1170;

		// horizontalMoveScript_2 (prefab fields)
		horizontalMoveScript_2.horizVelocity = 100;
		horizontalMoveScript_2.minX = 310;
		horizontalMoveScript_2.maxX = 924;

		// horizontalMoveScript_1 (prefab fields)
		horizontalMoveScript_1.horizVelocity = -50;
		horizontalMoveScript_1.minX = 1900;
		horizontalMoveScript_1.maxX = 2224;

		// horizontalMoveScript (prefab fields)
		horizontalMoveScript.horizVelocity = 100;
		horizontalMoveScript.minX = 1720;
		horizontalMoveScript.maxX = 2360;

		// horizontalMoveScript_4 (prefab fields)
		horizontalMoveScript_4.horizVelocity = -50;
		horizontalMoveScript_4.minX = 540;
		horizontalMoveScript_4.maxX = 1170;

		// followObjectScript_3 (prefab fields)
		followObjectScript_3.target = movingPlatform3;

		// followObjectScript_2 (prefab fields)
		followObjectScript_2.target = movingPlatform2;

		// followObjectScript_1 (prefab fields)
		followObjectScript_1.target = movingPlatform1;

		// followObjectScript (prefab fields)
		followObjectScript.target = movingPlatform2;

		// player (prefab fields)
		player.platforms = platforms;
		player.foodItems = foodItems;

		// btn_left.playerControllerScript (prefab fields)
		btn_left.playerControllerScript.player = player;
		btn_left.playerControllerScript.direction = "left";

		// btn_right.playerControllerScript (prefab fields)
		btn_right.playerControllerScript.player = player;
		btn_right.playerControllerScript.direction = "right";

		// btn_up.playerControllerScript (prefab fields)
		btn_up.playerControllerScript.player = player;
		btn_up.playerControllerScript.direction = "up";

		this.player = player;

		this.events.emit("scene-awake");
	}

	private player!: Player;

	private endFlag!: Phaser.GameObjects.Image;
	private flagText!: Phaser.GameObjects.Text;
	private simplicityText!: Phaser.GameObjects.Text;
	private communicationText!: Phaser.GameObjects.Text;
	private feedbackText!: Phaser.GameObjects.Text;
	private courageText!: Phaser.GameObjects.Text;
	private respectText!: Phaser.GameObjects.Text;
	private upKey!: Phaser.Input.Keyboard.Key;
	private simplicityFlag!: Phaser.GameObjects.Image;
	private simplicityTriggered!: boolean;
	private communicationTriggered!: boolean;
	private feedbackTriggered!: boolean;
	private courageTriggered!: boolean;
	private respectTriggered!: boolean;
	private talkingStone!: Phaser.GameObjects.Image;
	private bridge!: Phaser.GameObjects.Image;
	private communicationFlag!: Phaser.GameObjects.Image;
	private feedbackTokens!: Token[];
	private feedbackFlag!: Phaser.GameObjects.Image;
	private courageFlag!: Phaser.GameObjects.Image;
	private respectFlag!: Phaser.GameObjects.Image;
	private platformsLayer!: Phaser.GameObjects.Layer;
	private platformTopItemsLayer!: Phaser.GameObjects.Layer;
	private pickItemsLayer!: Phaser.GameObjects.Layer;

	/* START-USER-CODE */

	create() {

		this.editorCreate();

		// Intro banner
		this.player.inputEnabled = false;
		const banner = this.add.text(this.cameras.main.width / 2, this.cameras.main.height - 50, "Welcome! Let's explore the core principles of Extreme Programming.", { fontSize: '24px', color: '#ffffff', align: 'center' }).setOrigin(0.5).setAlpha(0);
		this.tweens.add({
			targets: banner,
			alpha: 0.7,
			duration: 1000,
			ease: 'Power2'
		});
		this.time.delayedCall(3000, () => {
			this.tweens.add({
				targets: banner,
				alpha: 0,
				duration: 1000,
				ease: 'Power2',
				onComplete: () => {
					banner.destroy();
					this.player.inputEnabled = true;
				}
			});
		});

		this.cameras.main.setBounds(0, -800, 4000, 750 + 800);
		this.cameras.main.startFollow(this.player);

		this.flagText = this.add.text(this.endFlag.x - 100, this.endFlag.y - 50, "You are close to the flag!", { fontSize: '24px', color: '#ffffff' }).setVisible(false);

		// Add more platforms to extend the level
		this.addAdditionalPlatforms();

		// Add popup texts
		this.simplicityText = this.add.text(0, 0, "Simplicity achieved! You built only what was needed.", { fontSize: '20px', color: '#ffffff' }).setVisible(false);
		this.communicationText = this.add.text(0, 0, "Great communication keeps the whole team aligned.", { fontSize: '20px', color: '#ffffff' }).setVisible(false);
		this.feedbackText = this.add.text(0, 0, "Rapid feedback complete! Frequent deliveries keep quality high.", { fontSize: '20px', color: '#ffffff' }).setVisible(false);
		this.courageText = this.add.text(0, 0, "Courage proven! Refactor, change, and face criticism with confidence.", { fontSize: '20px', color: '#ffffff' }).setVisible(false);
		this.respectText = this.add.text(0, 0, "Respect! Every teammate's effort matters. Level complete!", { fontSize: '20px', color: '#ffffff' }).setVisible(false);

		// Add up key
		this.upKey = this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.UP);
	}

	update(time: number, delta: number) {

		const dist = Phaser.Math.Distance.Between(this.player.x, this.player.y, this.endFlag.x, this.endFlag.y);

		if (dist < 150) {

			this.flagText.setVisible(true);

			this.flagText.setPosition(this.player.x - 100, this.player.y - 50);

		} else {

			this.flagText.setVisible(false);

		}

		// Check principle flags
		this.checkPrincipleFlags();

	}

	private checkPrincipleFlags() {

		// Simplicity
		const distSimplicity = Phaser.Math.Distance.Between(this.player.x, this.player.y, this.simplicityFlag.x, this.simplicityFlag.y);
		if (distSimplicity < 100 && !this.simplicityTriggered) {
			this.simplicityTriggered = true;
			this.simplicityText.setPosition(this.simplicityFlag.x - 200, this.simplicityFlag.y - 100).setVisible(true);
			this.tweens.add({
				targets: this.simplicityFlag,
				scaleX: 1.2,
				scaleY: 1.2,
				yoyo: true,
				repeat: 3,
				duration: 200
			});
			this.time.delayedCall(3000, () => this.simplicityText.setVisible(false));
		}

		// Communication
		const distStone = Phaser.Math.Distance.Between(this.player.x, this.player.y, this.talkingStone.x, this.talkingStone.y);
		if (distStone < 50 && this.upKey.isDown && !this.communicationTriggered) {
			this.communicationTriggered = true;
			this.communicationText.setPosition(this.talkingStone.x - 200, this.talkingStone.y - 100).setVisible(true);
			this.time.delayedCall(3000, () => {
				this.communicationText.setVisible(false);
				this.bridge.setVisible(true);
			});
		}

		// Feedback
		if (this.feedbackTokens.filter(t => t.active).length == 0 && !this.feedbackTriggered) {
			this.feedbackTriggered = true;
			this.feedbackText.setPosition(this.feedbackFlag.x - 200, this.feedbackFlag.y - 100).setVisible(true);
			this.time.delayedCall(3000, () => this.feedbackText.setVisible(false));
		}

		// Courage
		const distCourage = Phaser.Math.Distance.Between(this.player.x, this.player.y, this.courageFlag.x, this.courageFlag.y);
		if (distCourage < 100 && !this.courageTriggered) {
			this.courageTriggered = true;
			this.courageText.setPosition(this.courageFlag.x - 200, this.courageFlag.y - 100).setVisible(true);
			this.time.delayedCall(3000, () => this.courageText.setVisible(false));
		}

		// Respect
		const distRespect = Phaser.Math.Distance.Between(this.player.x, this.player.y, this.respectFlag.x, this.respectFlag.y);
		if (distRespect < 100 && !this.respectTriggered) {
			this.respectTriggered = true;
			this.respectText.setPosition(this.respectFlag.x - 200, this.respectFlag.y - 100).setVisible(true);
			this.time.delayedCall(3000, () => {
				this.respectText.setVisible(false);
				this.showEndScreen();
			});
		}

	}

	private addAdditionalPlatforms() {

		// Section 1: Simplicity - short gap after initial platform
		// Gap from x=374 to x=500, then small platform at x=500
		const p_simplicity = this.add.image(500, 640, "volcano", "Volcano Level Set_Platformer - Ground 12.png") as Phaser.GameObjects.Image & { body: Phaser.Physics.Arcade.Body };
		this.physics.add.existing(p_simplicity, false);
		p_simplicity.body.checkCollision.down = false;
		p_simplicity.body.checkCollision.left = false;
		p_simplicity.body.checkCollision.right = false;
		p_simplicity.body.pushable = false;
		p_simplicity.body.immovable = true;
		p_simplicity.body.setOffset(0, 8);
		p_simplicity.body.setSize(256, 32, false);
		this.platformsLayer.add(p_simplicity);
		this.player.platforms.push(p_simplicity);

		// Flag for Simplicity at x=600
		this.simplicityFlag = this.add.image(600, 526, "volcano", "Volcano Level Set_Environment - White Flag.png");
		this.platformTopItemsLayer.add(this.simplicityFlag);

		// Section 2: Communication - two platforms at x=800 and x=900, sign in center
		const p_comm1 = this.add.image(800, 640, "volcano", "Volcano Level Set_Platformer - Ground 12.png") as Phaser.GameObjects.Image & { body: Phaser.Physics.Arcade.Body };
		this.physics.add.existing(p_comm1, false);
		p_comm1.body.checkCollision.down = false;
		p_comm1.body.checkCollision.left = false;
		p_comm1.body.checkCollision.right = false;
		p_comm1.body.pushable = false;
		p_comm1.body.immovable = true;
		p_comm1.body.setOffset(0, 8);
		p_comm1.body.setSize(128, 32, false);
		this.platformsLayer.add(p_comm1);
		this.player.platforms.push(p_comm1);

		const p_comm2 = this.add.image(900, 500, "volcano", "Volcano Level Set_Platformer - Ground 12.png") as Phaser.GameObjects.Image & { body: Phaser.Physics.Arcade.Body };
		this.physics.add.existing(p_comm2, false);
		p_comm2.body.checkCollision.down = false;
		p_comm2.body.checkCollision.left = false;
		p_comm2.body.checkCollision.right = false;
		p_comm2.body.pushable = false;
		p_comm2.body.immovable = true;
		p_comm2.body.setOffset(0, 8);
		p_comm2.body.setSize(128, 32, false);
		this.platformsLayer.add(p_comm2);
		this.player.platforms.push(p_comm2);

		// Talking stone/sign at x=850, y=570
		this.talkingStone = this.add.image(850, 570, "volcano", "Volcano Level Set_Environment - Signpost 01.png");
		this.platformTopItemsLayer.add(this.talkingStone);

		// Bridge (initially invisible) at x=900, y=570
		this.bridge = this.add.image(900, 570, "volcano", "Volcano Level Set_Platformer - Ground 12.png").setVisible(false) as Phaser.GameObjects.Image & { body: Phaser.Physics.Arcade.Body };
		this.physics.add.existing(this.bridge, false);
		(this.bridge.body as Phaser.Physics.Arcade.Body).checkCollision.down = false;
		(this.bridge.body as Phaser.Physics.Arcade.Body).checkCollision.left = false;
		(this.bridge.body as Phaser.Physics.Arcade.Body).checkCollision.right = false;
		(this.bridge.body as Phaser.Physics.Arcade.Body).pushable = false;
		(this.bridge.body as Phaser.Physics.Arcade.Body).immovable = true;
		(this.bridge.body as Phaser.Physics.Arcade.Body).setOffset(0, 8);
		(this.bridge.body as Phaser.Physics.Arcade.Body).setSize(128, 32, false);
		this.platformsLayer.add(this.bridge);
		this.player.platforms.push(this.bridge);

		// Flag for Communication at x=1100
		this.communicationFlag = this.add.image(1100, 526, "volcano", "Volcano Level Set_Environment - White Flag.png");
		this.platformTopItemsLayer.add(this.communicationFlag);

		// Section 3: Feedback - three quick platforms at x=1300, 1350, 1400 with tokens
		const p_feed1 = this.add.image(1300, 640, "volcano", "Volcano Level Set_Platformer - Ground 12.png") as Phaser.GameObjects.Image & { body: Phaser.Physics.Arcade.Body };
		this.physics.add.existing(p_feed1, false);
		p_feed1.body.checkCollision.down = false;
		p_feed1.body.checkCollision.left = false;
		p_feed1.body.checkCollision.right = false;
		p_feed1.body.pushable = false;
		p_feed1.body.immovable = true;
		p_feed1.body.setOffset(0, 8);
		p_feed1.body.setSize(64, 32, false);
		this.platformsLayer.add(p_feed1);
		this.player.platforms.push(p_feed1);

		const p_feed2 = this.add.image(1350, 600, "volcano", "Volcano Level Set_Platformer - Ground 12.png") as Phaser.GameObjects.Image & { body: Phaser.Physics.Arcade.Body };
		this.physics.add.existing(p_feed2, false);
		p_feed2.body.checkCollision.down = false;
		p_feed2.body.checkCollision.left = false;
		p_feed2.body.checkCollision.right = false;
		p_feed2.body.pushable = false;
		p_feed2.body.immovable = true;
		p_feed2.body.setOffset(0, 8);
		p_feed2.body.setSize(64, 32, false);
		this.platformsLayer.add(p_feed2);
		this.player.platforms.push(p_feed2);

		const p_feed3 = this.add.image(1400, 560, "volcano", "Volcano Level Set_Platformer - Ground 12.png") as Phaser.GameObjects.Image & { body: Phaser.Physics.Arcade.Body };
		this.physics.add.existing(p_feed3, false);
		p_feed3.body.checkCollision.down = false;
		p_feed3.body.checkCollision.left = false;
		p_feed3.body.checkCollision.right = false;
		p_feed3.body.pushable = false;
		p_feed3.body.immovable = true;
		p_feed3.body.setOffset(0, 8);
		p_feed3.body.setSize(64, 32, false);
		this.platformsLayer.add(p_feed3);
		this.player.platforms.push(p_feed3);

		// Tokens on platforms
		this.feedbackTokens = [
			new Token(this, 1300, 580),
			new Token(this, 1350, 540),
			new Token(this, 1400, 500)
		];
		this.feedbackTokens.forEach(token => {
			this.pickItemsLayer.add(token);
			this.player.foodItems.push(token); // Assuming Token works like FoodItem
		});

		// Flag for Feedback at x=1500
		this.feedbackFlag = this.add.image(1500, 526, "volcano", "Volcano Level Set_Environment - White Flag.png");
		this.platformTopItemsLayer.add(this.feedbackFlag);

		// Section 4: Courage - higher cliff at x=1700
		const p_courage = this.add.image(1700, 400, "volcano", "Volcano Level Set_Platformer - Ground 12.png") as Phaser.GameObjects.Image & { body: Phaser.Physics.Arcade.Body };
		this.physics.add.existing(p_courage, false);
		p_courage.body.checkCollision.down = false;
		p_courage.body.checkCollision.left = false;
		p_courage.body.checkCollision.right = false;
		p_courage.body.pushable = false;
		p_courage.body.immovable = true;
		p_courage.body.setOffset(0, 8);
		p_courage.body.setSize(256, 32, false);
		this.platformsLayer.add(p_courage);
		this.player.platforms.push(p_courage);

		// Flag for Courage at x=1800
		this.courageFlag = this.add.image(1800, 286, "volcano", "Volcano Level Set_Environment - White Flag.png");
		this.platformTopItemsLayer.add(this.courageFlag);

		// Section 5: Respect - wide plateau at x=2000
		const p_respect = this.add.image(2000, 640, "volcano", "Volcano Level Set_Platformer - Ground 11.png") as Phaser.GameObjects.Image & { body: Phaser.Physics.Arcade.Body };
		this.physics.add.existing(p_respect, false);
		p_respect.body.checkCollision.down = false;
		p_respect.body.checkCollision.left = false;
		p_respect.body.checkCollision.right = false;
		p_respect.body.pushable = false;
		p_respect.body.immovable = true;
		p_respect.body.setOffset(0, 8);
		p_respect.body.setSize(512, 32, false);
		this.platformsLayer.add(p_respect);
		this.player.platforms.push(p_respect);

		// Decorations: flowers and birds
		this.add.image(2050, 600, "volcano", "Volcano Level Set_Environment - Skull.png").setTint(0x00ff00); // Green flower
		this.add.image(2150, 600, "volcano", "Volcano Level Set_Environment - Skull.png").setTint(0xff00ff); // Purple flower

		// Final flag at x=2200
		this.respectFlag = this.add.image(2200, 526, "volcano", "Volcano Level Set_Environment - White Flag.png");
		this.platformTopItemsLayer.add(this.respectFlag);

	}

	private showEndScreen() {

		const panel = this.add.rectangle(this.cameras.main.width / 2, this.cameras.main.height / 2, 400, 200, 0x000000, 0.8);
		const message = this.add.text(panel.x, panel.y - 50, "Well done! Level complete.", { fontSize: '24px', color: '#ffffff', align: 'center' }).setOrigin(0.5);

		this.time.delayedCall(3000, () => {
			const progress = JSON.parse(localStorage.getItem('dinoGameProgress') || '{"intro":false,"xp":false,"jump":false}');
			progress.xp = true;
			localStorage.setItem('dinoGameProgress', JSON.stringify(progress));
			this.scene.start('LevelSelection');
		});

	}

	/* END-USER-CODE */
}

/* END OF COMPILED CODE */

// You can write more code here
