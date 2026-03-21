"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import * as THREE from "three";

export default function FarmTour() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (!canvasRef.current) return;

    // ═══════════════════════════════════════════════════════════════
    //  ROYAL SUPERFEED — 3D FARM TOUR
    // ═══════════════════════════════════════════════════════════════

    const cur = document.getElementById("cur");
    const curRing = document.getElementById("cur-ring");

    const handleMouseMove = (e: MouseEvent) => {
      if (cur) {
        cur.style.left = e.clientX + "px";
        cur.style.top = e.clientY + "px";
      }
      if (curRing) {
        curRing.style.left = e.clientX + "px";
        curRing.style.top = e.clientY + "px";
      }
    };

    document.addEventListener("mousemove", handleMouseMove);

    function lerp(a: number, b: number, t: number) {
      return a + (b - a) * t;
    }

    function clamp(v: number, lo: number, hi: number) {
      return Math.max(lo, Math.min(hi, v));
    }

    function rand(lo: number, hi: number) {
      return lo + Math.random() * (hi - lo);
    }

    // ── RENDERER ────────────────────────────────────────────────────
    const canvas = canvasRef.current;
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0c0d08);
    scene.fog = new THREE.Fog(0x0c0d08, 22, 38);

    const camera = new THREE.PerspectiveCamera(
      58,
      window.innerWidth / window.innerHeight,
      0.05,
      80
    );
    camera.position.set(0, 2.5, 16);

    function onResize() {
      renderer.setSize(window.innerWidth, window.innerHeight, false);
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
    }

    window.addEventListener("resize", onResize);
    onResize();

    // ── LIGHTS ──────────────────────────────────────────────────────
    scene.add(new THREE.AmbientLight(0xfff5dd, 0.7));

    const sun = new THREE.DirectionalLight(0xfff0cc, 2.0);
    sun.position.set(2, 8, 4);
    sun.castShadow = true;
    sun.shadow.mapSize.width = 2048;
    sun.shadow.mapSize.height = 2048;
    sun.shadow.camera.left = -16;
    sun.shadow.camera.right = 16;
    sun.shadow.camera.top = 10;
    sun.shadow.camera.bottom = -6;
    sun.shadow.camera.far = 40;
    sun.shadow.bias = -0.001;
    scene.add(sun);

    const ledXs = [-2.8, -0.9, 0.9, 2.8];
    for (let li = 0; li < ledXs.length; li++) {
      const pl = new THREE.PointLight(0xfff5cc, 1.0, 14);
      pl.position.set(ledXs[li], 3.9, 0);
      scene.add(pl);
    }

    const fillL = new THREE.PointLight(0xffcc66, 0.4, 30);
    fillL.position.set(0, 1.5, 0);
    scene.add(fillL);

    // ── MATERIALS ───────────────────────────────────────────────────
    const woodColors = [
      0x8b5e38, 0x7a5230, 0x9c6b42, 0x6e4828,
      0xa07040, 0x855535, 0x7c5535, 0x935f3a,
    ];

    const matMetalGray = new THREE.MeshStandardMaterial({
      color: 0x8a9290,
      roughness: 0.35,
      metalness: 0.75,
    });
    const matMetalDark = new THREE.MeshStandardMaterial({
      color: 0x4a5252,
      roughness: 0.3,
      metalness: 0.85,
    });
    const matWall = new THREE.MeshStandardMaterial({
      color: 0x8c5e38,
      roughness: 0.82,
      metalness: 0,
    });
    const matRoof = new THREE.MeshStandardMaterial({
      color: 0x6a5840,
      roughness: 0.55,
      metalness: 0.5,
    });
    const matWire = new THREE.MeshStandardMaterial({
      color: 0xa8b8a8,
      roughness: 0.3,
      metalness: 0.8,
    });
    const matWireFrame = new THREE.MeshStandardMaterial({
      color: 0x8a9a8a,
      roughness: 0.25,
      metalness: 0.85,
    });
    const matConvTrough = new THREE.MeshStandardMaterial({
      color: 0x707870,
      roughness: 0.4,
      metalness: 0.7,
    });
    const matConvBelt = new THREE.MeshStandardMaterial({
      color: 0x505848,
      roughness: 0.8,
      metalness: 0.2,
    });
    const matEggW = new THREE.MeshStandardMaterial({
      color: 0xf2e8d0,
      roughness: 0.5,
      metalness: 0,
    });
    const matEggB = new THREE.MeshStandardMaterial({
      color: 0xc07838,
      roughness: 0.45,
      metalness: 0,
    });
    const matHenBody = new THREE.MeshStandardMaterial({
      color: 0xb86820,
      roughness: 0.9,
      metalness: 0,
      flatShading: true,
    });
    const matHenWing = new THREE.MeshStandardMaterial({
      color: 0x9a5218,
      roughness: 0.9,
      metalness: 0,
      flatShading: true,
    });
    const matComb = new THREE.MeshStandardMaterial({
      color: 0xcc1818,
      roughness: 0.8,
      metalness: 0,
    });
    const matBeak = new THREE.MeshStandardMaterial({
      color: 0xd4a030,
      roughness: 0.8,
      metalness: 0,
    });
    const matPupil = new THREE.MeshStandardMaterial({
      color: 0x080808,
      roughness: 0.5,
      metalness: 0,
    });
    const matLeg = new THREE.MeshStandardMaterial({
      color: 0xd4a030,
      roughness: 0.8,
      metalness: 0,
    });
    const matFeedYellow = new THREE.MeshStandardMaterial({
      color: 0xd4a030,
      roughness: 1,
      metalness: 0,
    });
    const matFeedTrough = new THREE.MeshStandardMaterial({
      color: 0x607060,
      roughness: 0.6,
      metalness: 0.5,
    });
    const matLED = new THREE.MeshStandardMaterial({
      color: 0xfffff0,
      emissive: new THREE.Color(0xffeeaa),
      emissiveIntensity: 2,
      roughness: 0.1,
    });
    const matFanBody = new THREE.MeshStandardMaterial({
      color: 0x353d3d,
      roughness: 0.6,
      metalness: 0.75,
    });
    const matFanBlade = new THREE.MeshStandardMaterial({
      color: 0x505c5c,
      roughness: 0.4,
      metalness: 0.8,
    });
    const matWaterPipe = new THREE.MeshStandardMaterial({
      color: 0x6088a8,
      roughness: 0.3,
      metalness: 0.7,
    });
    const matSubFloor = new THREE.MeshStandardMaterial({
      color: 0x2a1508,
      roughness: 1,
      metalness: 0,
    });

    // ── BARN DIMENSIONS ─────────────────────────────────────────────
    const BW = 10,
      BH = 5.2,
      BD = 28;

    // ── WOODEN PLANK FLOOR ──────────────────────────────────────────
    const PLANK_W = 0.22,
      PLANK_H = 0.028,
      PLANK_GAP = 0.008;
    const numPlanks = Math.floor(BW / (PLANK_W + PLANK_GAP));

    const subFloor = new THREE.Mesh(
      new THREE.PlaneGeometry(BW, BD),
      matSubFloor
    );
    subFloor.rotation.x = -Math.PI / 2;
    subFloor.position.y = -0.001;
    subFloor.receiveShadow = true;
    scene.add(subFloor);

    for (let pi = 0; pi < numPlanks; pi++) {
      const px = -BW / 2 + (PLANK_W / 2) + pi * (PLANK_W + PLANK_GAP);
      const pColor = woodColors[pi % woodColors.length];
      const plankMat = new THREE.MeshStandardMaterial({
        color: pColor,
        roughness: 0.78 + Math.random() * 0.12,
        metalness: 0,
      });
      let z2 = -BD / 2;
      while (z2 < BD / 2) {
        const segLen = 2.2 + Math.random() * 1.4;
        const thisLen = Math.min(segLen, BD / 2 - z2);
        if (thisLen < 0.1) break;
        const seg = new THREE.Mesh(
          new THREE.BoxGeometry(PLANK_W - 0.004, PLANK_H, thisLen - 0.006),
          plankMat
        );
        seg.position.set(px, PLANK_H / 2, z2 + thisLen / 2);
        seg.receiveShadow = true;
        scene.add(seg);
        const gapM = new THREE.MeshStandardMaterial({
          color: 0x3a2010,
          roughness: 1,
          metalness: 0,
        });
        const gapSeg = new THREE.Mesh(
          new THREE.BoxGeometry(PLANK_W, PLANK_H + 0.001, 0.005),
          gapM
        );
        gapSeg.position.set(px, PLANK_H / 2 + 0.001, z2 + thisLen);
        scene.add(gapSeg);
        z2 += thisLen + 0.006;
      }
    }

    for (let gi = 0; gi <= numPlanks; gi++) {
      const gx = -BW / 2 + gi * (PLANK_W + PLANK_GAP);
      const gpM = new THREE.MeshStandardMaterial({
        color: 0x2a1508,
        roughness: 1,
        metalness: 0,
      });
      const gpl = new THREE.Mesh(
        new THREE.BoxGeometry(PLANK_GAP, PLANK_H + 0.001, BD),
        gpM
      );
      gpl.position.set(gx, PLANK_H / 2 + 0.001, 0);
      scene.add(gpl);
    }

    // ── WALLS ───────────────────────────────────────────────────────
    const wallGeo = new THREE.BoxGeometry(0.15, BH, BD);
    [-BW / 2, BW / 2].forEach((x) => {
      const w = new THREE.Mesh(wallGeo, matWall);
      w.position.set(x, BH / 2, 0);
      w.castShadow = true;
      w.receiveShadow = true;
      scene.add(w);
    });

    const backWall = new THREE.Mesh(
      new THREE.BoxGeometry(BW, BH, 0.15),
      matWall
    );
    backWall.position.set(0, BH / 2, -BD / 2);
    scene.add(backWall);

    // ── ROOF ────────────────────────────────────────────────────────
    [-1, 1].forEach((s) => {
      const rp = new THREE.Mesh(
        new THREE.BoxGeometry(0.12, 5.6, BD + 1.5),
        matRoof
      );
      rp.position.set(s * (BW / 2 + 0.05), BH + 0.55, 0);
      rp.rotation.z = -s * (Math.PI / 7.5);
      rp.castShadow = true;
      scene.add(rp);
    });

    const ridge = new THREE.Mesh(
      new THREE.BoxGeometry(0.22, 0.22, BD + 1.5),
      matMetalDark
    );
    ridge.position.set(0, BH + 2.65, 0);
    scene.add(ridge);

    for (let pz = -BD / 2; pz <= BD / 2; pz += 2.8) {
      const purl = new THREE.Mesh(
        new THREE.BoxGeometry(BW + 0.4, 0.1, 0.1),
        matMetalDark
      );
      purl.position.set(0, BH + 0.2, pz);
      scene.add(purl);
    }

    for (let tz = -BD / 2 + 1.5; tz < BD / 2; tz += 3.8) {
      const truss = new THREE.Mesh(
        new THREE.BoxGeometry(BW - 0.4, 0.09, 0.09),
        matMetalDark
      );
      truss.position.set(0, BH - 0.35, tz);
      scene.add(truss);
      [-1, 1].forEach((s) => {
        const diag = new THREE.Mesh(
          new THREE.BoxGeometry(0.05, 0.05, BW * 0.38),
          matMetalDark
        );
        diag.position.set(s * BW * 0.2, BH - 0.38, tz);
        diag.rotation.z = s * 0.32;
        scene.add(diag);
      });
    }

    // ── LED STRIPS ──────────────────────────────────────────────────
    [-2.8, -0.9, 0.9, 2.8].forEach((x) => {
      const ls = new THREE.Mesh(
        new THREE.BoxGeometry(0.07, 0.055, BD - 1.5),
        matLED
      );
      ls.position.set(x, BH - 0.12, 0);
      scene.add(ls);
    });

    // ═══════════════════════════════════════════════════════════════
    //  CAGE + CONVEYOR SYSTEM
    // ═══════════════════════════════════════════════════════════════

    const CORR_HALF = 0.95;
    const CAGE_D = 0.55;
    const CAGE_W_UNIT = 0.6;
    const CAGE_H = 0.65;
    const TROUGH_W = 0.13;
    const TROUGH_H = 0.055;
    const FEED_W = 0.1;
    const FEED_H = 0.07;
    const NUM_TIERS = 3;
    const TIER_STEP = CAGE_H + 0.04;
    const tierFloorY = [0.03, TIER_STEP + 0.03, TIER_STEP * 2 + 0.03];
    const numCells = Math.floor((BD - 2) / CAGE_W_UNIT);
    const cellActualW = (BD - 2) / numCells;
    const zStart = -BD / 2 + 1;

    // ── WIRE CAGE BUILDER ────────────────────────────────────────────
    function makeCageCell(
      cw: number,
      ch: number,
      cd: number
    ): THREE.Group {
      const g = new THREE.Group();

      function bar(
        len: number,
        px: number,
        py: number,
        pz: number,
        axis: string
      ) {
        const geo = new THREE.CylinderGeometry(0.009, 0.009, len, 4);
        const m = new THREE.Mesh(geo, matWire);
        if (axis === "x") m.rotation.z = Math.PI / 2;
        if (axis === "z") m.rotation.x = Math.PI / 2;
        m.position.set(px, py, pz);
        g.add(m);
      }

      function barF(
        len: number,
        px: number,
        py: number,
        pz: number,
        axis: string
      ) {
        const geo = new THREE.CylinderGeometry(0.013, 0.013, len, 4);
        const m = new THREE.Mesh(geo, matWireFrame);
        if (axis === "x") m.rotation.z = Math.PI / 2;
        if (axis === "z") m.rotation.x = Math.PI / 2;
        m.position.set(px, py, pz);
        g.add(m);
      }

      const hw = cw / 2,
        hh = ch / 2,
        hd = cd / 2;

      // 12 OUTER FRAME EDGES
      barF(cw, 0, hh, hd, "x");
      barF(cw, 0, hh, -hd, "x");
      barF(cd, hw, hh, 0, "z");
      barF(cd, -hw, hh, 0, "z");
      barF(cw, 0, -hh, hd, "x");
      barF(cw, 0, -hh, -hd, "x");
      barF(cd, hw, -hh, 0, "z");
      barF(cd, -hw, -hh, 0, "z");
      barF(ch, hw, 0, hd, "y");
      barF(ch, -hw, 0, hd, "y");
      barF(ch, hw, 0, -hd, "y");
      barF(ch, -hw, 0, -hd, "y");

      // FRONT FACE wire grid
      const frontRows = 5,
        frontCols = 4;
      for (let r = 0; r <= frontRows; r++) {
        const ry = -hh + (ch / frontRows) * r;
        bar(cw, 0, ry, hd, "x");
      }
      for (let c = 0; c <= frontCols; c++) {
        const cx2 = -hw + (cw / frontCols) * c;
        bar(ch, cx2, 0, hd, "y");
      }

      // BACK FACE wire grid
      const backRows = 4;
      for (let br = 0; br <= backRows; br++) {
        const bry = -hh + (ch / backRows) * br;
        bar(cw, 0, bry, -hd, "x");
      }

      // TOP wire grid
      for (let tr = 0; tr <= 3; tr++) {
        const tz2 = -hd + (cd / 3) * tr;
        bar(cw, 0, hh, tz2, "x");
      }
      for (let tc = 0; tc <= 3; tc++) {
        const tcx = -hw + (cw / 3) * tc;
        bar(cd, tcx, hh, 0, "z");
      }

      // SIDE FACE wires
      for (let sr = 0; sr <= 3; sr++) {
        const sry = -hh + (ch / 3) * sr;
        bar(cd, hw, sry, 0, "z");
        bar(cd, -hw, sry, 0, "z");
      }

      return g;
    }

    // ── HEN BUILDER ──────────────────────────────────────────────────
    function makeHen(): THREE.Group {
      const g = new THREE.Group();
      const body = new THREE.Mesh(
        new THREE.SphereGeometry(0.1, 8, 6),
        matHenBody
      );
      body.scale.set(1.25, 1, 1.45);
      body.castShadow = true;
      g.add(body);

      const neck = new THREE.Mesh(
        new THREE.CylinderGeometry(0.036, 0.048, 0.07, 6),
        matHenBody
      );
      neck.position.set(0.07, 0.07, 0.1);
      neck.rotation.z = -0.5;
      g.add(neck);

      const head = new THREE.Mesh(
        new THREE.SphereGeometry(0.057, 7, 6),
        matHenBody
      );
      head.position.set(0.14, 0.1, 0.12);
      head.castShadow = true;
      g.add(head);

      const comb = new THREE.Mesh(
        new THREE.BoxGeometry(0.015, 0.042, 0.048),
        matComb
      );
      comb.position.set(0.14, 0.16, 0.13);
      g.add(comb);

      const beak = new THREE.Mesh(
        new THREE.ConeGeometry(0.013, 0.038, 4),
        matBeak
      );
      beak.rotation.z = -Math.PI / 2;
      beak.position.set(0.2, 0.1, 0.135);
      g.add(beak);

      const eye = new THREE.Mesh(
        new THREE.SphereGeometry(0.01, 5, 4),
        matPupil
      );
      eye.position.set(0.18, 0.115, 0.162);
      g.add(eye);

      const wattle = new THREE.Mesh(
        new THREE.SphereGeometry(0.016, 5, 4),
        matComb
      );
      wattle.scale.set(1, 1.4, 1);
      wattle.position.set(0.19, 0.073, 0.138);
      g.add(wattle);

      [-1, 1].forEach((s) => {
        const w = new THREE.Mesh(
          new THREE.BoxGeometry(0.052, 0.062, 0.125),
          matHenWing
        );
        w.position.set(s * 0.11, -0.01, 0.04);
        w.rotation.z = s * 0.28;
        g.add(w);
      });

      const tail = new THREE.Mesh(
        new THREE.ConeGeometry(0.04, 0.11, 5),
        matHenWing
      );
      tail.rotation.x = -Math.PI * 0.38;
      tail.position.set(0, 0.04, -0.13);
      g.add(tail);

      [-1, 1].forEach((s) => {
        const leg = new THREE.Mesh(
          new THREE.CylinderGeometry(0.009, 0.009, 0.062, 5),
          matLeg
        );
        leg.position.set(s * 0.03, -0.105, 0.02);
        g.add(leg);
        const foot = new THREE.Mesh(
          new THREE.BoxGeometry(0.04, 0.01, 0.052),
          matLeg
        );
        foot.position.set(s * 0.03, -0.136, 0.024);
        g.add(foot);
      });

      return g;
    }

    // ── BUILD CAGE ROWS ─────────────────────────────────────────────
    const beltEggs: Array<{
      mesh: THREE.Mesh;
      side: number;
      tier: number;
      baseY: number;
      beltX: number;
      speed: number;
    }> = [];

    [-1, 1].forEach((side) => {
      const cageInnerX = side * CORR_HALF;
      const cageOuterX = side * (CORR_HALF + CAGE_D);
      const cageCentreX = side * (CORR_HALF + CAGE_D / 2);
      const troughCentreX = side * (CORR_HALF + TROUGH_W / 2);
      const beltX = troughCentreX;

      for (let tier = 0; tier < NUM_TIERS; tier++) {
        const floorY = tierFloorY[tier];

        for (let ci = 0; ci < numCells; ci++) {
          const cellZ = zStart + ci * cellActualW + cellActualW / 2;
          const cell = makeCageCell(CAGE_D, CAGE_H, cellActualW);
          cell.position.set(cageCentreX, floorY + CAGE_H / 2, cellZ);
          cell.rotation.y = side * (-Math.PI / 2);
          scene.add(cell);

          const slopedFloor = new THREE.Mesh(
            new THREE.BoxGeometry(CAGE_D - 0.04, 0.018, cellActualW - 0.04),
            matWire
          );
          slopedFloor.position.set(cageCentreX, floorY + 0.045, cellZ);
          slopedFloor.rotation.z = side * -0.18;
          scene.add(slopedFloor);

          const numHens = Math.floor(rand(2, 4));
          for (let h = 0; h < numHens; h++) {
            const hen = makeHen();
            const henLocalX = rand(-CAGE_D / 2 + 0.08, CAGE_D / 2 - 0.08);
            hen.position.set(
              cageCentreX + henLocalX,
              floorY + 0.09,
              cellZ + rand(-cellActualW / 2 + 0.06, cellActualW / 2 - 0.06)
            );
            hen.rotation.y = side < 0 ? 0 : Math.PI;
            hen.rotation.y += rand(-0.4, 0.4);
            hen.scale.setScalar(rand(0.78, 0.93));
            scene.add(hen);
          }
        }

        // Egg collection trough
        const troughBack = new THREE.Mesh(
          new THREE.BoxGeometry(0.015, TROUGH_H + 0.02, BD - 2),
          matConvTrough
        );
        troughBack.position.set(side * CORR_HALF + side * 0.006, floorY - 0.01, 0);
        scene.add(troughBack);

        const troughFront = new THREE.Mesh(
          new THREE.BoxGeometry(0.012, TROUGH_H - 0.01, BD - 2),
          matConvTrough
        );
        troughFront.position.set(
          side * (CORR_HALF + TROUGH_W - 0.005),
          floorY - 0.01,
          0
        );
        scene.add(troughFront);

        const troughBase = new THREE.Mesh(
          new THREE.BoxGeometry(TROUGH_W, 0.012, BD - 2),
          matConvTrough
        );
        troughBase.position.set(
          side * (CORR_HALF + TROUGH_W / 2),
          floorY - TROUGH_H / 2,
          0
        );
        scene.add(troughBase);

        // Conveyor belt
        const beltMesh = new THREE.Mesh(
          new THREE.BoxGeometry(TROUGH_W - 0.025, 0.01, BD - 2.4),
          matConvBelt
        );
        beltMesh.position.set(
          side * (CORR_HALF + TROUGH_W / 2),
          floorY - TROUGH_H / 2 + 0.012,
          0
        );
        scene.add(beltMesh);

        // Rollers
        [-BD / 2 + 1.3, BD / 2 - 1.3].forEach((rz) => {
          const roller = new THREE.Mesh(
            new THREE.CylinderGeometry(
              TROUGH_H / 2 - 0.005,
              TROUGH_H / 2 - 0.005,
              TROUGH_W - 0.02,
              12
            ),
            matMetalDark
          );
          roller.rotation.z = Math.PI / 2;
          roller.position.set(
            side * (CORR_HALF + TROUGH_W / 2),
            floorY - TROUGH_H / 2 + 0.018,
            rz
          );
          scene.add(roller);
        });

        // Eggs on conveyor
        const numBeltEggs = 14;
        for (let bei = 0; bei < numBeltEggs; bei++) {
          const ez = rand(-BD / 2 + 2, BD / 2 - 2);
          const em = Math.random() > 0.45 ? matEggB : matEggW;
          const egg = new THREE.Mesh(
            new THREE.SphereGeometry(0.036, 7, 5),
            em
          );
          egg.scale.set(0.82, 1.2, 0.82);
          egg.position.set(
            side * (CORR_HALF + TROUGH_W / 2) + rand(-0.02, 0.02),
            floorY - TROUGH_H / 2 + 0.05,
            ez
          );
          egg.rotation.z = rand(-0.3, 0.3);
          egg.castShadow = true;
          scene.add(egg);

          beltEggs.push({
            mesh: egg,
            side,
            tier,
            baseY: floorY - TROUGH_H / 2 + 0.05,
            beltX: side * (CORR_HALF + TROUGH_W / 2),
            speed: rand(0.008, 0.018) * (Math.random() > 0.5 ? 1 : -1),
          });
        }

        // Feed trough
        const feedTroughY = floorY - TROUGH_H - 0.01;
        const feedBase = new THREE.Mesh(
          new THREE.BoxGeometry(FEED_W, FEED_H * 0.4, BD - 2),
          matFeedTrough
        );
        feedBase.position.set(
          side * (CORR_HALF + FEED_W / 2 + 0.005),
          feedTroughY,
          0
        );
        scene.add(feedBase);

        const feedContent = new THREE.Mesh(
          new THREE.BoxGeometry(FEED_W - 0.02, FEED_H * 0.25, BD - 2.4),
          matFeedYellow
        );
        feedContent.position.set(
          side * (CORR_HALF + FEED_W / 2 + 0.005),
          feedTroughY + FEED_H * 0.1,
          0
        );
        scene.add(feedContent);

        // Water pipe
        const waterPipe = new THREE.Mesh(
          new THREE.CylinderGeometry(0.018, 0.018, BD - 1.5, 8),
          matWaterPipe
        );
        waterPipe.rotation.x = Math.PI / 2;
        waterPipe.position.set(
          side * (CORR_HALF + CAGE_D * 0.7),
          floorY + CAGE_H * 0.75,
          0
        );
        scene.add(waterPipe);

        // Manure board
        if (tier > 0) {
          const dBoard = new THREE.Mesh(
            new THREE.BoxGeometry(CAGE_D + 0.05, 0.025, BD - 1.5),
            new THREE.MeshStandardMaterial({
              color: 0x6a5030,
              roughness: 1,
              metalness: 0,
            })
          );
          dBoard.position.set(cageCentreX, floorY - 0.04, 0);
          scene.add(dBoard);
        }
      }

      // Steel columns
      const colStep = cellActualW * 2;
      for (let cz = zStart; cz <= zStart + numCells * cellActualW; cz += colStep) {
        const colOuter = new THREE.Mesh(
          new THREE.BoxGeometry(0.06, tierFloorY[2] + CAGE_H + 0.15, 0.06),
          matMetalDark
        );
        colOuter.position.set(
          cageOuterX + side * -0.03,
          (tierFloorY[2] + CAGE_H) / 2,
          cz
        );
        scene.add(colOuter);

        const colInner = new THREE.Mesh(
          new THREE.BoxGeometry(0.05, tierFloorY[2] + CAGE_H + 0.15, 0.05),
          matMetalDark
        );
        colInner.position.set(
          side * (CORR_HALF + TROUGH_W + 0.03),
          (tierFloorY[2] + CAGE_H) / 2,
          cz
        );
        scene.add(colInner);
      }

      // Shelf beams
      for (let t2 = 0; t2 < NUM_TIERS; t2++) {
        const beamY = tierFloorY[t2] - 0.025;
        const beamInner = new THREE.Mesh(
          new THREE.BoxGeometry(0.05, 0.05, BD - 1.5),
          matMetalDark
        );
        beamInner.position.set(
          side * (CORR_HALF + TROUGH_W + 0.03),
          beamY,
          0
        );
        scene.add(beamInner);

        const beamOuter = new THREE.Mesh(
          new THREE.BoxGeometry(0.05, 0.05, BD - 1.5),
          matMetalDark
        );
        beamOuter.position.set(cageOuterX + side * -0.03, beamY, 0);
        scene.add(beamOuter);
      }

      // Top cover
      const topCover = new THREE.Mesh(
        new THREE.BoxGeometry(CAGE_D + TROUGH_W + 0.06, 0.04, BD - 1.5),
        matMetalGray
      );
      topCover.position.set(
        side * (CORR_HALF + (CAGE_D + TROUGH_W) / 2 + 0.03),
        tierFloorY[2] + CAGE_H + 0.04,
        0
      );
      scene.add(topCover);

      // Motor unit
      const motorBox = new THREE.Mesh(
        new THREE.BoxGeometry(0.28, 0.22, 0.22),
        matMetalDark
      );
      motorBox.position.set(
        side * (CORR_HALF + TROUGH_W / 2),
        tierFloorY[0] + 0.05,
        -BD / 2 + 0.85
      );
      scene.add(motorBox);

      [-1, 1].forEach((ts) => {
        const t3 = ts * 0.1;
        const sp = new THREE.Mesh(
          new THREE.CylinderGeometry(0.1, 0.1, TROUGH_W - 0.02, 14),
          matMetalGray
        );
        sp.rotation.z = Math.PI / 2;
        sp.position.set(
          side * (CORR_HALF + TROUGH_W / 2),
          tierFloorY[ts < 0 ? 0 : 1] - TROUGH_H / 2 + 0.018,
          -BD / 2 + 0.88
        );
        scene.add(sp);
      });

      const chainBelt = new THREE.Mesh(
        new THREE.BoxGeometry(0.04, tierFloorY[2] - tierFloorY[0] + 0.3, 0.04),
        matMetalDark
      );
      chainBelt.position.set(
        side * (CORR_HALF + TROUGH_W - 0.02),
        (tierFloorY[2] + tierFloorY[0]) / 2,
        -BD / 2 + 0.88
      );
      scene.add(chainBelt);
    });

    // ── VENTILATION FANS ────────────────────────────────────────────
    const fanMeshes: THREE.Group[] = [];

    function makeFan(radius: number): THREE.Group {
      const g = new THREE.Group();
      const frame = new THREE.Mesh(
        new THREE.BoxGeometry(radius * 2.3, radius * 2.3, 0.1),
        matMetalDark
      );
      frame.position.z = -0.05;
      g.add(frame);

      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(radius, 0.055, 10, 32),
        matFanBody
      );
      g.add(ring);

      for (let si = 0; si < 4; si++) {
        const spoke = new THREE.Mesh(
          new THREE.BoxGeometry(radius * 2, 0.025, 0.025),
          matMetalDark
        );
        spoke.rotation.z = (si / 4) * Math.PI;
        g.add(spoke);
      }

      const bladeGroup = new THREE.Group();
      for (let bi = 0; bi < 6; bi++) {
        const angle = (bi / 6) * Math.PI * 2;
        const blade = new THREE.Mesh(
          new THREE.BoxGeometry(radius * 0.72, 0.032, radius * 0.28),
          matFanBlade
        );
        blade.position.set(
          Math.cos(angle) * radius * 0.52,
          Math.sin(angle) * radius * 0.52,
          0.06
        );
        blade.rotation.z = angle;
        blade.rotation.x = 0.38;
        bladeGroup.add(blade);
      }

      g.add(bladeGroup);
      g.userData.blades = bladeGroup;

      const hub = new THREE.Mesh(
        new THREE.CylinderGeometry(0.07, 0.07, 0.12, 10),
        matMetalDark
      );
      hub.rotation.x = Math.PI / 2;
      hub.position.z = 0.05;
      g.add(hub);

      return g;
    }

    const bigFan = makeFan(0.9);
    bigFan.position.set(0, 2.5, -BD / 2 + 0.18);
    scene.add(bigFan);
    fanMeshes.push(bigFan);

    [-BD / 2 + 4, BD / 2 - 4].forEach((sz) => {
      [-1, 1].forEach((side) => {
        const sf = makeFan(0.46);
        sf.position.set(side * (BW / 2 - 0.06), 3.2, sz);
        sf.rotation.y = side * (-Math.PI / 2);
        scene.add(sf);
        fanMeshes.push(sf);
      });
    });

    // ── EGG BASKETS ─────────────────────────────────────────────────
    const matBasket = new THREE.MeshStandardMaterial({
      color: 0xc8a860,
      roughness: 0.7,
      metalness: 0.3,
    });
    const matBasketD = new THREE.MeshStandardMaterial({
      color: 0xa88840,
      roughness: 0.6,
      metalness: 0.4,
    });
    const matCrate = new THREE.MeshStandardMaterial({
      color: 0xc08030,
      roughness: 0.85,
      metalness: 0,
    });
    const matTableTop = new THREE.MeshStandardMaterial({
      color: 0xa09080,
      roughness: 0.65,
      metalness: 0.2,
    });
    const matTable = new THREE.MeshStandardMaterial({
      color: 0x8a8070,
      roughness: 0.7,
      metalness: 0.3,
    });

    function makeEggBasket(eggCount: number): THREE.Group {
      const g = new THREE.Group();
      const BKW = 0.42,
        BKD = 0.32,
        BKH = 0.18;

      const bottom = new THREE.Mesh(
        new THREE.BoxGeometry(BKW, 0.018, BKD),
        matBasketD
      );
      g.add(bottom);

      [
        [1, 1],
        [-1, 1],
        [1, -1],
        [-1, -1],
      ].forEach((c) => {
        const post = new THREE.Mesh(
          new THREE.CylinderGeometry(0.008, 0.008, BKH, 5),
          matBasket
        );
        post.position.set(c[0] * (BKW / 2 - 0.02), BKH / 2, c[1] * (BKD / 2 - 0.02));
        g.add(post);
      });

      for (let row = 0; row < 3; row++) {
        const wy = 0.04 + row * 0.06;
        [-1, 1].forEach((s) => {
          const hb = new THREE.Mesh(
            new THREE.CylinderGeometry(0.005, 0.005, BKW - 0.04, 5),
            matBasket
          );
          hb.rotation.z = Math.PI / 2;
          hb.position.set(0, wy, s * (BKD / 2 - 0.02));
          g.add(hb);

          const sb = new THREE.Mesh(
            new THREE.CylinderGeometry(0.005, 0.005, BKD - 0.04, 5),
            matBasket
          );
          sb.rotation.x = Math.PI / 2;
          sb.position.set(s * (BKW / 2 - 0.02), wy, 0);
          g.add(sb);
        });
      }

      const handleGeo = new THREE.TorusGeometry(
        BKW * 0.38,
        0.012,
        6,
        16,
        Math.PI
      );
      const handle = new THREE.Mesh(handleGeo, matBasketD);
      handle.rotation.z = Math.PI;
      handle.rotation.y = Math.PI / 2;
      handle.position.set(0, BKH + 0.16, 0);
      g.add(handle);

      const eggMats = [matEggW, matEggB, matEggB, matEggW, matEggB];
      for (let ei = 0; ei < eggCount; ei++) {
        const em = eggMats[ei % eggMats.length];
        const egg = new THREE.Mesh(new THREE.SphereGeometry(0.038, 7, 5), em);
        egg.scale.set(0.8, 1.22, 0.8);
        egg.position.set(
          -BKW / 2 + 0.08 + (ei % 4) * 0.09,
          0.06 + Math.floor(ei / 4) * 0.07,
          rand(-BKD / 2 + 0.07, BKD / 2 - 0.07)
        );
        egg.rotation.z = rand(-0.25, 0.25);
        egg.castShadow = true;
        g.add(egg);
      }

      return g;
    }

    const tableTop2 = new THREE.Mesh(
      new THREE.BoxGeometry(2.4, 0.06, 0.9),
      matTableTop
    );
    tableTop2.position.set(0, 0.86, -BD / 2 + 2.2);
    tableTop2.castShadow = true;
    scene.add(tableTop2);

    [
      [-1.1, 0.38],
      [1.1, 0.38],
      [-1.1, -0.38],
      [1.1, -0.38],
    ].forEach((c) => {
      const leg = new THREE.Mesh(
        new THREE.BoxGeometry(0.06, 0.82, 0.06),
        matTable
      );
      leg.position.set(c[0], 0.41, -BD / 2 + 2.2 + c[1]);
      scene.add(leg);
    });

    [
      { x: -0.85, e: 9 },
      { x: 0, e: 11 },
      { x: 0.85, e: 7 },
    ].forEach((b) => {
      const bk = makeEggBasket(b.e);
      bk.position.set(b.x, 0.9, -BD / 2 + 2.2);
      bk.rotation.y = rand(-0.2, 0.2);
      scene.add(bk);
    });

    [-1, 1].forEach((side) => {
      const crate = new THREE.Mesh(
        new THREE.BoxGeometry(0.55, 0.08, 0.38),
        matCrate
      );
      crate.position.set(side * 1.5, 0.04, -BD / 2 + 1.8);
      scene.add(crate);

      const floorBk = makeEggBasket(6);
      floorBk.position.set(side * 1.2, 0, -BD / 2 + 3.2);
      floorBk.rotation.y = side * 0.4;
      scene.add(floorBk);
    });

    // ── DUST PARTICLES ──────────────────────────────────────────────
    const dustGeo = new THREE.BufferGeometry();
    const DUST_COUNT = 160;
    const dustPos = new Float32Array(DUST_COUNT * 3);
    const dustPhase = new Float32Array(DUST_COUNT);

    for (let di = 0; di < DUST_COUNT; di++) {
      dustPos[di * 3 + 0] = rand(-BW / 2 + 0.5, BW / 2 - 0.5);
      dustPos[di * 3 + 1] = rand(0.2, BH - 0.4);
      dustPos[di * 3 + 2] = rand(-BD / 2 + 1, BD / 2 - 1);
      dustPhase[di] = Math.random() * Math.PI * 2;
    }

    dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
    scene.add(
      new THREE.Points(
        dustGeo,
        new THREE.PointsMaterial({
          color: 0xffeeaa,
          size: 0.022,
          transparent: true,
          opacity: 0.28,
        })
      )
    );

    // ── CINEMATIC CAMERA KEYFRAMES ─────────────────────────────────
    const CAM_KF = [
      [0, 2.8, 16, 0, 2.2, 0],
      [0, 1.7, 9, 0, 1.7, -5],
      [0.2, 1.5, 2, 0, 1.5, -8],
      [-1.5, 1.4, -1, -3, 1.1, -1],
      [-1.8, 1.9, -3, -3.2, 1.5, -3],
      [2, 1.3, -2, 3.2, 1.1, -2],
      [1, 4.5, 2, 0, 1.5, -4],
      [-4, 6.5, 5, 0, 1.5, 0],
      [5, 7, -2, 0, 1.5, -4],
      [2, 3, 9, 0, 2, 0],
    ];

    function catmullRom(kfs: number[][], t: number): number[] {
      const n = kfs.length - 1;
      const idx = Math.floor(t * n);
      const i = idx >= n ? n - 1 : idx;
      const local = t * n - i;
      const res: number[] = [];
      const p0 = kfs[Math.max(0, i - 1)];
      const p1 = kfs[i];
      const p2 = kfs[Math.min(n, i + 1)];
      const p3 = kfs[Math.min(n, i + 2)];

      for (let i = 0; i < p1.length; i++) {
        const t2 = local * local,
          t3 = t2 * local;
        res.push(
          0.5 *
            ((2 * p1[i] +
              (-p0[i] + p2[i]) * local +
              (2 * p0[i] - 5 * p1[i] + 4 * p2[i] - p3[i]) * t2 +
              (-p0[i] + 3 * p1[i] - 3 * p2[i] + p3[i]) * t3) as number)
        );
      }
      return res;
    }

    // ── SCROLL DRIVER ───────────────────────────────────────────────
    let scrollTarget = 0,
      scrollSmooth = 0;

    const handleScroll = () => {
      const rect = document.getElementById("scroll-driver")?.getBoundingClientRect();
      if (!rect) return;
      const scrollable = document.getElementById("scroll-driver")?.offsetHeight
        ? document.getElementById("scroll-driver")!.offsetHeight - window.innerHeight
        : 1;
      scrollTarget = clamp(-rect.top / scrollable, 0, 1);
      const prog = document.getElementById("prog");
      if (prog) prog.style.width = scrollTarget * 100 + "%";
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    // ── PHASE HUD ───────────────────────────────────────────────────
    const PHASES = [
      { from: 0, to: 0.12, cap: "cap-0", dot: "dot0" },
      { from: 0.12, to: 0.28, cap: "cap-1", dot: "dot1" },
      { from: 0.28, to: 0.44, cap: "cap-2", dot: "dot2" },
      { from: 0.44, to: 0.62, cap: "cap-3", dot: "dot3" },
      { from: 0.62, to: 0.8, cap: "cap-4", dot: "dot4" },
      { from: 0.8, to: 1, cap: "cap-5", dot: "dot5" },
    ];

    function updateHUD(p: number) {
      PHASES.forEach((ph, i) => {
        const capEl = document.getElementById(ph.cap);
        const dotEl = document.getElementById(ph.dot);
        const active = p >= ph.from && p < ph.to;
        if (capEl) capEl.classList.toggle("show", active);
        if (dotEl) dotEl.classList.toggle("active", active);
      });

      const hint = document.getElementById("scroll-hint");
      if (hint) hint.style.opacity = p < 0.04 ? "1" : "0";

      const st = document.getElementById("stats-strip");
      if (st) {
        if (p > 0.78) st.classList.add("show");
        else st.classList.remove("show");
      }
    }

    // ── RENDER LOOP ─────────────────────────────────────────────────
    let tick = 0;
    const camCurrent = new THREE.Vector3(0, 2.5, 16);
    const lookCurrent = new THREE.Vector3(0, 2, 0);

    function animate() {
      requestAnimationFrame(animate);
      tick += 0.016;

      scrollSmooth = lerp(scrollSmooth, scrollTarget, 0.055);
      const p = scrollSmooth;

      const kf = catmullRom(CAM_KF, p);
      const targetPos = new THREE.Vector3(kf[0], kf[1], kf[2]);
      const targetLook = new THREE.Vector3(kf[3], kf[4], kf[5]);
      targetPos.x += Math.sin(tick * 0.68) * 0.014;
      targetPos.y += Math.sin(tick * 0.51) * 0.009;
      camCurrent.lerp(targetPos, 0.065);
      lookCurrent.lerp(targetLook, 0.065);
      camera.position.copy(camCurrent);
      camera.lookAt(lookCurrent);

      // Fan spin
      fanMeshes.forEach((fan, fi) => {
        if (fan.userData.blades) {
          fan.userData.blades.rotation.z += fi === 0 ? 0.04 : 0.055;
        }
      });

      // Egg animation
      const beltZ_min = -BD / 2 + 1.4;
      const beltZ_max = BD / 2 - 1.4;
      beltEggs.forEach((be) => {
        be.mesh.position.z += be.speed;
        if (be.mesh.position.z > beltZ_max) be.mesh.position.z = beltZ_min;
        if (be.mesh.position.z < beltZ_min) be.mesh.position.z = beltZ_max;
        be.mesh.position.x = be.beltX + rand(-0.005, 0.005) * 0.1;
        be.mesh.position.y = be.baseY;
      });

      // Dust
      const dp = dustGeo.attributes.position.array;
      for (let di = 0; di < DUST_COUNT; di++) {
        dp[di * 3 + 1] += Math.sin(tick * 0.44 + dustPhase[di]) * 0.0007;
        dp[di * 3 + 0] += Math.sin(tick * 0.21 + dustPhase[di]) * 0.0004;
      }
      dustGeo.attributes.position.needsUpdate = true;

      updateHUD(p);
      renderer.render(scene, camera);
    }

    animate();

    // Cleanup
    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", handleScroll);
      renderer.dispose();
      scene.clear();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#0c0d08]">
      {/* Custom Cursor */}
      <div id="cur" className="fixed w-[10px] h-[10px] bg-[#d4a847] rounded-full pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2" />
      <div
        id="cur-ring"
        className="fixed w-8 h-8 border border-[rgba(212,168,71,0.4)] rounded-full pointer-events-none z-[9998] -translate-x-1/2 -translate-y-1/2 transition-all duration-100"
      />

      {/* Back Button - Fixed */}
      <button
        onClick={() => router.back()}
        className="fixed top-6 left-6 z-[100] flex items-center gap-2 px-5 py-3 bg-white/10 backdrop-blur-sm rounded-full text-white/80 hover:text-white hover:bg-white/20 transition-all border border-white/20"
      >
        <ArrowLeft className="w-4 h-4" />
        <span className="text-sm font-medium">Kembali</span>
      </button>

      {/* Progress Bar */}
      <div
        id="prog"
        className="fixed top-0 left-0 h-0.5 bg-gradient-to-r from-[#d4a847] to-[#4a8c42] z-50 w-0%"
      />

      {/* 3D Canvas */}
      <canvas ref={canvasRef} className="fixed inset-0 w-full h-full pointer-events-none z-0" />

      {/* Scroll Driver */}
      <div id="scroll-driver" className="relative h-[700vh] z-10 pointer-events-none" />

      {/* HUD - Navigation */}
      <div
        id="hud-nav"
        className="hud fixed top-0 left-0 right-0 p-[18px_44px] flex justify-between items-center bg-gradient-to-b from-[rgba(12,13,8,0.85)] to-transparent opacity-100 transition-opacity duration-600"
      >
        <div className="logo font-['DM_Serif_Display',serif] text-xl text-[#d4a847]">
          Royal <em className="text-[#4a8c42] italic">Superfeed</em>
        </div>
        <div className="nav-r text-xs text-[rgba(240,236,224,0.4)] tracking-[0.5px]">
          Scroll untuk tur kandang ↓
        </div>
      </div>

      {/* Scroll Hint */}
      <div
        id="scroll-hint"
        className="hud fixed bottom-[9%] left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-100 transition-opacity duration-500"
      >
        <span className="text-[10px] tracking-[3px] uppercase text-[rgba(212,168,71,0.55)]">
          scroll untuk mulai
        </span>
        <div className="w-[1px] h-[46px] bg-[rgba(212,168,71,0.15)] relative overflow-hidden">
          <div className="absolute top-[-100%] w-[1px] h-full bg-[#d4a847] animate-fall" />
        </div>
      </div>

      {/* Phase Dots */}
      <div
        id="phase-dots"
        className="hud fixed right-[36px] top-1/2 -translate-y-1/2 flex flex-col gap-[9px] opacity-100"
      >
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            id={`dot${i}`}
            className={`w-[6px] h-[6px] rounded-full bg-[rgba(212,168,71,0.2)] border border-[rgba(212,168,71,0.3)] transition-all duration-400 ${
              i === 0 ? "active" : ""
            }`}
          />
        ))}
      </div>

      {/* Phase Captions */}
      <PhaseCaption
        id="cap-0"
        tag="Selamat Datang · Fase 1"
        title="Masuk ke kandang."
        desc="Fasilitas kandang koloni modern — 100.000 ekor ayam petelur menghasilkan 90.000 telur setiap hari."
        show
      />
      <PhaseCaption
        id="cap-1"
        tag="Koridor · Fase 2"
        title="Koridor utama."
        desc="Kandang 3 tingkat di kedua sisi koridor. Sistem ventilasi otomatis menjaga suhu 24°C."
      />
      <PhaseCaption
        id="cap-2"
        tag="Kandang · Fase 3"
        title="Sistem kandang koloni."
        desc="Lantai kandang miring ke depan — telur menggelinding otomatis ke conveyor belt pengumpul."
      />
      <PhaseCaption
        id="cap-3"
        tag="Conveyor · Fase 4"
        title="Pengumpulan otomatis."
        desc="Belt conveyor berjalan di sepanjang tiap tingkat — mengumpulkan telur setiap 2 jam. Tingkat koleksi 98%."
      />
      <PhaseCaption
        id="cap-4"
        tag="Overview · Fase 5"
        title="Tampilan keseluruhan."
        desc="Lampu LED, kipas ventilasi, dan sensor IoT memantau kondisi optimal 24 jam sehari."
      />
      <PhaseCaption
        id="cap-5"
        tag="Selesai · Fase 6"
        title="90.000 telur. Setiap hari."
        desc="Dari kandang Royal Superfeed ke meja makan Anda dalam 24 jam."
      />

      {/* Stats Strip */}
      <div
        id="stats-strip"
        className="hud fixed bottom-0 left-0 right-0 p-[18px_44px] bg-gradient-to-t from-[rgba(12,13,8,0.9)] to-transparent opacity-0 transition-opacity duration-700"
      >
        <div className="flex gap-9">
          <Stat number="100K" label="Ekor Ayam" />
          <Stat number="3" label="Tingkat Kandang" />
          <Stat number="98%" label="Tingkat Koleksi" />
          <Stat number="24°C" label="Suhu Terkontrol" />
        </div>
      </div>

      {/* Products Section */}
      <div className="relative z-10 bg-[#faf6ee] text-[#1a1710]">
        <div className="max-w-[1100px] mx-auto px-[44px] py-[90px]">
          <h2 className="font-['DM_Serif_Display',serif] text-[clamp(30px,5vw,56px)] tracking-[-2px] mb-2">
            Produk Telur Kami
          </h2>
          <p className="text-[15px] text-[rgba(26,23,16,0.5)] max-w-[480px] mb-[46px] leading-[1.75]">
            Dari kandang Royal Superfeed ke meja makan Anda dalam 24 jam. Semua telur disortir dan dikemas segar setiap hari.
          </p>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(210px,1fr))] gap-[14px]">
            <ProductCard
              egg="🥚"
              name="Premium White"
              desc="Grade A cangkang putih. Ideal untuk grosir dan ritel."
              price="Rp 2.200/butir"
            />
            <ProductCard
              egg="🟤"
              name="Brown Heritage"
              desc="Kuning telur keemasan dari ayam ras lokal pilihan."
              price="Rp 2.800/butir"
            />
            <ProductCard
              egg="🌿"
              name="Omega-3 Enriched"
              desc="Pakan biji rami — kandungan omega-3 3× lebih tinggi."
              price="Rp 3.500/butir"
            />
            <ProductCard
              egg="⭐"
              name="Jumbo Select"
              desc="70g+ per butir. Grade premium untuk restoran & hotel."
              price="Rp 4.000/butir"
            />
          </div>
        </div>
        <footer className="bg-[#0c0d08] py-[44px] text-center text-[13px] text-[rgba(240,236,224,0.28)]">
          <strong className="text-[rgba(240,236,224,0.62)]">Royal Superfeed</strong> · Peternakan Ayam Petelur Modern · Kudus, Jawa Tengah
        </footer>
      </div>

      <style jsx global>{`
        @keyframes fall {
          0% { top: -100%; }
          100% { top: 200%; }
        }
        .animate-fall {
          animation: fall 1.6s ease infinite;
        }
        .hud {
          transition: opacity 0.6s, transform 0.6s;
        }
        .phase-cap {
          position: absolute;
          left: 6%;
          bottom: 18%;
          max-width: 300px;
          opacity: 0;
          transform: translateY(14px);
        }
        .phase-cap.show {
          opacity: 1;
          transform: translateY(0);
        }
        .cap-tag {
          font-size: 10px;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: #d4a847;
          margin-bottom: 7px;
        }
        .cap-h {
          font-family: 'DM Serif Display', serif;
          font-size: clamp(22px, 3vw, 38px);
          letter-spacing: -1px;
          line-height: 1.1;
          margin-bottom: 9px;
          color: #f0ece0;
        }
        .cap-p {
          font-size: 13px;
          color: rgba(240, 236, 224, 0.52);
          line-height: 1.75;
        }
        .pdot.active {
          background: #d4a847;
          transform: scale(1.5);
        }
        #stats-strip.show {
          opacity: 1;
        }
        .stat-n {
          font-family: 'DM Serif Display', serif;
          font-size: 26px;
          color: #d4a847;
          letter-spacing: -1px;
        }
        .stat-l {
          font-size: 10px;
          color: rgba(240, 236, 224, 0.38);
          letter-spacing: 1px;
          text-transform: uppercase;
          margin-top: 1px;
        }
      `}</style>
    </div>
  );
}

function PhaseCaption({
  id,
  tag,
  title,
  desc,
  show = false,
}: {
  id: string;
  tag: string;
  title: string;
  desc: string;
  show?: boolean;
}) {
  return (
    <div
      id={id}
      className={`hud phase-cap absolute left-[6%] bottom-[18%] max-w-[300px] opacity-0 translate-y-[14px] ${
        show ? "show" : ""
      }`}
    >
      <div className="cap-tag">{tag}</div>
      <div className="cap-h">{title}</div>
      <div className="cap-p">{desc}</div>
    </div>
  );
}

function Stat({ number, label }: { number: string; label: string }) {
  return (
    <div className="stat">
      <div className="stat-n">{number}</div>
      <div className="stat-l">{label}</div>
    </div>
  );
}

function ProductCard({
  egg,
  name,
  desc,
  price,
}: {
  egg: string;
  name: string;
  desc: string;
  price: string;
}) {
  return (
    <div className="group text-center p-[26px] bg-gradient-to-br from-[#fef9f3] to-[#e8f5e9] rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500">
      <div className="text-[40px] mb-3">{egg}</div>
      <h3 className="text-[15px] font-black text-[#2d2a26] mb-1">{name}</h3>
      <p className="text-[13px] text-[#2d2a26]/60 mb-2 leading-[1.65]">{desc}</p>
      <div className="text-[#2d5a27] text-[17px] font-black mt-[10px]">{price}</div>
    </div>
  );
}
