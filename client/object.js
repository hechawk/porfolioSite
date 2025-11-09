import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { scene } from './main';

const loader = new GLTFLoader();
const dracoLoader = new DRACOLoader();
dracoLoader.setDecoderPath( '/examples/jsm/libs/draco/' );
loader.setDRACOLoader( dracoLoader );

export let SceneObjects = [];

export async function CreateObject(name) {
    loader.load(
        `models/${name}.glb`,
    function ( gltf ) {
        console.log(gltf);
        const model = gltf.scene;
        scene.add(model);
        const animations = gltf.animations;
        const mixer = new THREE.AnimationMixer(model);
        const animationsMap = new Map();
        animations.filter(a => a.name != "TPose").forEach(a => {
            animationsMap.set(a.name, mixer.clipAction(a));
        })
        SceneObjects.push(new GameObject(name, model, mixer, animationsMap));
    });

    return SceneObjects[SceneObjects.length - 1];
}

export class GameObject {
    constructor(name, model, mixer, animations, initialAnimName = null) {
        this.name = name;
        this.model = model;
        this.mixer = mixer;
        this.animations = animations;
        this.currentAction;
        this.loaded = false;
        if (initialAnimName != null) {
            this.setAnimationState(initialAnimName);
        }
    }

    setAnimationState(animationName, loop = Infinity) {
        if (this.currentAction != null) {
            let oldAnim = this.currentAction;
            this.currentAction = this.animations.get(animationName);
            this.currentAction.setLoop(THREE.LoopRepeat, loop);
            this.currentAction.clampWhenFinished = true;
            this.currentAction.play();
            if (oldAnim != null) {
                oldAnim.stop();
            }
        }
    }

    getAnimationState() {
        return this.currentAction._clip.name;
    }

    update(delta) {
        this.mixer.update(delta);
    }
}

export function getObject(name) {
    return SceneObjects.find((object) => object.name == name);
}