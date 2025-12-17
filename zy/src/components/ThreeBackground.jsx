import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

// Refined Material - Dark Grey with Opacity
const trainMaterial = new THREE.MeshBasicMaterial({ color: '#2a2a2a', transparent: true, opacity: 0.6 });
const planeMaterial = new THREE.MeshBasicMaterial({ color: '#1a1a1a', transparent: true, opacity: 0.5 });

const PlaneDiagonal = ({ startPos, endPos, speed = 5, scale = 1, delay = 0 }) => {
    const group = useRef();
    const time = useRef(0);

    // Calculate direction and rotation
    const start = new THREE.Vector3(...startPos);
    const end = new THREE.Vector3(...endPos);
    const direction = new THREE.Vector3().subVectors(end, start).normalize();
    const distance = start.distanceTo(end);

    // Calculate rotation to face direction (simple z-rotation for 2D plane look)
    const angle = Math.atan2(direction.y, direction.x);

    useFrame((state, delta) => {
        if (!group.current) return;
        time.current += delta;

        if (time.current < delay) {
            group.current.visible = false;
            return;
        }
        group.current.visible = true;

        // Move along direction
        group.current.position.add(direction.clone().multiplyScalar(speed * delta));

        // Banking effect
        group.current.rotation.z = angle + Math.sin(state.clock.elapsedTime * 2) * 0.05;
        group.current.rotation.x = Math.sin(state.clock.elapsedTime * 2) * 0.1;

        // Check distance traveled or simplified check bounds
        const currentDist = group.current.position.distanceTo(start);
        if (currentDist > distance + 10) {
            group.current.position.copy(start);
        }
    });

    return (
        <group ref={group} position={startPos} scale={[scale, scale, scale]}>
            {/* Fuselage */}
            <mesh rotation={[0, 0, -1.57]} material={planeMaterial}>
                <capsuleGeometry args={[0.5, 6, 4, 16]} />
            </mesh>
            {/* Wings */}
            <mesh position={[0.5, 0, 0]} rotation={[1.57, -0.2, 0]} material={planeMaterial}>
                <boxGeometry args={[2.5, 0.05, 5]} />
            </mesh>
            {/* Tail */}
            <mesh position={[-2.5, 1, 0]} rotation={[0, 0, 0.5]} material={planeMaterial}>
                <boxGeometry args={[1, 1.8, 0.05]} />
            </mesh>
        </group>
    );
};

const TrainRefined = ({ position = [0, 0, 0], speed = 5, scale = 1, delay = 0 }) => {
    const group = useRef();
    const { viewport } = useThree();
    const width = viewport.width;
    const time = useRef(0);

    useFrame((state, delta) => {
        if (!group.current) return;
        time.current += delta;
        if (time.current < delay) return;

        group.current.position.x += speed * delta;
        if (group.current.position.x > width / 2 + 30) {
            group.current.position.x = -width / 2 - 30;
        }
    });

    return (
        <group ref={group} position={position} scale={[scale, scale, scale]}>
            {/* Bullet Train Nose */}
            <mesh position={[4, 0.5, 0]} rotation={[0, 0, -0.5]} material={trainMaterial}>
                <coneGeometry args={[0.8, 3, 32]} />
            </mesh>

            {/* Main Engine Body */}
            <mesh position={[2, 0.5, 0]} material={trainMaterial}>
                <boxGeometry args={[3, 1.1, 1]} />
            </mesh>

            {/* Wagons */}
            {[0, -2.1, -4.2, -6.3, -8.4, -10.5, -12.6, -14.7].map((x, i) => (
                <group key={i} position={[x, 0, 0]}>
                    <mesh position={[0, 0.5, 0]} material={trainMaterial}>
                        <boxGeometry args={[2, 1.1, 1]} />
                    </mesh>
                    {/* Connector */}
                    <mesh position={[1.05, 0.3, 0]} material={trainMaterial}>
                        <boxGeometry args={[0.2, 0.4, 0.6]} />
                    </mesh>
                </group>
            ))}
        </group>
    );
}

export default function ThreeBackgroundComponent() {
    return (
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0, pointerEvents: 'none', overflow: 'hidden' }}>
            <Canvas camera={{ position: [0, 0, 20], fov: 35 }} resize={{ scroll: false }}>

                {/* Slow Train moving across bottom */}
                <TrainRefined position={[-20, -7, 0]} speed={4} scale={1.5} /> {/* Speed reduced to 4 */}

                {/* Diagonal Planes */}
                {/* Left-Upper to Right-Down */}
                <PlaneDiagonal
                    startPos={[-16, 8, 0]}
                    endPos={[16, -2, 0]}
                    speed={12}
                    scale={1}
                />

                {/* Left-Bottom to Right-Top */}
                <PlaneDiagonal
                    startPos={[-16, -4, -2]}
                    endPos={[16, 8, -2]}
                    speed={10}
                    scale={0.8}
                    delay={3}
                />

            </Canvas>
        </div>
    );
}
