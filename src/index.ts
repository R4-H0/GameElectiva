import Phaser from "phaser";
import Level from "./scenes/Level";
import preloadAssetPackUrl from "../static/assets/preload-asset-pack.json";
import Preload from "./scenes/Preload";
import InitialScreen from "./scenes/InitialScreen";
import LevelSelect from "./scenes/LevelSelect";
import IntroLevel from "./scenes/IntroLevel";
import JumpChallenge from "./scenes/JumpChallenge";

class Boot extends Phaser.Scene {

    constructor() {
        super("Boot");
    }

    preload() {

        this.load.pack("pack", preloadAssetPackUrl);
    }

    create() {

       this.scene.start("Preload");
    }
}

window.addEventListener('load', function () {
	
	const game = new Phaser.Game({
		width: 1280,
		height: 720,
		backgroundColor: "#2f2f2f",
		scale: {
			mode: Phaser.Scale.ScaleModes.FIT,
			autoCenter: Phaser.Scale.Center.CENTER_BOTH
		},
		physics: {
			default: "arcade",
			arcade: {
			}
		},
		input: {
			activePointers: 2
		},
		scene: [Boot, Preload, InitialScreen, LevelSelect, IntroLevel, Level, JumpChallenge]
	});

	game.scene.start("Boot");
});