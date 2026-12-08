import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import universityHelperImg from '../assets/images/app_university_helper_1796719139194.jpg';
import { useAppContext } from '../context/AppContext';

function createRoundedRectShape(width: number, height: number, radius: number) {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  shape.moveTo(x + radius, y);
  shape.lineTo(x + width - radius, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + radius);
  shape.lineTo(x + width, y + height - radius);
  shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  shape.lineTo(x + radius, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - radius);
  shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y);
  return shape;
}

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number
) {
  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + width - r, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + r);
  ctx.lineTo(x + width, y + height - r);
  ctx.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  ctx.lineTo(x + r, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawPhoneScreenTexture(
  variant: 'student' | 'gym' | 'attendance',
  maxAnisotropy: number
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d')!;

  // Background gradient
  const bgGrad = ctx.createLinearGradient(0, 0, 512, 1024);
  bgGrad.addColorStop(0, '#070b1a');
  bgGrad.addColorStop(0.55, '#0c1328');
  bgGrad.addColorStop(1, '#091024');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, 512, 1024);

  // Subtle top glow
  const glow = ctx.createRadialGradient(256, 150, 20, 256, 150, 320);
  if (variant === 'student') {
    glow.addColorStop(0, 'rgba(37, 99, 235, 0.38)');
  } else if (variant === 'gym') {
    glow.addColorStop(0, 'rgba(124, 58, 237, 0.4)');
  } else {
    glow.addColorStop(0, 'rgba(6, 182, 212, 0.36)');
  }
  glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 512, 540);

  // Status bar
  ctx.fillStyle = 'rgba(248, 250, 252, 0.85)';
  ctx.font = '600 22px system-ui, sans-serif';
  ctx.fillText('09:41', 42, 62);
  ctx.fillStyle = 'rgba(148, 163, 184, 0.7)';
  ctx.fillRect(410, 46, 52, 22);

  // Header label
  ctx.fillStyle = '#94a3b8';
  ctx.font = '600 20px system-ui, sans-serif';
  const headerTag =
    variant === 'student'
      ? 'UNIMATE · TIMETABLE'
      : variant === 'gym'
      ? 'FITPULSE · WORKOUT'
      : 'ATTENDQR · CHECK-IN';
  ctx.fillText(headerTag, 40, 130);

  ctx.fillStyle = '#f8fafc';
  ctx.font = '700 38px system-ui, sans-serif';
  const mainTitle =
    variant === 'student'
      ? 'Tuesday Classes'
      : variant === 'gym'
      ? 'Upper Body A'
      : 'Live Hall Scan';
  ctx.fillText(mainTitle, 40, 180);

  if (variant === 'student') {
    const cards = [
      { y: 230, color: '#2563eb', title: 'CS 301 · Algorithms', sub: '08:30 AM · Room B12' },
      { y: 390, color: '#7c3aed', title: 'SE 204 · UI Systems', sub: '11:00 AM · Lab 04' },
      { y: 550, color: '#06b6d4', title: 'MATH 210 · Linear Alg', sub: '02:00 PM · Hall C' },
    ];
    cards.forEach((c) => {
      ctx.fillStyle = 'rgba(30, 41, 59, 0.78)';
      drawRoundedRectPath(ctx, 36, c.y, 440, 132, 24);
      ctx.fill();
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.22)';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = c.color;
      drawRoundedRectPath(ctx, 56, c.y + 28, 10, 76, 5);
      ctx.fill();

      ctx.fillStyle = '#f8fafc';
      ctx.font = '600 26px system-ui, sans-serif';
      ctx.fillText(c.title, 84, c.y + 56);
      ctx.fillStyle = '#94a3b8';
      ctx.font = '400 20px system-ui, sans-serif';
      ctx.fillText(c.sub, 84, c.y + 94);
    });

    // Bottom GPA card
    ctx.fillStyle = 'rgba(37, 99, 235, 0.22)';
    drawRoundedRectPath(ctx, 36, 725, 440, 175, 28);
    ctx.fill();
    ctx.fillStyle = '#38bdf8';
    ctx.font = '600 22px system-ui, sans-serif';
    ctx.fillText('TARGET SEMESTER GPA', 64, 775);
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 64px system-ui, sans-serif';
    ctx.fillText('3.88', 64, 855);
  } else if (variant === 'gym') {
    // Progress rings
    const drawRing = (cx: number, cy: number, pct: number, color: string, label: string) => {
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.18)';
      ctx.lineWidth = 18;
      ctx.beginPath();
      ctx.arc(cx, cy, 68, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = color;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(cx, cy, 68, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * pct);
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.font = '700 30px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`${Math.round(pct * 100)}%`, cx, cy + 10);
      ctx.fillStyle = '#94a3b8';
      ctx.font = '500 18px system-ui, sans-serif';
      ctx.fillText(label, cx, cy + 104);
      ctx.textAlign = 'left';
    };

    drawRing(148, 320, 0.78, '#06b6d4', 'STRENGTH');
    drawRing(364, 320, 0.62, '#8b5cf6', 'VOLUME');

    // Workout rows
    const sets = ['Bench Press · 80kg × 8', 'Incline Row · 34kg × 10', 'Cable Fly · 22kg × 12'];
    sets.forEach((label, idx) => {
      const y = 475 + idx * 120;
      ctx.fillStyle = 'rgba(30, 41, 59, 0.78)';
      drawRoundedRectPath(ctx, 36, y, 440, 96, 22);
      ctx.fill();
      ctx.fillStyle = '#f8fafc';
      ctx.font = '600 24px system-ui, sans-serif';
      ctx.fillText(label, 60, y + 56);
    });
  } else {
    // QR card
    ctx.fillStyle = 'rgba(30, 41, 59, 0.85)';
    drawRoundedRectPath(ctx, 56, 240, 400, 420, 32);
    ctx.fill();
    ctx.strokeStyle = 'rgba(6, 182, 212, 0.45)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Stylized QR matrix
    ctx.fillStyle = '#f8fafc';
    drawRoundedRectPath(ctx, 116, 290, 280, 280, 18);
    ctx.fill();

    ctx.fillStyle = '#0f172a';
    const cell = 24;
    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        if ((r * 7 + c * 13) % 3 === 0 || (r < 3 && c < 3) || (r < 3 && c > 5) || (r > 5 && c < 3)) {
          ctx.fillRect(148 + c * cell, 322 + r * cell, cell - 4, cell - 4);
        }
      }
    }

    ctx.fillStyle = '#22d3ee';
    ctx.font = '600 24px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('VERIFIED · 98.4% ON-TIME', 256, 622);
    ctx.textAlign = 'left';

    // Bottom metrics row
    ctx.fillStyle = 'rgba(30, 41, 59, 0.8)';
    drawRoundedRectPath(ctx, 36, 705, 440, 160, 24);
    ctx.fill();
    ctx.fillStyle = '#94a3b8';
    ctx.font = '500 20px system-ui, sans-serif';
    ctx.fillText('ACTIVE COHORT CHECK-INS', 64, 755);
    ctx.fillStyle = '#f8fafc';
    ctx.font = '700 54px system-ui, sans-serif';
    ctx.fillText('142 / 145', 64, 828);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

function buildPhoneAssembly(
  variant: 'student' | 'gym' | 'attendance',
  maxAnisotropy: number,
  chassisMat: THREE.Material,
  glassMat: THREE.Material,
  buttonMat: THREE.Material
): { group: THREE.Group; geometries: THREE.BufferGeometry[]; textures: THREE.Texture[]; materials: THREE.Material[] } {
  const group = new THREE.Group();
  const geometries: THREE.BufferGeometry[] = [];
  const textures: THREE.Texture[] = [];
  const materials: THREE.Material[] = [];

  const phoneW = 1.48;
  const phoneH = 2.98;
  const radius = 0.22;

  // 1. Extruded beveled titanium frame
  const frameShape = createRoundedRectShape(phoneW, phoneH, radius);
  const frameGeo = new THREE.ExtrudeGeometry(frameShape, {
    depth: 0.11,
    bevelEnabled: true,
    bevelSegments: 4,
    steps: 1,
    bevelSize: 0.03,
    bevelThickness: 0.03,
  });
  frameGeo.center();
  geometries.push(frameGeo);
  const frameMesh = new THREE.Mesh(frameGeo, chassisMat);
  frameMesh.castShadow = true;
  frameMesh.receiveShadow = true;
  group.add(frameMesh);

  // 2. Front dark glass bezel plate
  const bezelShape = createRoundedRectShape(phoneW - 0.04, phoneH - 0.04, radius - 0.02);
  const bezelGeo = new THREE.ShapeGeometry(bezelShape);
  geometries.push(bezelGeo);
  const bezelMesh = new THREE.Mesh(bezelGeo, glassMat);
  bezelMesh.position.z = 0.088;
  group.add(bezelMesh);

  // 3. Illuminated procedural UI screen
  const screenTex = drawPhoneScreenTexture(variant, maxAnisotropy);
  textures.push(screenTex);
  const screenMat = new THREE.MeshStandardMaterial({
    map: screenTex,
    emissiveMap: screenTex,
    emissive: new THREE.Color(0xffffff),
    emissiveIntensity: 0.48,
    roughness: 0.16,
    metalness: 0.05,
  });
  materials.push(screenMat);

  const screenGeo = new THREE.PlaneGeometry(phoneW - 0.14, phoneH - 0.16);
  geometries.push(screenGeo);
  const screenMesh = new THREE.Mesh(screenGeo, screenMat);
  screenMesh.position.z = 0.091;
  group.add(screenMesh);

  // 4. Dynamic Island camera pill
  const islandShape = createRoundedRectShape(0.38, 0.09, 0.045);
  const islandGeo = new THREE.ShapeGeometry(islandShape);
  geometries.push(islandGeo);
  const islandMesh = new THREE.Mesh(islandGeo, glassMat);
  islandMesh.position.set(0, phoneH / 2 - 0.21, 0.094);
  group.add(islandMesh);

  // 5. Side power & volume tactile buttons
  const powerBtnGeo = new THREE.BoxGeometry(0.03, 0.34, 0.04);
  geometries.push(powerBtnGeo);
  const powerBtn = new THREE.Mesh(powerBtnGeo, buttonMat);
  powerBtn.position.set(phoneW / 2 + 0.03, 0.35, 0);
  group.add(powerBtn);

  const volBtnGeo = new THREE.BoxGeometry(0.03, 0.24, 0.04);
  geometries.push(volBtnGeo);
  const volUp = new THREE.Mesh(volBtnGeo, buttonMat);
  volUp.position.set(-phoneW / 2 - 0.03, 0.45, 0);
  const volDown = new THREE.Mesh(volBtnGeo, buttonMat);
  volDown.position.set(-phoneW / 2 - 0.03, 0.12, 0);
  group.add(volUp, volDown);

  return { group, geometries, textures, materials };
}

export const HeroScene3D: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { theme, reducedMotion } = useAppContext();
  const [webglFallback, setWebglFallback] = useState(false);

  const themeRef = useRef(theme);
  const reducedMotionRef = useRef(reducedMotion);
  themeRef.current = theme;
  reducedMotionRef.current = reducedMotion;

  useEffect(() => {
    const mount = containerRef.current;
    if (!mount) return;

    // Acquire a single WebGL context on the target canvas before constructing Three.js,
    // so environments without WebGL fall back cleanly without THREE.WebGLRenderer errors.
    const targetCanvas = document.createElement('canvas');
    let glContext: WebGL2RenderingContext | WebGLRenderingContext | null = null;
    try {
      glContext =
        (targetCanvas.getContext('webgl2', {
          alpha: true,
          antialias: true,
          powerPreference: 'high-performance',
        }) as WebGL2RenderingContext | null) ||
        (targetCanvas.getContext('webgl2', { alpha: true }) as WebGL2RenderingContext | null) ||
        (targetCanvas.getContext('webgl', { alpha: true }) as WebGLRenderingContext | null);
    } catch {
      glContext = null;
    }

    if (!glContext) {
      setWebglFallback(true);
      return;
    }

    const isSoftwareGl = (() => {
      try {
        if (!(glContext instanceof WebGL2RenderingContext)) return true;
        const ext = glContext.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : glContext.RENDERER;
        const gpu = String(glContext.getParameter(param));
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer | null = null;
    let canvas: HTMLCanvasElement | null = null;
    let frameId = 0;
    let disposed = false;
    let cleanupListeners: (() => void) | null = null;
    const disposables: {
      geometries: THREE.BufferGeometry[];
      materials: THREE.Material[];
      textures: THREE.Texture[];
    } = {
      geometries: [],
      materials: [],
      textures: [],
    };

    try {
      renderer = new THREE.WebGLRenderer({
        canvas: targetCanvas,
        context: glContext,
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });

      canvas = renderer.domElement;
      canvas.style.width = '100%';
      canvas.style.height = '100%';
      canvas.style.display = 'block';
      mount.appendChild(canvas);

      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.12;
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
      renderer.shadowMap.enabled = !isSoftwareGl;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;

      const scene = new THREE.Scene();
      const width = mount.clientWidth || 640;
      const height = mount.clientHeight || 520;
      const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
      camera.position.set(0, 0.15, 8.6);
      renderer.setSize(width, height, false);

      // Mandatory Studio Environment Reflection
      const pmremGenerator = new THREE.PMREMGenerator(renderer);
      const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environment = envTexture;
      pmremGenerator.dispose();
      disposables.textures.push(envTexture);

      // 3-Point Studio Lighting Rig
      const hemiLight = new THREE.HemisphereLight(0x93c5fd, 0x1e1b4b, 0.85);
      scene.add(hemiLight);

      const keyLight = new THREE.DirectionalLight(0xfff7ed, 2.1);
      keyLight.position.set(5, 7, 6);
      keyLight.castShadow = !isSoftwareGl;
      scene.add(keyLight);

      const rimPurple = new THREE.PointLight(0x8b5cf6, 8.0, 18, 2);
      rimPurple.position.set(-4.5, 2.5, -2.5);
      scene.add(rimPurple);

      const rimCyan = new THREE.PointLight(0x06b6d4, 7.5, 18, 2);
      rimCyan.position.set(4.5, -2.0, -2.0);
      scene.add(rimCyan);

      // Shared PBR Materials
      const chassisMat = new THREE.MeshPhysicalMaterial({
        color: 0x1e293b,
        metalness: 0.92,
        roughness: 0.22,
        clearcoat: 0.65,
        clearcoatRoughness: 0.15,
      });
      const glassMat = new THREE.MeshPhysicalMaterial({
        color: 0x050814,
        metalness: 0.1,
        roughness: 0.08,
        clearcoat: 1.0,
      });
      const buttonMat = new THREE.MeshStandardMaterial({
        color: 0x64748b,
        metalness: 0.95,
        roughness: 0.25,
      });
      const accentCyanMat = new THREE.MeshPhysicalMaterial({
        color: 0x06b6d4,
        metalness: 0.45,
        roughness: 0.2,
        clearcoat: 0.8,
      });
      const accentPurpleMat = new THREE.MeshPhysicalMaterial({
        color: 0x7c3aed,
        metalness: 0.65,
        roughness: 0.25,
        clearcoat: 0.7,
      });
      const accentBlueMat = new THREE.MeshPhysicalMaterial({
        color: 0x2563eb,
        metalness: 0.75,
        roughness: 0.2,
      });

      const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();
      disposables.materials.push(chassisMat, glassMat, buttonMat, accentCyanMat, accentPurpleMat, accentBlueMat);

      const masterGroup = new THREE.Group();
      scene.add(masterGroup);

      // 3 Composite Phones
      const centerPhone = buildPhoneAssembly('student', maxAnisotropy, chassisMat, glassMat, buttonMat);
      const leftPhone = buildPhoneAssembly('gym', maxAnisotropy, chassisMat, glassMat, buttonMat);
      const rightPhone = buildPhoneAssembly('attendance', maxAnisotropy, chassisMat, glassMat, buttonMat);

      [centerPhone, leftPhone, rightPhone].forEach((p) => {
        disposables.geometries.push(...p.geometries);
        disposables.materials.push(...p.materials);
        disposables.textures.push(...p.textures);
      });

      centerPhone.group.position.set(0, 0.08, 0.55);
      centerPhone.group.rotation.set(-0.06, -0.14, 0.02);
      centerPhone.group.scale.setScalar(1.02);

      leftPhone.group.position.set(-1.95, -0.25, -0.65);
      leftPhone.group.rotation.set(0.08, 0.38, 0.14);
      leftPhone.group.scale.setScalar(0.82);

      rightPhone.group.position.set(1.98, 0.22, -0.58);
      rightPhone.group.rotation.set(-0.1, -0.44, -0.12);
      rightPhone.group.scale.setScalar(0.84);

      masterGroup.add(centerPhone.group, leftPhone.group, rightPhone.group);

      // Floating Geometric Shapes (Orbiting accents)
      const torusGeo = new THREE.TorusGeometry(0.46, 0.085, 20, 48);
      const octaGeo = new THREE.OctahedronGeometry(0.34, 0);
      const icosaGeo = new THREE.IcosahedronGeometry(0.28, 0);
      const ringGeo = new THREE.TorusGeometry(2.65, 0.018, 12, 96);
      disposables.geometries.push(torusGeo, octaGeo, icosaGeo, ringGeo);

      const torusMesh = new THREE.Mesh(torusGeo, accentCyanMat);
      torusMesh.position.set(-2.3, 1.55, -0.2);

      const octaMesh = new THREE.Mesh(octaGeo, accentPurpleMat);
      octaMesh.position.set(2.35, -1.45, 0.25);

      const icosaMesh = new THREE.Mesh(icosaGeo, accentBlueMat);
      icosaMesh.position.set(-1.35, -1.75, 0.7);

      const haloRing = new THREE.Mesh(ringGeo, accentBlueMat);
      haloRing.rotation.set(Math.PI * 0.42, 0.25, 0);
      haloRing.position.set(0, 0, -1.1);

      masterGroup.add(torusMesh, octaMesh, icosaMesh, haloRing);

      // Pre-compile shaders on real GPU
      if (!isSoftwareGl) {
        renderer.compile(scene, camera);
      }

      // Pointer & touch tracking
      const targetPointer = { x: 0, y: 0 };
      const currentPointer = { x: 0, y: 0 };

      const updatePointerFromClient = (clientX: number, clientY: number) => {
        const rect = mount.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        targetPointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
        targetPointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      };

      const onPointerMove = (e: PointerEvent) => updatePointerFromClient(e.clientX, e.clientY);
      const onTouchMove = (e: TouchEvent) => {
        if (e.touches[0]) {
          updatePointerFromClient(e.touches[0].clientX, e.touches[0].clientY);
        }
      };
      const onPointerLeave = () => {
        targetPointer.x = 0;
        targetPointer.y = 0;
      };

      mount.addEventListener('pointermove', onPointerMove, { passive: true });
      mount.addEventListener('touchstart', onTouchMove, { passive: true });
      mount.addEventListener('touchmove', onTouchMove, { passive: true });
      mount.addEventListener('pointerleave', onPointerLeave, { passive: true });

      const activeRenderer = renderer;
      const onResize = () => {
        if (!mount || disposed) return;
        const w = mount.clientWidth || 640;
        const h = mount.clientHeight || 520;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        activeRenderer.setSize(w, h, false);
        if (reducedMotionRef.current) {
          activeRenderer.render(scene, camera);
        }
      };
      window.addEventListener('resize', onResize);

      const onContextLost = (e: Event) => {
        e.preventDefault();
        setWebglFallback(true);
      };
      canvas.addEventListener('webglcontextlost', onContextLost);

      cleanupListeners = () => {
        window.removeEventListener('resize', onResize);
        mount.removeEventListener('pointermove', onPointerMove);
        mount.removeEventListener('touchstart', onTouchMove);
        mount.removeEventListener('touchmove', onTouchMove);
        mount.removeEventListener('pointerleave', onPointerLeave);
        canvas?.removeEventListener('webglcontextlost', onContextLost);
      };

      const clock = new THREE.Clock();

      function afterDraw(cb: () => void) {
        const gl = activeRenderer.getContext() as WebGL2RenderingContext | null;
        if (!gl || typeof gl.fenceSync !== 'function') {
          frameId = window.setTimeout(cb, 80);
          return;
        }
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) return;
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      }

      function tick() {
        if (disposed) return;
        try {
          const delta = Math.min(clock.getDelta(), 0.05);
          const elapsed = clock.getElapsedTime();

          if (!reducedMotionRef.current) {
            currentPointer.x = THREE.MathUtils.damp(currentPointer.x, targetPointer.x, 4.5, delta);
            currentPointer.y = THREE.MathUtils.damp(currentPointer.y, targetPointer.y, 4.5, delta);

            masterGroup.rotation.y = currentPointer.x * 0.34 + Math.sin(elapsed * 0.45) * 0.06;
            masterGroup.rotation.x = -currentPointer.y * 0.22 + Math.cos(elapsed * 0.35) * 0.04;

            centerPhone.group.position.y = 0.08 + Math.sin(elapsed * 1.1) * 0.09;
            leftPhone.group.position.y = -0.25 + Math.sin(elapsed * 1.0 + 1.4) * 0.11;
            rightPhone.group.position.y = 0.22 + Math.sin(elapsed * 1.05 + 2.6) * 0.1;

            torusMesh.rotation.x = elapsed * 0.55;
            torusMesh.rotation.y = elapsed * 0.4;
            octaMesh.rotation.y = -elapsed * 0.6;
            octaMesh.rotation.z = elapsed * 0.35;
            icosaMesh.rotation.x = elapsed * 0.45;
            icosaMesh.rotation.z = -elapsed * 0.5;
            haloRing.rotation.z = elapsed * 0.15;
          }

          activeRenderer.render(scene, camera);

          if (!reducedMotionRef.current) {
            if (isSoftwareGl) {
              afterDraw(tick);
            } else {
              frameId = requestAnimationFrame(tick);
            }
          }
        } catch {
          setWebglFallback(true);
        }
      }

      tick();
    } catch {
      if (canvas && canvas.parentNode === mount) {
        mount.removeChild(canvas);
      }
      renderer?.dispose();
      setWebglFallback(true);
      return;
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      cleanupListeners?.();

      disposables.geometries.forEach((g) => g.dispose());
      disposables.materials.forEach((m) => m.dispose());
      disposables.textures.forEach((t) => t.dispose());
      renderer?.dispose();
      if (canvas && canvas.parentNode === mount) {
        mount.removeChild(canvas);
      }
    };
  }, []);

  if (webglFallback) {
    return (
      <div className="relative flex h-[420px] lg:h-[520px] w-full items-center justify-center rounded-3xl glass-panel overflow-hidden p-8">
        <img
          src={universityHelperImg}
          alt="Vxcoders mobile and web application showcase"
          referrerPolicy="no-referrer"
          className="h-full w-full rounded-2xl object-cover"
        />
      </div>
    );
  }

  return (
    <div className="relative h-[420px] sm:h-[480px] lg:h-[540px] w-full">
      <div
        ref={containerRef}
        className="h-full w-full cursor-grab active:cursor-grabbing touch-pan-y"
        aria-label="Interactive 3D showcase of Vxcoders mobile applications"
      />
    </div>
  );
};
