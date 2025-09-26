import { Sprite, Ticker } from "pixi.js";
import { howler } from "howler";
import { gsap } from "gsap";
import Stage from "./Stage.js";
import Player from "./Player.js";
import Play from "./Play.js";
import HitTest from "./HitTest.js";

export default class Game {
	constructor(assets) {
		let myStage = new Stage();
		this.play;
		this.player;
		this.ht = new HitTest();
		
		this.scene = myStage.scene;
		this.scene.sortableChildren = true;
		let background = myStage.bg;
		this.si = myStage.stageInfo;
		
		this.hitSound = new Howl({
			src: ["./assets/sound/effekt_swish.mp3"],
			volume: 0.5,
		});
		
		const bg = Sprite.from(assets.background);
		background.addChild(bg);
		
		this.play = new Play(assets, this.scene, this.si, this.hitSound);
		
		this.player = new Player(assets, this.scene, background, this.si, this.hitSound);
		
		let ticker = Ticker.shared;
		ticker.add((delta) => {
			if (this.play.enemy != undefined) {
				this.play.enemy.enemies.forEach((_enemy) => {
					if (this.ht.checkme(this.player.ninja, _enemy.getChildAt(1))) {
						const currentEnemySpritesheet = _enemy.getChildAt(0);
						currentEnemySpritesheet.state.setAnimation(0, "die", true);
					}
				});
			}
		});
	} // END constructor
} // END class
