import { AnimatedSprite, Texture } from "pixi.js";
import { gsap } from "gsap";

export default class Player {
	constructor(assets, scene, background, si, hitSound) {
		this.ninja = new AnimatedSprite(assets.ninja.animations["alien"]);
		this.ninja.anchor.set(0.5);
		this.ninja.x = 512;
		this.ninja.y = 768 - 150;
		this.ninja.buttonMode = true;
		this.ninja.zIndex = 2;
		this.ninja.animationSpeed = 0.5;
		this.ninja.play();
		
		scene.addChild(this.ninja);
		
		si.app.stage.eventMode = 'static';
		si.app.stage.on("pointerdown", (event) => {
			this.ninja.stop();
			this.ninja.texture = Texture.from("../assets/images/ninja-jump.png");
			
			let mXPos = event.global.x;
			mXPos > si.appWidth / 2 ? (this.ninja.scale.x = -1) : (this.ninja.scale.x = 1);
			
			let newPosition = event.getLocalPosition(background);
			
			gsap.to(this.ninja, {
				duration: 0.2,
				x: newPosition.x - 300,
				y: newPosition.y,
				ease: "Circ.easeOut",
				onComplete: () => {
					gsap.to(this.ninja, {
						duration: 0.2,
						x: 500,
						y: 768 - 150,
						ease: "Circ.easeOut",
					});
					
					this.ninja.play();
				},
			});
			
			hitSound.play();
		});
	}
}