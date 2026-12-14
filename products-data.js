/**
 * KLIVIM — Catálogo Estático de Produtos Industriais e Modelos 3D (Three.js)
 * Suporta modelos procedurais detalhados, arquivos .glb/.gltf (Blender/Tinkercad/Spline)
 * e destaque de falha diretamente na peça defeituosa do modelo.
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
        description: 'Temperatura acima de 95°C detectada na tampa traseira e mancal do motor.',
        partName: 'rear_bearing_cover',
        position: [-0.42, 0.28, 0.0]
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
        position: [0.16, 0.24, 0.0]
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
      if (child.isMesh) {
        child.userData.partName = partName;
      }
    });
    return meshOrGroup;
  }

  function createWegPlateTexture(THREE, plateLabel) {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#0b192c';
    ctx.fillRect(0, 0, 256, 128);
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 6;
    ctx.strokeRect(4, 4, 248, 120);
    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 42px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('WEG', 128, 56);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 22px monospace';
    ctx.fillText(plateLabel, 128, 96);
    const tex = new THREE.CanvasTexture(canvas);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function createMotorMesh(THREE, bodyColor, accentColor, scale, plateLabel) {
    const group = new THREE.Group();

    const bodyMat = new THREE.MeshStandardMaterial({ color: bodyColor, roughness: 0.32, metalness: 0.58 });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.45, metalness: 0.72 });
    const shaftMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.16, metalness: 0.95 });
    const accentMat = new THREE.MeshStandardMaterial({ color: accentColor, roughness: 0.36, metalness: 0.55 });
    const plateMat = new THREE.MeshStandardMaterial({
      map: createWegPlateTexture(THREE, plateLabel || 'W22 • 30 KG'),
      roughness: 0.35,
      metalness: 0.65
    });

    // Carcaça cilíndrica principal
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.23, 0.23, 0.56, 32), bodyMat);
    body.rotation.z = Math.PI / 2;
    body.position.y = 0.28;
    group.add(body);

    // Aletas radiais de refrigeração ao redor da carcaça
    const finCount = 16;
    for (let i = 0; i < finCount; i++) {
      const angle = (i / finCount) * Math.PI * 2;
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.50, 0.016, 0.045), bodyMat);
      fin.position.set(
        0,
        0.28 + Math.sin(angle) * 0.245,
        Math.cos(angle) * 0.245
      );
      fin.rotation.x = -angle;
      group.add(fin);
    }

    // Flange dianteiro (lado do eixo)
    const frontBell = new THREE.Mesh(new THREE.CylinderGeometry(0.235, 0.18, 0.11, 32), bodyMat);
    frontBell.rotation.z = -Math.PI / 2;
    frontBell.position.set(0.33, 0.28, 0);
    group.add(frontBell);

    // Tampa traseira (defletora de ventilação) — peça identificável para falha
    const rearGroup = new THREE.Group();
    const fanCover = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.21, 0.16, 32), darkMat.clone());
    fanCover.rotation.z = Math.PI / 2;
    fanCover.position.set(-0.36, 0.28, 0);
    rearGroup.add(fanCover);

    const rearCap = new THREE.Mesh(new THREE.SphereGeometry(0.21, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2), darkMat.clone());
    rearCap.rotation.z = Math.PI / 2;
    rearCap.position.set(-0.44, 0.28, 0);
    rearGroup.add(rearCap);

    // Grade traseira
    const grillRing = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.012, 10, 24), shaftMat);
    grillRing.rotation.y = Math.PI / 2;
    grillRing.position.set(-0.50, 0.28, 0);
    rearGroup.add(grillRing);

    group.add(tagPart(rearGroup, 'rear_bearing_cover'));

    // Caixa de ligação superior + tampa + prensa-cabo
    const terminalBox = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.12, 0.18), accentMat);
    terminalBox.position.set(0.03, 0.54, 0);
    group.add(terminalBox);

    const terminalLid = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.025, 0.20), darkMat);
    terminalLid.position.set(0.03, 0.61, 0);
    group.add(terminalLid);

    const gland = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.07, 14), darkMat);
    gland.rotation.x = Math.PI / 2;
    gland.position.set(0.03, 0.54, 0.11);
    group.add(gland);

    // Olhal de içamento
    const eyebolt = new THREE.Mesh(new THREE.TorusGeometry(0.038, 0.01, 10, 20), shaftMat);
    eyebolt.position.set(-0.14, 0.55, 0);
    group.add(eyebolt);

    // Plaqueta oficial de identificação lateral (WEG)
    const nameplate = new THREE.Mesh(new THREE.PlaneGeometry(0.20, 0.10), plateMat);
    nameplate.position.set(0.02, 0.30, 0.268);
    group.add(nameplate);

    // Eixo torneado + chaveta
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.24, 24), shaftMat);
    shaft.rotation.z = Math.PI / 2;
    shaft.position.set(0.49, 0.28, 0);
    group.add(shaft);

    const key = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.02, 0.02), darkMat);
    key.position.set(0.51, 0.332, 0);
    group.add(key);

    // Pés de fixação com parafusos
    [-0.18, 0.18].forEach(z => {
      const foot = new THREE.Mesh(new THREE.BoxGeometry(0.50, 0.05, 0.10), darkMat);
      foot.position.set(0, 0.025, z);
      group.add(foot);
      [-0.18, 0.18].forEach(x => {
        const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.025, 6), shaftMat);
        bolt.position.set(x, 0.06, z);
        group.add(bolt);
      });
    });

    group.scale.setScalar(scale || 1);
    return group;
  }

  function createShaftMesh(THREE) {
    const group = new THREE.Group();
    const steelMat = new THREE.MeshStandardMaterial({ color: 0xdbeafe, roughness: 0.15, metalness: 0.94 });
    const darkSteelMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.35, metalness: 0.85 });

    // Perfil torneado com LatheGeometry (degraus e chanfros reais)
    const profile = [
      new THREE.Vector2(0.00, -0.50),
      new THREE.Vector2(0.055, -0.50),
      new THREE.Vector2(0.065, -0.48),
      new THREE.Vector2(0.065, -0.32),
      new THREE.Vector2(0.095, -0.30),
      new THREE.Vector2(0.095, -0.05),
      new THREE.Vector2(0.145, -0.04),
      new THREE.Vector2(0.145, 0.04),
      new THREE.Vector2(0.095, 0.05),
      new THREE.Vector2(0.095, 0.30),
      new THREE.Vector2(0.065, 0.32),
      new THREE.Vector2(0.065, 0.48),
      new THREE.Vector2(0.055, 0.50),
      new THREE.Vector2(0.00, 0.50)
    ];

    const latheGeo = new THREE.LatheGeometry(profile, 36);
    const shaftBody = new THREE.Mesh(latheGeo, steelMat);
    shaftBody.rotation.z = -Math.PI / 2;
    shaftBody.position.y = 0.22;
    group.add(shaftBody);

    // Região da chaveta e colar (peça destacável em caso de falha)
    const keywayGroup = new THREE.Group();
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.14, 32), darkSteelMat.clone());
    collar.rotation.z = Math.PI / 2;
    collar.position.set(0.16, 0.22, 0);
    keywayGroup.add(collar);

    const keySlot = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.03, 0.035), new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5, metalness: 0.8 }));
    keySlot.position.set(0.16, 0.325, 0);
    keywayGroup.add(keySlot);

    group.add(tagPart(keywayGroup, 'keyway_section'));

    // Furos no flange central
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.09, 12), darkSteelMat);
      pin.rotation.z = Math.PI / 2;
      pin.position.set(0, 0.22 + Math.sin(a) * 0.118, Math.cos(a) * 0.118);
      group.add(pin);
    }

    return group;
  }

  function createGearMesh(THREE) {
    const group = new THREE.Group();
    const steelMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.22, metalness: 0.90 });
    const hubMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.38, metalness: 0.82 });

    // Perfil 2D da engrenagem com dentes trapezoidais reais + furo central + furos de alívio
    const teeth = 18;
    const innerR = 0.30;
    const outerR = 0.37;
    const shape = new THREE.Shape();

    for (let i = 0; i < teeth; i++) {
      const baseAngle = (i / teeth) * Math.PI * 2;
      const step = (Math.PI * 2) / teeth;

      const a0 = baseAngle;
      const a1 = baseAngle + step * 0.18;
      const a2 = baseAngle + step * 0.32;
      const a3 = baseAngle + step * 0.55;
      const a4 = baseAngle + step * 0.70;

      if (i === 0) {
        shape.moveTo(Math.cos(a0) * innerR, Math.sin(a0) * innerR);
      } else {
        shape.lineTo(Math.cos(a0) * innerR, Math.sin(a0) * innerR);
      }
      shape.lineTo(Math.cos(a1) * innerR, Math.sin(a1) * innerR);
      shape.lineTo(Math.cos(a2) * outerR, Math.sin(a2) * outerR);
      shape.lineTo(Math.cos(a3) * outerR, Math.sin(a3) * outerR);
      shape.lineTo(Math.cos(a4) * innerR, Math.sin(a4) * innerR);
    }
    shape.closePath();

    // Furo central do eixo
    const centerHole = new THREE.Path();
    centerHole.absarc(0, 0, 0.075, 0, Math.PI * 2, true);
    shape.holes.push(centerHole);

    // 5 furos de alívio de peso
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      const hole = new THREE.Path();
      hole.absarc(Math.cos(a) * 0.19, Math.sin(a) * 0.19, 0.045, 0, Math.PI * 2, true);
      shape.holes.push(hole);
    }

    const extrudeGeo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.09,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.01,
      bevelSegments: 2
    });
    extrudeGeo.center();

    const gearMesh = new THREE.Mesh(extrudeGeo, steelMat);
    gearMesh.position.y = 0.38;
    group.add(gearMesh);

    // Cubo central reforçado
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.115, 0.15, 28), hubMat);
    hub.rotation.x = Math.PI / 2;
    hub.position.y = 0.38;
    group.add(hub);

    return group;
  }

  function createHeavyModuleMesh(THREE) {
    const group = new THREE.Group();
    const skidMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5, metalness: 0.65 });
    const boxMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.38, metalness: 0.72 });
    const accentMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.42, metalness: 0.25 });
    const boltMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.2, metalness: 0.9 });

    // Base traseira e travessas
    const backSkid = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.07, 0.46), skidMat);
    backSkid.position.set(0, 0.035, -0.07);
    group.add(backSkid);

    // Longarina frontal do skid (peça identificável para falha)
    const frontRail = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.075, 0.11), skidMat.clone());
    frontRail.position.set(0, 0.0375, 0.26);
    group.add(tagPart(frontRail, 'base_skid_rail'));

    // Corpo principal blindado
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.44, 0.52), boxMat);
    body.position.y = 0.29;
    group.add(body);

    // Cantoneiras superiores e faixa de segurança
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.055, 0.54), accentMat);
    stripe.position.y = 0.44;
    group.add(stripe);

    [-0.31, 0.31].forEach(x => {
      [-0.21, 0.21].forEach(z => {
        const lug = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.04, 16), boltMat);
        lug.position.set(x, 0.53, z);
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
