import React from "react";

import { useRef, useEffect } from "react";

import birdScene from "../assets/3d/bird.glb";
import { useAnimations, useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";

const Bird = () => {
  const birdRef = useRef();
  const { scene, animations } = useGLTF(birdScene);
  const {actions} =useAnimations(animations, birdRef);
  
  useEffect(() =>{
    actions['Take 001'].play();
  }, [])

  useFrame(({clock, camera}) =>{
    
    // aggiorna la posizione y per simulare il volo in un wave di sin 
    birdRef.current.position.y = Math.sin(clock.elapsedTime) *0.2 +2

    // verifica se ariva a un certo punto ralativo alla camera 
    if(birdRef.current.position.x > camera.position.x + 10){
      // cambia la direzione e rota a 180 gradi su asi y
      birdRef.current.rotation.y = Math.PI;
    }else if(birdRef.current.position.x < camera.position.x -10){
      //cambia la direzione in avanti e reseta la rotazione
      birdRef.current.rotation.y = 0;
    }
     // aggiorna x a z basati su direzione 
    if(birdRef.current.rotation.y === 0){
      // avanti 
      birdRef.current.position.x += 0.01;
      birdRef.current.position.z -= 0.01;    
    }else{
      // indietro
      birdRef.current.position.x -= 0.01;
      birdRef.current.position.z += 0.01; 
    }
  })

  return (
    <mesh position={[-5, 2, 1]}
     scale={[0.003, 0.003, 0.003]}
      ref={birdRef}
    >
      <primitive object={scene} />
    </mesh>
  );
};

export default Bird;
