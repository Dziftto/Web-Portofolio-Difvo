"use client";

import "./lanyard.css";

import { Environment, Lightformer, useTexture } from "@react-three/drei";
import { Canvas, extend, useFrame, useThree } from "@react-three/fiber";
import type { RapierRigidBody } from "@react-three/rapier";
import {
  BallCollider,
  CuboidCollider,
  Physics,
  RigidBody,
  useRopeJoint,
  useSphericalJoint,
} from "@react-three/rapier";
import { MeshLineGeometry, MeshLineMaterial } from "meshline";
import React, { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

extend({ MeshLineGeometry, MeshLineMaterial });

type ElementRef = { current: (THREE.Mesh & { geometry?: { setPoints: (pts: THREE.Vector3[]) => void } }) | null };

const BLANK_PIXEL =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==";

interface LanyardProps {
  position?: [number, number, number];
  gravity?: [number, number, number];
  fov?: number;
  transparent?: boolean;
  frontImage?: string | null;
  backImage?: string | null;
  imageFit?: "cover" | "contain";
  lanyardImage?: string | null;
  lanyardWidth?: number;
}

export default function Lanyard({
  position = [0, 0, 14],
  gravity = [0, -40, 0],
  fov = 20,
  transparent = true,
  frontImage = "/me.jpeg",
  backImage = null,
  imageFit = "cover",
  lanyardImage = null,
  lanyardWidth = 1.2,
}: LanyardProps) {
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== "undefined" && window.innerWidth < 768
  );

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="lanyard-wrapper">
      <Canvas
        camera={{ position, fov }}
        dpr={[1, isMobile ? 1.5 : 2]}
        gl={{ alpha: transparent }}
        onCreated={({ gl }) =>
          gl.setClearColor(new THREE.Color(0x000000), transparent ? 0 : 1)
        }
      >
        <ambientLight intensity={Math.PI} />
        <Physics gravity={gravity} timeStep={isMobile ? 1 / 30 : 1 / 60}>
          <Band
            isMobile={isMobile}
            frontImage={frontImage}
            backImage={backImage}
            imageFit={imageFit}
            lanyardImage={lanyardImage}
            lanyardWidth={lanyardWidth}
          />
        </Physics>
        <Environment blur={0.75}>
          <Lightformer
            intensity={2}
            color="white"
            position={[0, -1, 5]}
            rotation={[0, 0, Math.PI / 3]}
            scale={[100, 0.1, 1]}
          />
          <Lightformer
            intensity={3}
            color="white"
            position={[-1, -1, 1]}
            rotation={[0, 0, Math.PI / 3]}
            scale={[100, 0.1, 1]}
          />
          <Lightformer
            intensity={3}
            color="white"
            position={[1, 1, 1]}
            rotation={[0, 0, Math.PI / 3]}
            scale={[100, 0.1, 1]}
          />
          <Lightformer
            intensity={10}
            color="white"
            position={[-10, 0, 14]}
            rotation={[0, Math.PI / 2, Math.PI / 3]}
            scale={[100, 10, 1]}
          />
        </Environment>
      </Canvas>
    </div>
  );
}

function Band({
  maxSpeed = 50,
  minSpeed = 0,
  isMobile = false,
  frontImage = "/me.jpeg",
  imageFit = "cover",
  lanyardImage = null,
  lanyardWidth = 1.2,
}: {
  maxSpeed?: number;
  minSpeed?: number;
  isMobile?: boolean;
  frontImage?: string | null;
  backImage?: string | null;
  imageFit?: "cover" | "contain";
  lanyardImage?: string | null;
  lanyardWidth?: number;
}) {
  const { size } = useThree();
  const band = useRef<ElementRef["current"]>(null);
  const fixed = useRef<RapierRigidBody>(null);
  const j1 = useRef<RapierRigidBody>(null);
  const j2 = useRef<RapierRigidBody>(null);
  const j3 = useRef<RapierRigidBody>(null);
  const card = useRef<RapierRigidBody>(null);

  const vec = useMemo(() => new THREE.Vector3(), []);
  const ang = useMemo(() => new THREE.Vector3(), []);
  const rot = useMemo(() => new THREE.Vector3(), []);
  const dir = useMemo(() => new THREE.Vector3(), []);

  const segmentProps = {
    type: "dynamic" as const,
    canSleep: true,
    colliders: false as const,
    angularDamping: 4,
    linearDamping: 4,
  };

  const frontTex = useTexture(frontImage || BLANK_PIXEL);

  const lanyardTex = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 64;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#FF5500";
      ctx.fillRect(0, 0, 512, 64);
      ctx.fillStyle = "#E03A00";
      for (let i = 0; i < 512; i += 16) {
        ctx.fillRect(i, 0, 8, 64);
      }
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "bold 20px monospace";
      ctx.fillText("DIFVO ERZA // UNESA", 20, 40);
      ctx.fillText("DIFVO ERZA // UNESA", 270, 40);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    return tex;
  }, []);

  const texture = useTexture(lanyardImage || BLANK_PIXEL);
  const activeLanyardTex = lanyardImage ? texture : lanyardTex;

  // Front face canvas texture (Single photo + "it's me! ✨" badge)
  const frontCardMap = useMemo(() => {
    const W = 1024;
    const H = 1440;
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    ctx.fillStyle = "#121215";
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = "#27272a";
    ctx.lineWidth = 16;
    ctx.strokeRect(12, 12, W - 24, H - 24);

    ctx.fillStyle = "#FF5500";
    ctx.fillRect(40, 40, W - 80, 80);
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "bold 34px monospace";
    ctx.textAlign = "left";
    ctx.fillText("ACCESS PASS // UNESA", 60, 94);

    if (frontImage && frontTex?.image) {
      const rx = 40;
      const ry = 150;
      const rw = W - 80;
      const rh = 840;
      const img = frontTex.image as HTMLImageElement;
      const pick = imageFit === "contain" ? Math.min : Math.max;
      const scale = pick(rw / img.width, rh / img.height);
      const dw = img.width * scale;
      const dh = img.height * scale;
      const dx = rx + (rw - dw) / 2;
      const dy = ry + (rh - dh) / 2;
      ctx.save();
      ctx.beginPath();
      ctx.rect(rx, ry, rw, rh);
      ctx.clip();
      ctx.drawImage(img, dx, dy, dw, dh);
      ctx.restore();

      ctx.strokeStyle = "#27272a";
      ctx.lineWidth = 6;
      ctx.strokeRect(rx, ry, rw, rh);
    }

    ctx.fillStyle = "#FF5500";
    ctx.beginPath();
    ctx.roundRect(W / 2 - 170, 1020, 340, 80, 40);
    ctx.fill();
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "bold 38px monospace";
    ctx.textAlign = "center";
    ctx.fillText("it's me! ✨", W / 2, 1074);

    ctx.fillStyle = "#E4E4E7";
    ctx.font = "bold 34px monospace";
    ctx.fillText("DIFVO ERZA G.", W / 2, 1160);
    ctx.fillStyle = "#A1A1AA";
    ctx.font = "24px monospace";
    ctx.fillText("UI/UX & FRONT-END", W / 2, 1205);

    ctx.fillStyle = "#52525B";
    const startX = 140;
    for (let i = 0; i < 31; i++) {
      const w = i % 3 === 0 ? 8 : i % 2 === 0 ? 4 : 12;
      ctx.fillRect(startX + i * 24, 1245, w, 45);
    }
    ctx.fillStyle = "#71717A";
    ctx.font = "20px monospace";
    ctx.fillText("ID: 2024-DE // VERIFIED", W / 2, 1340);

    const composite = new THREE.CanvasTexture(canvas);
    composite.colorSpace = THREE.SRGBColorSpace;
    composite.anisotropy = 16;
    composite.needsUpdate = true;
    return composite;
  }, [frontImage, imageFit, frontTex]);

  const backCardMap = useMemo(() => {
    const W = 1024;
    const H = 1440;
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    ctx.fillStyle = "#09090B";
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = "#27272A";
    ctx.lineWidth = 16;
    ctx.strokeRect(12, 12, W - 24, H - 24);

    ctx.fillStyle = "#FF5500";
    ctx.fillRect(40, 40, W - 80, 100);

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "bold 40px monospace";
    ctx.textAlign = "center";
    ctx.fillText("DIFVO ERZA G.", W / 2, 104);

    ctx.fillStyle = "#18181B";
    ctx.fillRect(60, 180, W - 120, 800);
    ctx.strokeStyle = "#FF5500";
    ctx.lineWidth = 6;
    ctx.strokeRect(60, 180, W - 120, 800);

    ctx.fillStyle = "#FF5500";
    ctx.font = "bold 110px monospace";
    ctx.fillText("UNESA", W / 2, 540);

    ctx.fillStyle = "#A1A1AA";
    ctx.font = "bold 32px monospace";
    ctx.fillText("UI/UX DESIGN &", W / 2, 640);
    ctx.fillText("FRONT-END DEV", W / 2, 690);

    ctx.fillStyle = "#52525B";
    const startX = 140;
    for (let i = 0; i < 31; i++) {
      const w = i % 3 === 0 ? 8 : i % 2 === 0 ? 4 : 12;
      ctx.fillRect(startX + i * 24, 1060, w, 80);
    }

    ctx.fillStyle = "#71717A";
    ctx.font = "24px monospace";
    ctx.fillText("DIFVOERZA@GMAIL.COM", W / 2, 1220);
    ctx.fillText("SURABAYA, INDONESIA", W / 2, 1270);

    const composite = new THREE.CanvasTexture(canvas);
    composite.colorSpace = THREE.SRGBColorSpace;
    composite.anisotropy = 16;
    composite.needsUpdate = true;
    return composite;
  }, []);

  const cardMaterials = useMemo(() => {
    const edgeMat = new THREE.MeshPhysicalMaterial({
      color: "#18181b",
      roughness: 0.5,
      metalness: 0.8,
    });
    const frontMat = new THREE.MeshPhysicalMaterial({
      map: frontCardMap || undefined,
      clearcoat: isMobile ? 0 : 1,
      clearcoatRoughness: 0.15,
      roughness: 0.8,
      metalness: 0.2,
    });
    const backMat = new THREE.MeshPhysicalMaterial({
      map: backCardMap || undefined,
      clearcoat: isMobile ? 0 : 1,
      clearcoatRoughness: 0.15,
      roughness: 0.8,
      metalness: 0.2,
    });
    return [edgeMat, edgeMat, edgeMat, edgeMat, frontMat, backMat];
  }, [frontCardMap, backCardMap, isMobile]);

  const cardGeometry = useMemo(
    () => new THREE.BoxGeometry(1.6, 2.25, 0.03),
    []
  );
  const clipGeometry = useMemo(
    () => new THREE.CylinderGeometry(0.08, 0.08, 0.2, 16),
    []
  );

  const curve = useMemo(() => {
    const c = new THREE.CatmullRomCurve3([
      new THREE.Vector3(),
      new THREE.Vector3(),
      new THREE.Vector3(),
      new THREE.Vector3(),
    ]);
    c.curveType = "chordal";
    return c;
  }, []);

  const [dragged, drag] = useState<THREE.Vector3 | false>(false);
  const [hovered, hover] = useState(false);

  // Rope joints: fixed anchor at Y = 3.2, 3 rope segments
  useRopeJoint(
    fixed as React.RefObject<RapierRigidBody>,
    j1 as React.RefObject<RapierRigidBody>,
    [[0, 0, 0], [0, 0, 0], 1]
  );
  useRopeJoint(
    j1 as React.RefObject<RapierRigidBody>,
    j2 as React.RefObject<RapierRigidBody>,
    [[0, 0, 0], [0, 0, 0], 1]
  );
  useRopeJoint(
    j2 as React.RefObject<RapierRigidBody>,
    j3 as React.RefObject<RapierRigidBody>,
    [[0, 0, 0], [0, 0, 0], 1]
  );
  // Attach j3 EXACTLY to metal ring clip at Y = 1.455 relative to card center!
  useSphericalJoint(
    j3 as React.RefObject<RapierRigidBody>,
    card as React.RefObject<RapierRigidBody>,
    [[0, 0, 0], [0, 1.455, 0]]
  );

  useEffect(() => {
    if (hovered) {
      document.body.style.cursor = dragged ? "grabbing" : "grab";
      return () => void (document.body.style.cursor = "auto");
    }
  }, [hovered, dragged]);

  useFrame((state, delta) => {
    if (dragged) {
      vec.set(state.pointer.x, state.pointer.y, 0.5).unproject(state.camera);
      dir.copy(vec).sub(state.camera.position).normalize();
      vec.add(dir.multiplyScalar(state.camera.position.length()));
      [card, j1, j2, j3, fixed].forEach((ref) => ref.current?.wakeUp());
      card.current?.setNextKinematicTranslation({
        x: vec.x - dragged.x,
        y: vec.y - dragged.y,
        z: vec.z - dragged.z,
      });
    }
    if (
      fixed.current &&
      card.current &&
      j1.current &&
      j2.current &&
      j3.current &&
      band.current
    ) {
      [j1, j2].forEach((ref) => {
        const item = ref.current as unknown as {
          lerped?: THREE.Vector3;
          translation: () => THREE.Vector3;
        };
        if (!item.lerped) item.lerped = new THREE.Vector3().copy(item.translation());
        const clampedDistance = Math.max(
          0.1,
          Math.min(1, item.lerped.distanceTo(item.translation()))
        );
        item.lerped.lerp(
          item.translation(),
          delta * (minSpeed + clampedDistance * (maxSpeed - minSpeed))
        );
      });
      curve.points[0].copy(j3.current.translation());
      curve.points[1].copy((j2.current as unknown as { lerped: THREE.Vector3 }).lerped);
      curve.points[2].copy((j1.current as unknown as { lerped: THREE.Vector3 }).lerped);
      curve.points[3].copy(fixed.current.translation());
      band.current.geometry?.setPoints(curve.getPoints(isMobile ? 16 : 32));
      ang.copy(card.current.angvel());
      rot.copy(card.current.rotation());
      card.current.setAngvel(
        {
          x: ang.x,
          y: ang.y - rot.y * 0.25,
          z: ang.z,
        },
        true
      );
    }
  });

  return (
    <>
      {/* Position anchor group at Y = 3.2 so strap originates from top of browser */}
      <group position={[0, 3.2, 0]}>
        <RigidBody ref={fixed} {...segmentProps} type="fixed" />
        <RigidBody position={[0.5, 0, 0]} ref={j1} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[1, 0, 0]} ref={j2} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[1.5, 0, 0]} ref={j3} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody
          position={[2, 0, 0]}
          ref={card}
          {...segmentProps}
          type={dragged ? "kinematicPosition" : "dynamic"}
        >
          <CuboidCollider args={[0.8, 1.125, 0.01]} />
          <group
            scale={2.25}
            position={[0, -1.2, -0.05]}
            onPointerOver={() => hover(true)}
            onPointerOut={() => hover(false)}
            onPointerUp={(e) => {
              (e.target as HTMLElement).releasePointerCapture(e.pointerId);
              drag(false);
            }}
            onPointerDown={(e) => {
              (e.target as HTMLElement).setPointerCapture(e.pointerId);
              const cardTranslation = card.current?.translation() || new THREE.Vector3();
              drag(new THREE.Vector3().copy(e.point).sub(vec.copy(cardTranslation)));
            }}
          >
            {/* Card Mesh (1.6 x 2.25 x 0.03 at scale 2.25) */}
            <mesh geometry={cardGeometry} material={cardMaterials} />

            {/* Metal Ring Clip at exact top edge of card */}
            <mesh geometry={clipGeometry} position={[0, 1.18, 0]}>
              <meshStandardMaterial
                color="#888888"
                roughness={0.3}
                metalness={0.9}
              />
            </mesh>
          </group>
        </RigidBody>
      </group>

      {/* Lanyard Strap Mesh */}
      <mesh ref={band}>
        {React.createElement("meshLineGeometry")}
        {React.createElement("meshLineMaterial", {
          color: "white",
          depthTest: false,
          resolution: [size.width, size.height],
          useMap: true,
          map: activeLanyardTex,
          repeat: [-4, 1],
          lineWidth: lanyardWidth,
        })}
      </mesh>
    </>
  );
}
