/**
 * ==========================================================================
 * SWASTIK PANDEY — DEVELOPER PORTFOLIO
 * 3D Big Data & Cloud Technologies Background Engine
 * 
 * Inspired by:
 *  - "Real-World Applications of Big Data & Cloud Technologies"
 *  - Distributed Systems, Cloud Clusters, Neural Data Pipelines & SQL Shards
 * 
 * Features:
 *  - Interactive 3D Interconnected Cloud Node Mesh (Distributed Network)
 *  - Moving Data Packets & Streaming Pipelines along Network Edges
 *  - Floating Holographic Data Crystals / Cloud Server Shards
 *  - Technical Cybernetic Isometric Grid / Matrix Topography
 *  - Dynamic Mouse Parallax & Magnetic Network Probing
 *  - Scroll-Driven 3D Data Stream Elevation
 *  - Dark (Futuristic Cyber Crimson) & Light (Enterprise Cloud) Dynamic Themes
 *  - 60FPS Ultra-Lightweight WebGL with 2D Canvas Fallback
 * ==========================================================================
 */

(function () {
  'use strict';

  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isMobile = window.innerWidth <= 768;

  const getThemeDensity = (theme) => {
    const lightBoost = theme === 'light' ? 1.55 : 1;

    return {
      nodeCount: prefersReducedMotion
        ? Math.round(40 * lightBoost)
        : (isMobile ? Math.round(70 * lightBoost) : Math.round(150 * lightBoost)),
      connectionDistance: isMobile ? (theme === 'light' ? 220 : 180) : (theme === 'light' ? 280 : 230),
      shardCount: isMobile
        ? Math.round((theme === 'light' ? 9 : 6) * lightBoost)
        : Math.round((theme === 'light' ? 22 : 14) * lightBoost),
      packetCount: isMobile
        ? Math.round((theme === 'light' ? 45 : 30) * lightBoost)
        : Math.round((theme === 'light' ? 120 : 80) * lightBoost),
      nodeOpacity: theme === 'dark' ? 0.9 : 0.82,
      lineOpacity: theme === 'dark' ? 0.22 : 0.34,
      packetOpacity: theme === 'dark' ? 0.8 : 0.74,
      shardOpacity: theme === 'dark' ? 0.35 : 0.5,
      nodeSize: isMobile ? 14 : 20,
      packetSize: isMobile ? 9 : 14
    };
  };

  let currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
  const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
  let scrollProgress = 0;

  // Track window scroll for 3D camera data traversal
  window.addEventListener('scroll', () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    scrollProgress = docHeight > 0 ? window.scrollY / docHeight : 0;
  }, { passive: true });

  // Track mouse coordinates for smooth network parallax
  window.addEventListener('mousemove', (e) => {
    mouse.targetX = (e.clientX - window.innerWidth / 2) * 0.25;
    mouse.targetY = (e.clientY - window.innerHeight / 2) * 0.2;
  }, { passive: true });

  // =========================================================================
  // 1. THREE.JS 3D BIG DATA & CLOUD NETWORK ENGINE
  // =========================================================================
  function initBigDataCloudEngine() {
    if (typeof THREE === 'undefined') {
      initCanvas2DFallback();
      return;
    }

    try {
      // Scene, Camera & WebGL Renderer
      const scene = new THREE.Scene();
      scene.fog = new THREE.FogExp2(currentTheme === 'dark' ? 0x070709 : 0xf8fafc, 0.00075);

      const camera = new THREE.PerspectiveCamera(
        55,
        window.innerWidth / window.innerHeight,
        1,
        3500
      );
      camera.position.set(0, 0, 700);

      const renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        alpha: true,
        antialias: !isMobile,
        powerPreference: 'high-performance'
      });
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

      // --- Node Color Palette Helper ---
      const themeDensity = getThemeDensity(currentTheme);
      const getNodeColor = () => (currentTheme === 'dark' ? 0xff4d5a : 0x38bdf8);
      const getLineColor = () => (currentTheme === 'dark' ? 0xff4d5a : 0x0284c7);

      // --- 1. Cloud Network Nodes & Data Topology Mesh ---
      const NODE_COUNT = themeDensity.nodeCount;
      const CONNECTION_DIST = themeDensity.connectionDistance;

      const nodes = [];
      const nodePositions = new Float32Array(NODE_COUNT * 3);

      for (let i = 0; i < NODE_COUNT; i++) {
        const x = (Math.random() - 0.5) * 1600;
        const y = (Math.random() - 0.5) * 1100;
        const z = (Math.random() - 0.5) * 900;

        nodePositions[i * 3] = x;
        nodePositions[i * 3 + 1] = y;
        nodePositions[i * 3 + 2] = z;

        nodes.push({
          x, y, z,
          originX: x, originY: y, originZ: z,
          vx: (Math.random() - 0.5) * 0.45,
          vy: (Math.random() - 0.5) * 0.45,
          vz: (Math.random() - 0.5) * 0.35,
          radius: Math.random() * 4 + 3
        });
      }

      // Circular Glowing Node Texture
      const pCanvas = document.createElement('canvas');
      pCanvas.width = 64;
      pCanvas.height = 64;
      const ctx = pCanvas.getContext('2d');
      const radGrad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
      radGrad.addColorStop(0, 'rgba(255, 255, 255, 1)');
      radGrad.addColorStop(0.3, currentTheme === 'dark' ? 'rgba(255, 77, 90, 0.85)' : 'rgba(56, 189, 248, 0.9)');
      radGrad.addColorStop(0.7, currentTheme === 'dark' ? 'rgba(255, 77, 90, 0.25)' : 'rgba(14, 165, 233, 0.2)');
      radGrad.addColorStop(1, currentTheme === 'dark' ? 'rgba(255, 77, 90, 0)' : 'rgba(14, 165, 233, 0)');
      ctx.fillStyle = radGrad;
      ctx.fillRect(0, 0, 64, 64);
      const nodeTexture = new THREE.CanvasTexture(pCanvas);

      const nodeGeo = new THREE.BufferGeometry();
      nodeGeo.setAttribute('position', new THREE.BufferAttribute(nodePositions, 3));

      const nodeMat = new THREE.PointsMaterial({
        size: themeDensity.nodeSize,
        map: nodeTexture,
        transparent: true,
        opacity: themeDensity.nodeOpacity,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });

      const nodePoints = new THREE.Points(nodeGeo, nodeMat);
      scene.add(nodePoints);

      // --- 2. Dynamic Interconnected Data Pipelines (Line Segments) ---
      const maxLines = (NODE_COUNT * (NODE_COUNT - 1)) / 2;
      const linePositions = new Float32Array(maxLines * 6);
      const lineGeo = new THREE.BufferGeometry();
      lineGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));

      const lineMat = new THREE.LineBasicMaterial({
        color: getLineColor(),
        transparent: true,
        opacity: themeDensity.lineOpacity,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });

      const lineMesh = new THREE.LineSegments(lineGeo, lineMat);
      scene.add(lineMesh);

      // --- 3. Floating Cloud Data Shards (Rotating Holographic Tech Cubes) ---
      const SHARD_COUNT = themeDensity.shardCount;
      const shardMeshes = [];
      const boxGeo = new THREE.BoxGeometry(40, 40, 40);
      const octGeo = new THREE.OctahedronGeometry(28, 0);

      for (let i = 0; i < SHARD_COUNT; i++) {
        const isOct = i % 2 === 0;
        const geom = isOct ? octGeo : boxGeo;

        const shardMat = new THREE.MeshBasicMaterial({
          color: i % 3 === 0 ? (currentTheme === 'dark' ? 0xff4d5a : 0xf43f5e) : (currentTheme === 'dark' ? 0x38bdf8 : 0x0ea5e9),
          wireframe: true,
          transparent: true,
          opacity: themeDensity.shardOpacity
        });

        const shard = new THREE.Mesh(geom, shardMat);
        shard.position.set(
          (Math.random() - 0.5) * 1400,
          (Math.random() - 0.5) * 900,
          (Math.random() - 0.5) * 600
        );

        shard.rotation.set(
          Math.random() * Math.PI,
          Math.random() * Math.PI,
          Math.random() * Math.PI
        );

        scene.add(shard);
        shardMeshes.push({
          mesh: shard,
          rx: (Math.random() - 0.5) * 0.015,
          ry: (Math.random() - 0.5) * 0.015,
          floatSpeed: 0.01 + Math.random() * 0.02,
          floatAmp: 10 + Math.random() * 15,
          baseY: shard.position.y
        });
      }

      // --- 4. High-Speed Data Stream Packets ---
      const PACKET_COUNT = themeDensity.packetCount;
      const packetGeo = new THREE.BufferGeometry();
      const packetPos = new Float32Array(PACKET_COUNT * 3);
      const packetVel = [];

      for (let i = 0; i < PACKET_COUNT; i++) {
        packetPos[i * 3] = (Math.random() - 0.5) * 1600;
        packetPos[i * 3 + 1] = (Math.random() - 0.5) * 1000;
        packetPos[i * 3 + 2] = (Math.random() - 0.5) * 700;

        packetVel.push({
          speedX: prefersReducedMotion ? 0.3 : (1.5 + Math.random() * 3.5),
          wave: Math.random() * Math.PI * 2
        });
      }
      packetGeo.setAttribute('position', new THREE.BufferAttribute(packetPos, 3));

      const packetMat = new THREE.PointsMaterial({
        size: themeDensity.packetSize,
        map: nodeTexture,
        transparent: true,
        opacity: themeDensity.packetOpacity,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });
      const dataPackets = new THREE.Points(packetGeo, packetMat);
      scene.add(dataPackets);

      // --- 5. Technical Isometric Cyber Grid Floor ---
      const gridHelper = new THREE.GridHelper(
        2200,
        35,
        currentTheme === 'dark' ? 0xff4d5a : 0x0284c7,
        currentTheme === 'dark' ? 0x1e1e2d : 0xe2e8f0
      );
      gridHelper.position.y = -350;
      scene.add(gridHelper);

      // --- Dynamic Theme Synchronization ---
      window.update3DTheme = function (theme) {
        currentTheme = theme;
        const nextDensity = getThemeDensity(theme);
        scene.fog.color.setHex(theme === 'dark' ? 0x070709 : 0xf8fafc);
        lineMat.color.setHex(theme === 'dark' ? 0xff4d5a : 0x0284c7);
        lineMat.opacity = nextDensity.lineOpacity;
        nodeMat.opacity = nextDensity.nodeOpacity;
        nodeMat.size = nextDensity.nodeSize;
        packetMat.opacity = nextDensity.packetOpacity;
        packetMat.size = nextDensity.packetSize;

        shardMeshes.forEach((s, idx) => {
          s.mesh.material.color.setHex(
            idx % 3 === 0
              ? (theme === 'dark' ? 0xff4d5a : 0xf43f5e)
              : (theme === 'dark' ? 0x38bdf8 : 0x0ea5e9)
          );
          s.mesh.material.opacity = nextDensity.shardOpacity;
        });

        // Recreate grid helper for theme
        scene.remove(gridHelper);
        const newGrid = new THREE.GridHelper(
          2200,
          35,
          theme === 'dark' ? 0xff4d5a : 0x0284c7,
          theme === 'dark' ? 0x1e1e2d : 0xe2e8f0
        );
        newGrid.position.y = -350;
        scene.add(newGrid);
      };

      // --- Window Resize Listener ---
      window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      }, { passive: true });

      // --- Tab Visibility Pause ---
      let isTabActive = true;
      document.addEventListener('visibilitychange', () => {
        isTabActive = !document.hidden;
      });

      // --- Animation Loop ---
      let clock = 0;
      function animate() {
        requestAnimationFrame(animate);
        if (!isTabActive) return;

        clock += 0.015;

        // 1. Camera Navigation (Mouse Parallax + Scroll Pipeline Descent)
        if (!prefersReducedMotion) {
          mouse.x += (mouse.targetX - mouse.x) * 0.045;
          mouse.y += (mouse.targetY - mouse.y) * 0.045;

          const scrollZ = scrollProgress * -250;
          const scrollY = scrollProgress * 100;

          camera.position.x = mouse.x * 0.8;
          camera.position.y = -mouse.y * 0.6 + scrollY;
          camera.position.z = 700 + scrollZ;
          camera.lookAt(0, scrollY * 0.4, 0);
        }

        // 2. Update Cloud Network Nodes & Dynamic Pipelines
        const positions = nodeGeo.attributes.position.array;
        let lineVertexCount = 0;
        const lineArray = lineGeo.attributes.position.array;

        for (let i = 0; i < NODE_COUNT; i++) {
          const n = nodes[i];

          // Gentle drifting within bounded volume
          n.x += n.vx;
          n.y += n.vy;
          n.z += n.vz;

          if (n.x < -800 || n.x > 800) n.vx *= -1;
          if (n.y < -550 || n.y > 550) n.vy *= -1;
          if (n.z < -450 || n.z > 450) n.vz *= -1;

          positions[i * 3] = n.x;
          positions[i * 3 + 1] = n.y;
          positions[i * 3 + 2] = n.z;

          // Connect adjacent data nodes
          for (let j = i + 1; j < NODE_COUNT; j++) {
            const n2 = nodes[j];
            const dx = n.x - n2.x;
            const dy = n.y - n2.y;
            const dz = n.z - n2.z;
            const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

            if (dist < CONNECTION_DIST) {
              lineArray[lineVertexCount * 3] = n.x;
              lineArray[lineVertexCount * 3 + 1] = n.y;
              lineArray[lineVertexCount * 3 + 2] = n.z;

              lineArray[lineVertexCount * 3 + 3] = n2.x;
              lineArray[lineVertexCount * 3 + 4] = n2.y;
              lineArray[lineVertexCount * 3 + 5] = n2.z;

              lineVertexCount += 2;
            }
          }
        }

        nodeGeo.attributes.position.needsUpdate = true;
        lineGeo.setDrawRange(0, lineVertexCount);
        lineGeo.attributes.position.needsUpdate = true;

        // 3. Rotate & Float Holographic Data Shards
        shardMeshes.forEach((item, idx) => {
          item.mesh.rotation.x += item.rx;
          item.mesh.rotation.y += item.ry;
          item.mesh.position.y = item.baseY + Math.sin(clock * item.floatSpeed + idx) * item.floatAmp;
        });

        // 4. Stream Big Data Packets
        const pkPositions = packetGeo.attributes.position.array;
        for (let i = 0; i < PACKET_COUNT; i++) {
          const idx = i * 3;
          const v = packetVel[i];

          pkPositions[idx] += v.speedX;
          pkPositions[idx + 1] += Math.sin(clock * 2 + v.wave) * 0.8;

          if (pkPositions[idx] > 800) {
            pkPositions[idx] = -800;
            pkPositions[idx + 1] = (Math.random() - 0.5) * 1000;
          }
        }
        packetGeo.attributes.position.needsUpdate = true;

        renderer.render(scene, camera);
      }

      animate();
    } catch (err) {
      console.warn('Big Data 3D Engine fallback to 2D Canvas:', err);
      initCanvas2DFallback();
    }
  }

  // =========================================================================
  // 2. 2D CANVAS BIG DATA FALLBACK ENGINE
  // =========================================================================
  function initCanvas2DFallback() {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const NODES_2D = currentTheme === 'light'
      ? (isMobile ? 55 : 110)
      : (isMobile ? 35 : 70);
    const nodes2d = [];

    for (let i = 0; i < NODES_2D; i++) {
      nodes2d.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.8,
        vy: (Math.random() - 0.5) * 0.8,
        radius: Math.random() * 3 + 2
      });
    }

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }, { passive: true });

    window.update3DTheme = function (theme) {
      currentTheme = theme;
    };

    let isTabActive = true;
    document.addEventListener('visibilitychange', () => {
      isTabActive = !document.hidden;
    });

    function draw() {
      requestAnimationFrame(draw);
      if (!isTabActive) return;

      ctx.clearRect(0, 0, width, height);

      const nodeColor = currentTheme === 'dark' ? '#ff4d5a' : '#38bdf8';
      const lineColor = currentTheme === 'dark' ? 'rgba(255, 77, 90, 0.15)' : 'rgba(14, 165, 233, 0.18)';

      for (let i = 0; i < NODES_2D; i++) {
        const n = nodes2d[i];
        n.x += n.vx;
        n.y += n.vy;

        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fillStyle = nodeColor;
        ctx.fill();

        for (let j = i + 1; j < NODES_2D; j++) {
          const n2 = nodes2d[j];
          const dist = Math.hypot(n.x - n2.x, n.y - n2.y);
          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(n2.x, n2.y);
            ctx.strokeStyle = lineColor;
            ctx.stroke();
          }
        }
      }
    }

    draw();
  }

  // Initialize on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initBigDataCloudEngine);
  } else {
    initBigDataCloudEngine();
  }
})();
