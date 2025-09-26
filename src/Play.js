import { Sprite } from "pixi.js";
import { gsap } from "gsap";
import Enemy from "./Enemy.js";

export default class Play {
	constructor(assets, scene, si, hitSound) {
		this.enemy;
		const play = Sprite.from(assets.play);
		play.anchor.set(0.5);
		play.x = 512;
		play.y = 250;
		play.eventMode = 'static';
		play.buttonMode = true;
		
		scene.addChild(play);
		
		play.on("pointerdown", (event) => {
			this.enemy = new Enemy(assets, scene);
			event.stopPropagation();
			si.app.stage.eventMode = 'static';
			
			gsap.to(event.currentTarget, {
				duration: 0.5,
				delay: 0.2,
				y: play.y - 350,
				ease: "Elastic.easeInOut",
			});
			
			let timerid = setTimeout(() => {
				hitSound.play();
			}, 250);
		});
	}
}