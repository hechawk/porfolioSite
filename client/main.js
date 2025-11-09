import * as THREE from 'three';
import { io } from 'socket.io-client';
import {GameObject, CreateObject, SceneObjects, getObject} from './object.js'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

export const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
const renderer = new THREE.WebGLRenderer();
renderer.setPixelRatio(window.devicePixelRatio);
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

renderer.physicallyCorrectLights = true;

camera.position.z = 50;
camera.position.y = 50;

// const light = new THREE.AmbientLight( 0x404040 , 10); // soft white light
// scene.add( light );

const clock = new THREE.Clock();
let delta;


const controls = new OrbitControls( camera, renderer.domElement );
controls.update();


const player = CreateObject("player");
const testScene = CreateObject("testScene");


function animate() {
  delta = clock.getDelta();

  SceneObjects.forEach(object => {
    object.update(delta);
    if (!object.loaded) {
      object.setAnimationState("Idle", THREE.LoopRepeat);
      object.loaded = true;
    }
  })

  controls.update();

  requestAnimationFrame(animate);
  renderer.render(scene, camera);
}
animate();

window.addEventListener("resize", () => {
	camera.aspect = window.innerWidth / window.innerHeight;
	camera.updateProjectionMatrix();
	renderer.setSize( window.innerWidth, window.innerHeight );
})

export let map = {};

onkeydown = onkeyup = function(e){
    map[e.key] = e.type == 'keydown';
    let player = getObject("player");
    let state;
    console.log(player.getAnimationState());
    if (map["w"] && map["a"]){
      state = "ForwardLeft";
    } else if (map["w"] && map["d"]){
      state = "ForwardRight";
    } else if (map["w"]){
      state = "RunStraight";
    } else {
      state = "Idle";
    }

    if (state != player.getAnimationState()) {
      player.setAnimationState(state);
    }
}