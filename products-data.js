/**
 * KLIVIM — Catálogo Estático de Produtos Industriais e Modelos 3D (Three.js)
 * Todos os 5 modelos possuem peças individuais selecionáveis, descrição técnica,
 * escala proporcional real (1:1) e destaque/isolamento de falhas.
 */
(function (global) {
  'use strict';

  const PRODUCT_CATALOG = [
    {
      markerValue: 0,
      code: 'KL-101',
      id: 'PRD-0101',
      name: 'Motor Elétrico WEG 3D (CAD)',
      type: 'Motor Trifásico',
      weightKg: 30,
      dimensions: '43 × 24 × 31 cm',
      realScale: 2.6,
      status: 'OK',
      fault: null,
      modelType: 'motor_w22',
      glbUrl: 'models/motor_weg_3d.glb',
      parts: [
        { id: 'carcaca_aletas', name: 'Carcaça, Aletas e Pés', explode: [0, 0, 0], description: 'Corpo monobloco em ferro fundido com aletas radiais e base estrutural de fixação.' },
        { id: 'escudo_traseiro', name: 'Escudo / Mancal Traseiro', explode: [-0.30, 0, 0], description: 'Anel estrutural traseiro que sustenta o rolamento posterior e o ventilador.' },
        { id: 'flange_dianteiro', name: 'Flange Dianteiro + Parafusos', explode: [0.36, 0, 0], description: 'Tampa dianteira com parafusos inox que aloja o rolamento principal e garante alinhamento axial.' },
        { id: 'tampa_traseira', name: 'Tampa Defletora + Fixadores', explode: [-0.64, 0, 0], description: 'Defletora metálica com parafusos de fixação e sistema de ventilação forçada.' },
        { id: 'caixa_ligacao', name: 'Caixa de Ligação', explode: [0, 0.36, 0], description: 'Compartimento superior vedado (IP55) com bornes de alimentação trifásica.' },
        { id: 'eixo_transmissao', name: 'Eixo de Saída', explode: [0.74, 0, 0], description: 'Eixo em aço carbono retificado responsável por transmitir torque à carga.' }
      ]
    },
    {
      markerValue: 1,
      code: 'KL-102',
      id: 'PRD-0102',
      name: 'Motor Industrial 256T (CAD)',
      type: 'Motor Trifásico 256T',
      weightKg: 50,
      dimensions: '53 × 29 × 40 cm',
      realScale: 3.1,
      status: 'FALHA',
      fault: {
        title: 'Superaquecimento no Mancal Traseiro',
        description: 'Temperatura acima de 95°C detectada na tampa defletora e mancal traseiro. Recomenda-se parada para inspeção do rolamento e ventilação.',
        partName: 'tampa_traseira',
        position: [-0.46, 0.30, 0.0]
      },
      modelType: 'motor_hgf',
      glbUrl: 'models/motor_256t.glb',
      parts: [
        { id: 'carcaca_aletas', name: 'Carcaça e Aletas', explode: [0, 0, 0], description: 'Corpo em ferro fundido NEMA 256T com aletas longitudinais de arrefecimento.' },
        { id: 'flange_dianteiro', name: 'Flange Dianteiro', explode: [0.36, 0, 0], description: 'Tampa dianteira que sustenta o esforço radial do acoplamento.' },
        { id: 'tampa_traseira', name: 'Tampa e Mancal Traseiro', explode: [-0.45, 0, 0], description: 'Sistema de ventilação traseira com grade (ponto de superaquecimento).' },
        { id: 'caixa_ligacao', name: 'Caixa de Ligação', explode: [0, 0.36, 0], description: 'Caixa superior vedada com bornes de potência e prensa-cabo.' },
        { id: 'eixo_transmissao', name: 'Eixo de Saída', explode: [0.74, 0, 0], description: 'Ponta de eixo usinada para transmissão de alto torque na esteira.' },
        { id: 'pes_fixacao', name: 'Pés de Fixação', explode: [0, -0.32, 0], description: 'Base reforçada NEMA 256T para chumbamento estrutural.' }
      ]
    },
    {
      markerValue: 2,
      code: 'KL-103',
      id: 'PRD-0103',
      name: 'Eixo de Transmissão Usinado',
      type: 'Eixo Mecânico',
      weightKg: 18,
      dimensions: '54 × 17 × 17 cm',
      realScale: 2.9,
      status: 'FALHA',
      fault: {
        title: 'Trinca por Fadiga no Rasgo de Chaveta',
        description: 'Microfissura por fadiga torcional no alojamento da chaveta e colar de acoplamento. Substituição preventiva recomendada.',
        partName: 'keyway_section',
        position: [0.18, 0.28, 0.0]
      },
      modelType: 'shaft',
      glbUrl: null,
      parts: [
        { id: 'shaft_body', name: 'Corpo Torneado CNC', explode: [0, 0, 0], description: 'Eixo escalonado em aço SAE 4340 com chanfros de alívio de tensão.' },
        { id: 'center_flange', name: 'Flange de Acoplamento', explode: [0, 0.28, 0], description: 'Flange central com 8 parafusos de alta resistência para transmissão de torque.' },
        { id: 'keyway_section', name: 'Colar e Rasgo de Chaveta', explode: [0.24, 0.26, 0], description: 'Região de trava mecânica sob esforço torcional (local da trinca por fadiga).' },
        { id: 'retainer_ring', name: 'Anel Retentor de Bronze', explode: [-0.22, 0.24, 0], description: 'Anel de retenção axial montado no canal usinado para posicionamento do mancal.' },
        { id: 'spline_end', name: 'Ponta Estriada', explode: [-0.36, 0, 0], description: 'Extremidade com 12 estrias retificadas para engate rápido em redutores.' }
      ]
    },
    {
      markerValue: 3,
      code: 'KL-104',
      id: 'PRD-0104',
      name: 'Engrenagem Cilíndrica de Aço',
      type: 'Engrenagem',
      weightKg: 12,
      dimensions: '38 × 38 × 10 cm',
      realScale: 2.2,
      status: 'OK',
      fault: null,
      modelType: 'gear',
      glbUrl: null,
      parts: [
        { id: 'gear_teeth_body', name: 'Coroa Dentada (24 Dentes)', explode: [0, 0, 0], description: 'Corpo em aço temperado com 24 dentes chanfrados e 6 furos de alívio de peso.' },
        { id: 'face_rings', name: 'Anéis de Face Usinados', explode: [0, 0, 0.30], description: 'Pistas laterais retificadas que reduzem atrito axial na caixa de redução.' },
        { id: 'central_hub', name: 'Cubo Central', explode: [0, 0, -0.32], description: 'Cubo reforçado de encaixe por interferência no eixo de transmissão.' },
        { id: 'hub_bolts', name: 'Parafusos de Travamento', explode: [0, 0.22, 0.44], description: 'Conjunto de 6 parafusos sextavados que fixam o cubo ao disco principal.' }
      ]
    },
    {
      markerValue: 4,
      code: 'KL-105',
      id: 'PRD-0105',
      name: 'Módulo Metálico Reforçado',
      type: 'Carga Industrial',
      weightKg: 120,
      dimensions: '86 × 55 × 58 cm',
      realScale: 4.0,
      status: 'FALHA',
      fault: {
        title: 'Deformação na Longarina da Base',
        description: 'Empenamento estrutural na longarina frontal do skid metálico, causando risco de desalinhamento na esteira transportadora.',
        partName: 'base_skid_rail',
        position: [0.0, 0.06, 0.28]
      },
      modelType: 'heavy_module',
      glbUrl: null,
      parts: [
        { id: 'base_skid_rail', name: 'Longarina Frontal do Skid', explode: [0, -0.26, 0.34], description: 'Viga frontal de apoio em aço carbono (apresenta deformação por impacto).' },
        { id: 'rear_skid', name: 'Base Traseira do Skid', explode: [0, -0.26, -0.24], description: 'Plataforma inferior estrutural compatível com garfos de empilhadeira.' },
        { id: 'armored_body', name: 'Gabinete Blindado', explode: [0, 0, 0], description: 'Carcaça metálica com nervuras verticais de reforço contra compressão.' },
        { id: 'safety_stripe', name: 'Faixa de Sinalização', explode: [0, 0.28, 0], description: 'Fita zebrada de alta visibilidade conforme norma NR-26 de segurança.' },
        { id: 'lifting_lugs', name: 'Olhais de Içamento', explode: [0, 0.48, 0], description: '4 pontos superiores de ancoragem para movimentação por ponte rolante.' }
      ]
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

    // 1. Carcaça e Aletas
    const housingGroup = new THREE.Group();
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.23, 0.23, 0.58, 48), bodyMat);
    body.rotation.z = Math.PI / 2;
    body.position.y = 0.30;
    housingGroup.add(body);

    const finCount = 24;
    for (let i = 0; i < finCount; i++) {
      const angle = (i / finCount) * Math.PI * 2;
      if (Math.sin(angle) < -0.78) continue;
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.012, 0.052), bodyMat);
      fin.position.set(0, 0.30 + Math.sin(angle) * 0.245, Math.cos(angle) * 0.245);
      fin.rotation.x = -angle;
      housingGroup.add(fin);
    }

    [-0.27, 0.27].forEach(x => {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.235, 0.018, 16, 48), accentMat);
      ring.rotation.y = Math.PI / 2;
      ring.position.set(x, 0.30, 0);
      housingGroup.add(ring);
    });

    const nameplate = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.11), plateMat);
    nameplate.position.set(0.02, 0.31, 0.275);
    housingGroup.add(nameplate);
    group.add(tagPart(housingGroup, 'stator_housing'));

    // 2. Flange e Mancal Dianteiro
    const frontGroup = new THREE.Group();
    const frontBell = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.175, 0.13, 48), bodyMat.clone());
    frontBell.rotation.z = -Math.PI / 2;
    frontBell.position.set(0.35, 0.30, 0);
    frontGroup.add(frontBell);

    const bearingHousing = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.125, 0.06, 36), castIronMat.clone());
    bearingHousing.rotation.z = -Math.PI / 2;
    bearingHousing.position.set(0.43, 0.30, 0);
    frontGroup.add(bearingHousing);

    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.025, 6), shaftMat.clone());
      bolt.rotation.z = Math.PI / 2;
      bolt.position.set(0.42, 0.30 + Math.sin(a) * 0.15, Math.cos(a) * 0.15);
      frontGroup.add(bolt);
    }
    group.add(tagPart(frontGroup, 'front_flange'));

    // 3. Tampa e Mancal Traseiro (peça com falha em KL-102)
    const rearGroup = new THREE.Group();
    const fanCover = new THREE.Mesh(new THREE.CylinderGeometry(0.245, 0.22, 0.18, 48), castIronMat.clone());
    fanCover.rotation.z = Math.PI / 2;
    fanCover.position.set(-0.37, 0.30, 0);
    rearGroup.add(fanCover);

    const rearCap = new THREE.Mesh(new THREE.SphereGeometry(0.22, 36, 24, 0, Math.PI * 2, 0, Math.PI / 2), castIronMat.clone());
    rearCap.rotation.z = Math.PI / 2;
    rearCap.position.set(-0.46, 0.30, 0);
    rearGroup.add(rearCap);

    [0.07, 0.12, 0.17].forEach(r => {
      const grillRing = new THREE.Mesh(new THREE.TorusGeometry(r, 0.008, 12, 36), darkSteelMat.clone());
      grillRing.rotation.y = Math.PI / 2;
      grillRing.position.set(-0.55 + r * 0.18, 0.30, 0);
      rearGroup.add(grillRing);
    });
    group.add(tagPart(rearGroup, 'rear_bearing_cover'));

    // 4. Caixa de Ligação
    const boxGroup = new THREE.Group();
    const terminalBox = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.13, 0.20), accentMat.clone());
    terminalBox.position.set(0.04, 0.56, 0);
    boxGroup.add(terminalBox);

    const terminalLid = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.024, 0.22), castIronMat.clone());
    terminalLid.position.set(0.04, 0.635, 0);
    boxGroup.add(terminalLid);

    [-0.08, 0.08].forEach(dx => {
      [-0.08, 0.08].forEach(dz => {
        const lidBolt = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.015, 6), shaftMat.clone());
        lidBolt.position.set(0.04 + dx, 0.652, dz);
        boxGroup.add(lidBolt);
      });
    });

    const gland = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.08, 18), brassMat.clone());
    gland.rotation.x = Math.PI / 2;
    gland.position.set(0.04, 0.56, 0.13);
    boxGroup.add(gland);
    group.add(tagPart(boxGroup, 'terminal_box'));

    // 5. Eixo e Chaveta
    const shaftGroup = new THREE.Group();
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.24, 36), shaftMat.clone());
    shaft.rotation.z = Math.PI / 2;
    shaft.position.set(0.56, 0.30, 0);
    shaftGroup.add(shaft);

    const shaftTip = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.052, 0.02, 36), shaftMat.clone());
    shaftTip.rotation.z = -Math.PI / 2;
    shaftTip.position.set(0.69, 0.30, 0);
    shaftGroup.add(shaftTip);

    const key = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.022, 0.022), darkSteelMat.clone());
    key.position.set(0.57, 0.352, 0);
    shaftGroup.add(key);
    group.add(tagPart(shaftGroup, 'output_shaft'));

    // 6. Pés e Olhal de Içamento
    const feetGroup = new THREE.Group();
    const eyeboltBase = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.032, 0.03, 18), shaftMat.clone());
    eyeboltBase.position.set(-0.16, 0.54, 0);
    feetGroup.add(eyeboltBase);
    const eyebolt = new THREE.Mesh(new THREE.TorusGeometry(0.04, 0.012, 14, 28), shaftMat.clone());
    eyebolt.position.set(-0.16, 0.59, 0);
    feetGroup.add(eyebolt);

    [-0.19, 0.19].forEach(z => {
      const foot = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.055, 0.11), castIronMat.clone());
      foot.position.set(0, 0.0275, z);
      feetGroup.add(foot);
      const rib = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.11, 0.045), bodyMat.clone());
      rib.position.set(0, 0.09, z * 0.85);
      feetGroup.add(rib);
      [-0.20, 0.20].forEach(x => {
        const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.028, 6), shaftMat.clone());
        bolt.position.set(x, 0.066, z);
        feetGroup.add(bolt);
      });
    });
    group.add(tagPart(feetGroup, 'mounting_feet'));

    group.scale.setScalar(scale || 1);
    return group;
  }

  function createShaftMesh(THREE) {
    const group = new THREE.Group();
    const machinedSteel = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.26, metalness: 0.84 });
    const chromeSteel = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.18, metalness: 0.90 });
    const darkCollarMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.72 });
    const copperRingMat = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.32, metalness: 0.8 });

    // 1. Corpo Torneado CNC
    const profile = [
      new THREE.Vector2(0.000, -0.54),
      new THREE.Vector2(0.048, -0.54),
      new THREE.Vector2(0.062, -0.515),
      new THREE.Vector2(0.062, -0.35),
      new THREE.Vector2(0.092, -0.33),
      new THREE.Vector2(0.092, -0.22),
      new THREE.Vector2(0.084, -0.215),
      new THREE.Vector2(0.084, -0.195),
      new THREE.Vector2(0.092, -0.19),
      new THREE.Vector2(0.092, 0.33),
      new THREE.Vector2(0.062, 0.35),
      new THREE.Vector2(0.062, 0.515),
      new THREE.Vector2(0.048, 0.54),
      new THREE.Vector2(0.000, 0.54)
    ];
    const shaftBody = new THREE.Mesh(new THREE.LatheGeometry(profile, 64), machinedSteel);
    shaftBody.rotation.z = -Math.PI / 2;
    shaftBody.position.y = 0.24;
    group.add(tagPart(shaftBody, 'shaft_body'));

    // 2. Flange Central + 8 Parafusos
    const flangeGroup = new THREE.Group();
    const flangeDisk = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.165, 0.09, 48), chromeSteel.clone());
    flangeDisk.rotation.z = Math.PI / 2;
    flangeDisk.position.set(0, 0.24, 0);
    flangeGroup.add(flangeDisk);

    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.115, 6), darkCollarMat.clone());
      bolt.rotation.z = Math.PI / 2;
      bolt.position.set(0, 0.24 + Math.sin(a) * 0.132, Math.cos(a) * 0.132);
      flangeGroup.add(bolt);
    }
    group.add(tagPart(flangeGroup, 'center_flange'));

    // 3. Anel Retentor de Bronze
    const bronzeRing = new THREE.Mesh(new THREE.TorusGeometry(0.091, 0.012, 16, 48), copperRingMat);
    bronzeRing.rotation.y = Math.PI / 2;
    bronzeRing.position.set(-0.205, 0.24, 0);
    group.add(tagPart(bronzeRing, 'retainer_ring'));

    // 4. Colar e Rasgo de Chaveta (peça com falha em KL-103)
    const keywayGroup = new THREE.Group();
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.115, 0.16, 48), darkCollarMat.clone());
    collar.rotation.z = Math.PI / 2;
    collar.position.set(0.18, 0.24, 0);
    keywayGroup.add(collar);

    const keyBar = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.032, 0.036), chromeSteel.clone());
    keyBar.position.set(0.18, 0.355, 0);
    keywayGroup.add(keyBar);
    group.add(tagPart(keywayGroup, 'keyway_section'));

    // 5. Ponta Estriada
    const splineGroup = new THREE.Group();
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const spline = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.012, 0.012), darkCollarMat.clone());
      spline.position.set(-0.43, 0.24 + Math.sin(a) * 0.062, Math.cos(a) * 0.062);
      spline.rotation.x = -a;
      splineGroup.add(spline);
    }
    group.add(tagPart(splineGroup, 'spline_end'));

    return group;
  }

  function createGearMesh(THREE) {
    const group = new THREE.Group();
    const steelMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.30, metalness: 0.82 });
    const rimMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.22, metalness: 0.88 });
    const hubMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.72 });
    const boltMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.2, metalness: 0.9 });

    // 1. Coroa Dentada (24 dentes)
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

    const centerHole = new THREE.Path();
    centerHole.absarc(0, 0, 0.08, 0, Math.PI * 2, true);
    shape.holes.push(centerHole);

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
    group.add(tagPart(gearMesh, 'gear_teeth_body'));

    // 2. Anéis de Face Usinados
    const ringsGroup = new THREE.Group();
    [-0.06, 0.06].forEach(z => {
      const faceRing = new THREE.Mesh(new THREE.TorusGeometry(0.285, 0.014, 14, 48), rimMat.clone());
      faceRing.position.set(0, 0.40, z);
      ringsGroup.add(faceRing);
    });
    group.add(tagPart(ringsGroup, 'face_rings'));

    // 3. Cubo Central
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.125, 0.19, 48), hubMat);
    hub.rotation.x = Math.PI / 2;
    hub.position.y = 0.40;
    group.add(tagPart(hub, 'central_hub'));

    // 4. Parafusos de Travamento
    const boltsGroup = new THREE.Group();
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
      const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.15, 6), boltMat.clone());
      bolt.rotation.x = Math.PI / 2;
      bolt.position.set(Math.cos(a) * 0.10, 0.40 + Math.sin(a) * 0.10, 0);
      boltsGroup.add(bolt);
    }
    group.add(tagPart(boltsGroup, 'hub_bolts'));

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

    // 1. Base Traseira do Skid
    const backSkid = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.075, 0.44), skidMat);
    backSkid.position.set(0, 0.0375, -0.08);
    group.add(tagPart(backSkid, 'rear_skid'));

    // 2. Longarina Frontal do Skid (peça com falha em KL-105)
    const frontRail = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.08, 0.12), skidMat.clone());
    frontRail.position.set(0, 0.04, 0.26);
    group.add(tagPart(frontRail, 'base_skid_rail'));

    // 3. Gabinete Blindado + Nervuras
    const bodyGroup = new THREE.Group();
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.44, 0.52), armorMat);
    body.position.y = 0.30;
    bodyGroup.add(body);

    [-0.24, 0, 0.24].forEach(x => {
      const rib = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.40, 0.55), frameMat.clone());
      rib.position.set(x, 0.30, 0);
      bodyGroup.add(rib);
    });
    group.add(tagPart(bodyGroup, 'armored_body'));

    // 4. Faixa de Sinalização
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.065, 0.54), chevronMat);
    stripe.position.y = 0.44;
    group.add(tagPart(stripe, 'safety_stripe'));

    // 5. Olhais de Içamento
    const lugsGroup = new THREE.Group();
    [-0.31, 0.31].forEach(x => {
      [-0.20, 0.20].forEach(z => {
        const lug = new THREE.Mesh(new THREE.TorusGeometry(0.032, 0.01, 12, 24), boltMat.clone());
        lug.position.set(x, 0.55, z);
        lugsGroup.add(lug);
      });
    });
    group.add(tagPart(lugsGroup, 'lifting_lugs'));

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
