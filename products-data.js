/**
 * KLIVIM — Catálogo Estático de Produtos Industriais e Modelos 3D (Three.js)
 * Modelos de alta definição (alta contagem de polígonos, chanfros e materiais PBR)
 * com destaque de falha diretamente na peça defeituosa.
 */
(function (global) {
  'use strict';

  const PRODUCT_CATALOG = [
    {
      markerValue: 0,
      code: 'KL-101',
      id: 'PRD-0101',
      name: 'Motor Elétrico 256T (CAD)',
      type: 'Motor Trifásico',
      weightKg: 30,
      status: 'OK',
      fault: null,
      modelType: 'motor_w22',
      glbUrl: 'models/motor_256t.glb',
      sketchfabId: null
    },
    {
      markerValue: 1,
      code: 'KL-102',
      id: 'PRD-0102',
      name: 'Motoredutor Industrial HGF',
      type: 'Motor + Redutor',
      weightKg: 50,
      status: 'FALHA',
      fault: {
        title: 'Superaquecimento no Mancal Traseiro',
        description: 'Temperatura acima de 95°C detectada na tampa defletora e mancal traseiro.',
        partName: 'rear_bearing_cover',
        position: [-0.44, 0.30, 0.0]
      },
      modelType: 'motor_hgf',
      glbUrl: null,
      sketchfabId: null
    },
    {
      markerValue: 2,
      code: 'KL-103',
      id: 'PRD-0103',
      name: 'Eixo de Transmissão Usinado',
      type: 'Eixo Mecânico',
      weightKg: 18,
      status: 'FALHA',
      fault: {
        title: 'Trinca por Fadiga no Rasgo de Chaveta',
        description: 'Microfissura identificada no alojamento da chaveta e colar de acoplamento.',
        partName: 'keyway_section',
        position: [0.18, 0.28, 0.0]
      },
      modelType: 'shaft',
      glbUrl: null,
      sketchfabId: null
    },
    {
      markerValue: 3,
      code: 'KL-104',
      id: 'PRD-0104',
      name: 'Engrenagem Cilíndrica de Aço',
      type: 'Engrenagem',
      weightKg: 12,
      status: 'OK',
      fault: null,
      modelType: 'gear',
      glbUrl: null,
      sketchfabId: null
    },
    {
      markerValue: 4,
      code: 'KL-105',
      id: 'PRD-0105',
      name: 'Módulo Metálico Reforçado',
      type: 'Carga Industrial',
      weightKg: 120,
      status: 'FALHA',
      fault: {
        title: 'Deformação na Longarina da Base',
        description: 'Empenamento estrutural detectado na longarina frontal do skid metálico.',
        partName: 'base_skid_rail',
        position: [0.0, 0.06, 0.28]
      },
      modelType: 'heavy_module',
      glbUrl: null,
      sketchfabId: null
    }
  ];

  function getProductByCode(code) {
    if (!code) return null;
    const normalized = String(code).trim().toUpperCase();
    return PRODUCT_CATALOG.find(item => item.code.toUpperCase() === normalized || item.id.toUpperCase() === normalized) || null;
  }

  function getProductByMarker(markerValue) {
    const num = Number(markerValue);
    return PRODUCT_CATALOG.find(item => item.markerValue === num) || null;
  }

  function tagPart(meshOrGroup, partName) {
    meshOrGroup.userData.partName = partName;
    meshOrGroup.traverse(child => {
      if (child.isMesh) child.userData.partName = partName;
    });
    return meshOrGroup;
  }

  function createWegPlateTexture(THREE, plateLabel) {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#091526';
    ctx.fillRect(0, 0, 512, 256);
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 10;
    ctx.strokeRect(10, 10, 492, 236);
    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 84px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('WEG', 256, 108);
    ctx.fillStyle = '#e2e8f0';
    ctx.font = 'bold 38px monospace';
    ctx.fillText(plateLabel, 256, 178);
    ctx.fillStyle = '#64748b';
    ctx.font = '24px monospace';
    ctx.fillText('IP55 • 60Hz • 3~ IND', 256, 222);
    const tex = new THREE.CanvasTexture(canvas);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function createChevronTexture(THREE) {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#d97706';
    ctx.fillRect(0, 0, 512, 64);
    ctx.fillStyle = '#0f172a';
    for (let x = -64; x < 576; x += 48) {
      ctx.beginPath();
      ctx.moveTo(x, 64);
      ctx.lineTo(x + 24, 64);
      ctx.lineTo(x + 48, 0);
      ctx.lineTo(x + 24, 0);
      ctx.closePath();
      ctx.fill();
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function createMotorMesh(THREE, bodyColor, accentColor, scale, plateLabel) {
    const group = new THREE.Group();

    const bodyMat = new THREE.MeshStandardMaterial({ color: bodyColor, roughness: 0.42, metalness: 0.48 });
    const castIronMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.55, metalness: 0.55 });
    const darkSteelMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.5, metalness: 0.65 });
    const shaftMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.24, metalness: 0.85 });
    const brassMat = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.35, metalness: 0.78 });
    const accentMat = new THREE.MeshStandardMaterial({ color: accentColor, roughness: 0.4, metalness: 0.5 });
    const plateMat = new THREE.MeshStandardMaterial({
      map: createWegPlateTexture(THREE, plateLabel || 'HGF • 50 KG'),
      roughness: 0.38,
      metalness: 0.5
    });

    // Carcaça cilíndrica de alta resolução
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.23, 0.23, 0.58, 48), bodyMat);
    body.rotation.z = Math.PI / 2;
    body.position.y = 0.30;
    group.add(body);

    // 24 aletas radiais de refrigeração + anéis de reforço
    const finCount = 24;
    for (let i = 0; i < finCount; i++) {
      const angle = (i / finCount) * Math.PI * 2;
      if (Math.sin(angle) < -0.78) continue; // espaço para os pés
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.012, 0.052), bodyMat);
      fin.position.set(0, 0.30 + Math.sin(angle) * 0.245, Math.cos(angle) * 0.245);
      fin.rotation.x = -angle;
      group.add(fin);
    }

    // Anéis estruturais dianteiro e traseiro da carcaça
    [-0.27, 0.27].forEach(x => {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.235, 0.018, 16, 48), accentMat);
      ring.rotation.y = Math.PI / 2;
      ring.position.set(x, 0.30, 0);
      group.add(ring);
    });

    // Flange dianteiro escalonado + parafusos sextavados
    const frontBell = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.175, 0.13, 48), bodyMat);
    frontBell.rotation.z = -Math.PI / 2;
    frontBell.position.set(0.35, 0.30, 0);
    group.add(frontBell);

    const bearingHousing = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.125, 0.06, 36), castIronMat);
    bearingHousing.rotation.z = -Math.PI / 2;
    bearingHousing.position.set(0.43, 0.30, 0);
    group.add(bearingHousing);

    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.025, 6), shaftMat);
      bolt.rotation.z = Math.PI / 2;
      bolt.position.set(0.42, 0.30 + Math.sin(a) * 0.15, Math.cos(a) * 0.15);
      group.add(bolt);
    }

    // Tampa defletora traseira (peça identificável para falha térmica)
    const rearGroup = new THREE.Group();
    const fanCover = new THREE.Mesh(new THREE.CylinderGeometry(0.245, 0.22, 0.18, 48), castIronMat.clone());
    fanCover.rotation.z = Math.PI / 2;
    fanCover.position.set(-0.37, 0.30, 0);
    rearGroup.add(fanCover);

    const rearCap = new THREE.Mesh(new THREE.SphereGeometry(0.22, 36, 24, 0, Math.PI * 2, 0, Math.PI / 2), castIronMat.clone());
    rearCap.rotation.z = Math.PI / 2;
    rearCap.position.set(-0.46, 0.30, 0);
    rearGroup.add(rearCap);

    // Anéis da grade de ventilação traseira
    [0.07, 0.12, 0.17].forEach(r => {
      const grillRing = new THREE.Mesh(new THREE.TorusGeometry(r, 0.008, 12, 36), darkSteelMat);
      grillRing.rotation.y = Math.PI / 2;
      grillRing.position.set(-0.55 + r * 0.18, 0.30, 0);
      rearGroup.add(grillRing);
    });

    group.add(tagPart(rearGroup, 'rear_bearing_cover'));

    // Caixa de ligação superior + tampa com 4 parafusos + prensa-cabo de latão
    const terminalBox = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.13, 0.20), accentMat);
    terminalBox.position.set(0.04, 0.56, 0);
    group.add(terminalBox);

    const terminalLid = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.024, 0.22), castIronMat);
    terminalLid.position.set(0.04, 0.635, 0);
    group.add(terminalLid);

    [-0.08, 0.08].forEach(dx => {
      [-0.08, 0.08].forEach(dz => {
        const lidBolt = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.015, 6), shaftMat);
        lidBolt.position.set(0.04 + dx, 0.652, dz);
        group.add(lidBolt);
      });
    });

    const gland = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.08, 18), brassMat);
    gland.rotation.x = Math.PI / 2;
    gland.position.set(0.04, 0.56, 0.13);
    group.add(gland);

    // Olhal de içamento forjado
    const eyeboltBase = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.032, 0.03, 18), shaftMat);
    eyeboltBase.position.set(-0.16, 0.54, 0);
    group.add(eyeboltBase);
    const eyebolt = new THREE.Mesh(new THREE.TorusGeometry(0.04, 0.012, 14, 28), shaftMat);
    eyebolt.position.set(-0.16, 0.59, 0);
    group.add(eyebolt);

    // Plaqueta oficial WEG
    const nameplate = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.11), plateMat);
    nameplate.position.set(0.02, 0.31, 0.275);
    group.add(nameplate);

    // Eixo torneado com chanfro e rasgo de chaveta
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.24, 36), shaftMat);
    shaft.rotation.z = Math.PI / 2;
    shaft.position.set(0.56, 0.30, 0);
    group.add(shaft);

    const shaftTip = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.052, 0.02, 36), shaftMat);
    shaftTip.rotation.z = -Math.PI / 2;
    shaftTip.position.set(0.69, 0.30, 0);
    group.add(shaftTip);

    const key = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.022, 0.022), darkSteelMat);
    key.position.set(0.57, 0.352, 0);
    group.add(key);

    // Pés fundidos reforçados com nervuras e parafusos de ancoragem
    [-0.19, 0.19].forEach(z => {
      const foot = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.055, 0.11), castIronMat);
      foot.position.set(0, 0.0275, z);
      group.add(foot);
      const rib = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.11, 0.045), bodyMat);
      rib.position.set(0, 0.09, z * 0.85);
      group.add(rib);
      [-0.20, 0.20].forEach(x => {
        const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.028, 6), shaftMat);
        bolt.position.set(x, 0.066, z);
        group.add(bolt);
      });
    });

    group.scale.setScalar(scale || 1);
    return group;
  }

  function createShaftMesh(THREE) {
    const group = new THREE.Group();
    const machinedSteel = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.26, metalness: 0.84 });
    const chromeSteel = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.18, metalness: 0.90 });
    const darkCollarMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.72 });
    const copperRingMat = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.32, metalness: 0.8 });

    // Perfil CNC torneado de alta resolução (LatheGeometry com 64 segmentos)
    const profile = [
      new THREE.Vector2(0.000, -0.54),
      new THREE.Vector2(0.048, -0.54),
      new THREE.Vector2(0.062, -0.515),
      new THREE.Vector2(0.062, -0.35),
      new THREE.Vector2(0.092, -0.33),
      new THREE.Vector2(0.092, -0.22),
      new THREE.Vector2(0.084, -0.215), // canal de anel elástico
      new THREE.Vector2(0.084, -0.195),
      new THREE.Vector2(0.092, -0.19),
      new THREE.Vector2(0.092, -0.06),
      new THREE.Vector2(0.165, -0.045), // flange central chanfrado
      new THREE.Vector2(0.165, 0.045),
      new THREE.Vector2(0.092, 0.06),
      new THREE.Vector2(0.092, 0.33),
      new THREE.Vector2(0.062, 0.35),
      new THREE.Vector2(0.062, 0.515),
      new THREE.Vector2(0.048, 0.54),
      new THREE.Vector2(0.000, 0.54)
    ];

    const latheGeo = new THREE.LatheGeometry(profile, 64);
    const shaftBody = new THREE.Mesh(latheGeo, machinedSteel);
    shaftBody.rotation.z = -Math.PI / 2;
    shaftBody.position.y = 0.24;
    group.add(shaftBody);

    // Anel retentor de bronze no canal esquerdo
    const bronzeRing = new THREE.Mesh(new THREE.TorusGeometry(0.091, 0.012, 16, 48), copperRingMat);
    bronzeRing.rotation.y = Math.PI / 2;
    bronzeRing.position.set(-0.205, 0.24, 0);
    group.add(bronzeRing);

    // Região do colar e rasgo de chaveta (peça identificável para falha por fadiga)
    const keywayGroup = new THREE.Group();
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.115, 0.16, 48), darkCollarMat.clone());
    collar.rotation.z = Math.PI / 2;
    collar.position.set(0.18, 0.24, 0);
    keywayGroup.add(collar);

    const keyBar = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.032, 0.036), chromeSteel.clone());
    keyBar.position.set(0.18, 0.355, 0);
    keywayGroup.add(keyBar);

    group.add(tagPart(keywayGroup, 'keyway_section'));

    // 8 parafusos de acoplamento no flange central
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.115, 6), chromeSteel);
      bolt.rotation.z = Math.PI / 2;
      bolt.position.set(0, 0.24 + Math.sin(a) * 0.132, Math.cos(a) * 0.132);
      group.add(bolt);
    }

    // Estrias na ponta esquerda
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const spline = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.012, 0.012), darkCollarMat);
      spline.position.set(-0.43, 0.24 + Math.sin(a) * 0.062, Math.cos(a) * 0.062);
      spline.rotation.x = -a;
      group.add(spline);
    }

    return group;
  }

  function createGearMesh(THREE) {
    const group = new THREE.Group();
    const steelMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.30, metalness: 0.82 });
    const rimMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.22, metalness: 0.88 });
    const hubMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.72 });
    const boltMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.2, metalness: 0.9 });

    // Perfil 2D de engrenagem evolvente de alta precisão (24 dentes + 6 furos de alívio + rasgo de chaveta)
    const teeth = 24;
    const innerR = 0.31;
    const outerR = 0.385;
    const shape = new THREE.Shape();

    for (let i = 0; i < teeth; i++) {
      const baseAngle = (i / teeth) * Math.PI * 2;
      const step = (Math.PI * 2) / teeth;
      const a0 = baseAngle;
      const a1 = baseAngle + step * 0.16;
      const a2 = baseAngle + step * 0.30;
      const a3 = baseAngle + step * 0.56;
      const a4 = baseAngle + step * 0.70;

      if (i === 0) shape.moveTo(Math.cos(a0) * innerR, Math.sin(a0) * innerR);
      else shape.lineTo(Math.cos(a0) * innerR, Math.sin(a0) * innerR);
      shape.lineTo(Math.cos(a1) * innerR, Math.sin(a1) * innerR);
      shape.lineTo(Math.cos(a2) * outerR, Math.sin(a2) * outerR);
      shape.lineTo(Math.cos(a3) * outerR, Math.sin(a3) * outerR);
      shape.lineTo(Math.cos(a4) * innerR, Math.sin(a4) * innerR);
    }
    shape.closePath();

    // Furo central
    const centerHole = new THREE.Path();
    centerHole.absarc(0, 0, 0.08, 0, Math.PI * 2, true);
    shape.holes.push(centerHole);

    // 6 furos de alívio
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const hole = new THREE.Path();
      hole.absarc(Math.cos(a) * 0.20, Math.sin(a) * 0.20, 0.048, 0, Math.PI * 2, true);
      shape.holes.push(hole);
    }

    const extrudeGeo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.10,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.012,
      bevelSegments: 4,
      curveSegments: 24
    });
    extrudeGeo.center();

    const gearMesh = new THREE.Mesh(extrudeGeo, steelMat);
    gearMesh.position.y = 0.40;
    group.add(gearMesh);

    // Anel usinado brilhante em ambas as faces
    [-0.06, 0.06].forEach(z => {
      const faceRing = new THREE.Mesh(new THREE.TorusGeometry(0.285, 0.014, 14, 48), rimMat);
      faceRing.position.set(0, 0.40, z);
      group.add(faceRing);
    });

    // Cubo central escalonado com parafusos
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.125, 0.19, 48), hubMat);
    hub.rotation.x = Math.PI / 2;
    hub.position.y = 0.40;
    group.add(hub);

    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
      const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.15, 6), boltMat);
      bolt.rotation.x = Math.PI / 2;
      bolt.position.set(Math.cos(a) * 0.10, 0.40 + Math.sin(a) * 0.10, 0);
      group.add(bolt);
    }

    return group;
  }

  function createHeavyModuleMesh(THREE) {
    const group = new THREE.Group();
    const skidMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.52, metalness: 0.62 });
    const armorMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.42, metalness: 0.68 });
    const frameMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.48, metalness: 0.72 });
    const boltMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.25, metalness: 0.88 });
    const chevronMat = new THREE.MeshStandardMaterial({
      map: createChevronTexture(THREE),
      roughness: 0.45,
      metalness: 0.2
    });

    // Base traseira e travessas
    const backSkid = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.075, 0.44), skidMat);
    backSkid.position.set(0, 0.0375, -0.08);
    group.add(backSkid);

    // Longarina frontal do skid (peça identificável para falha)
    const frontRail = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.08, 0.12), skidMat.clone());
    frontRail.position.set(0, 0.04, 0.26);
    group.add(tagPart(frontRail, 'base_skid_rail'));

    // Corpo principal blindado com nervuras laterais
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.44, 0.52), armorMat);
    body.position.y = 0.30;
    group.add(body);

    [-0.24, 0, 0.24].forEach(x => {
      const rib = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.40, 0.55), frameMat);
      rib.position.set(x, 0.30, 0);
      group.add(rib);
    });

    // Faixa zebrada de segurança industrial
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.065, 0.54), chevronMat);
    stripe.position.y = 0.44;
    group.add(stripe);

    // 4 olhais de içamento nos cantos superiores
    [-0.31, 0.31].forEach(x => {
      [-0.20, 0.20].forEach(z => {
        const lug = new THREE.Mesh(new THREE.TorusGeometry(0.032, 0.01, 12, 24), boltMat);
        lug.position.set(x, 0.55, z);
        group.add(lug);
      });
    });

    return group;
  }

  function createProductMesh(THREE, modelType) {
    switch (modelType) {
      case 'motor_w22':
        return createMotorMesh(THREE, 0x0e74bc, 0x0a4a7a, 0.95, 'W22 • 30 KG');
      case 'motor_hgf':
        return createMotorMesh(THREE, 0x0b5aa6, 0x093b70, 1.08, 'HGF • 50 KG');
      case 'shaft':
        return createShaftMesh(THREE);
      case 'gear':
        return createGearMesh(THREE);
      case 'heavy_module':
        return createHeavyModuleMesh(THREE);
      default:
        return createMotorMesh(THREE, 0x0e74bc, 0x0a4a7a, 1.0, 'W22 • 30 KG');
    }
  }

  global.KLIVIM_PRODUCTS = {
    catalog: PRODUCT_CATALOG,
    getByCode: getProductByCode,
    getByMarker: getProductByMarker,
    createMesh: createProductMesh
  };
})(window);
