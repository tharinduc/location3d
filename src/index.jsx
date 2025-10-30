import { createRoot } from "react-dom/client";
import React, { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import "./styles.css";

function handleEmptyLocations(isEmpty) {
  if (isEmpty) {
    return <meshBasicMaterial wireframe={true} />
  } else {
    return <meshStandardMaterial color="orange" />
  }
}

function Box(props) {
  // This reference will give us direct access to the mesh
  const meshRef = useRef();
  let log = true;
  // Set up state for the hovered and active state
  const [hovered, setHover] = useState(false);
  const [active, setActive] = useState(false);
  const [empty, setEmpty] = useState(props.empty);
  // Subscribe this component to the render-loop, rotate the mesh every frame
  //useFrame((state, delta) => (meshRef.current.rotation.x += delta));
  useFrame((state, delta) => {
    const y = Math.sin(state.clock.elapsedTime);
      //console.log("y: " + y);
    if (y < 0) {
      //console.log(meshRef);
      meshRef.current.material.color.r = 0;
      meshRef.current.material.color.g = 0;
      meshRef.current.material.color.b = 0;
    } else {
      meshRef.current.material.color.r = y;
      meshRef.current.material.color.g = 1;
      meshRef.current.material.color.b = 25;
    }
    if (log) {
      console.log(meshRef.current.material);
    }
    log = false;
  });
  // Return view, these are regular three.js elements expressed in JSX
  return (
    <mesh
      {...props}
      ref={meshRef}
      scale={active ? 1.5 : 1}
      //onClick={(event) => setActive(!active)}
      //onPointerOver={(event) => setHover(true)}
      //onPointerOut={(event) => setHover(false)}
    >
      <boxGeometry args={[1, 1, 1]} />
      {handleEmptyLocations(empty)}
    </mesh>
  );
}

function Matrix3D(props) {
  const meshRef = useRef();
  let elements = [];
  const columns = 6;
  const rows = 10;
  const depth = 10;
  const colSpace = 3;
  const rowSpace = 3;
  const depthSpace = 3;
  for (let i = 0; i < columns; i++) {
    for (let j = 0; j < rows; j++) {
      for (let k = 0; k < depth; k++) {
        const x = i * colSpace;
        const y = j * rowSpace;
        const z = k * depthSpace;
        const empty = i % 2;
        elements.push(<Box position={[x, y, z]} empty={empty} />);
      }
    }
  }

  return (
    <mesh
      {...props}
      ref={meshRef}
      scale={1}
    >
      {elements}
    </mesh>
  );
}

createRoot(document.getElementById("root")).render(
  <Canvas>
    <ambientLight intensity={Math.PI / 2} />
    <spotLight
      position={[10, 10, 10]}
      angle={0.15}
      penumbra={1}
      decay={0}
      intensity={Math.PI}
    />
    <pointLight position={[-10, -10, -10]} decay={0} intensity={Math.PI} />
    <Matrix3D width={3.0} height={3.0} depth={3.0} size={3} />
    <OrbitControls />
  </Canvas>,
);
