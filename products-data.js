/**
 * KLIVIM — Catálogo Estático de Produtos Industriais e Modelos 3D (Three.js)
 * Compartilhado entre a simulação (index.html) e o módulo WebAR (ar.html).
 */
(function (global) {
  'use strict';

  const PRODUCT_CATALOG = [
    {
      code: 'KL-101',
      id: 'PRD-0101',
      name: 'Motor Elétrico WEG W22',
      type: 'Motor Trifásico',
      weightKg: 30,
      status: 'OK',
      fault: null,
      modelType: 'motor_w22',
      sketchfabId: 'ccf1040d1e1a4d77a4088ce0d76ff8e0',
      glbUrl: null
    },
    {
      code: 'KL-102',
      id: 'PRD-0102',
      name: 'Motoredutor Industrial HGF',
      type: 'Motor + Redutor',
      weightKg: 50,
      status: 'FALHA',
      fault: {
        title: 'Superaquecimento no Mancal Traseiro',
        description: 'Temperatura acima de 95°C detectada na tampa traseira do motor.',
        position: [-0.36, 0.24, 0.0]
      },
      modelType: 'motor_hgf'
    },
    {
      code: 'KL-103',
      id: 'PRD-0103',
      name: 'Eixo de Transmissão Usinado',
      type: 'Eixo Mecânico',
      weightKg: 18,
      status: 'FALHA',
      fault: {
        title: 'Trinca por Fadiga no Rasgo',
        description: 'Microfissura identificada na região central do eixo de acoplamento.',
        position: [0.12, 0.16, 0.08]
      },
      modelType: 'shaft'
    },
    {
      code: 'KL-104',
      id: 'PRD-0104',
      name: 'Engrenagem Cilíndrica de Aço',
      type: 'Engrenagem',
      weightKg: 12,
      status: 'OK',
      fault: null,
      modelType: 'gear'
    },
    {
      code: 'KL-105',
      id: 'PRD-0105',
      name: 'Módulo Metálico Reforçado',
      type: 'Carga Industrial',
      weightKg: 120,
      status: 'FALHA',
      fault: {
        title: 'Deformação na Base de Apoio',
        description: 'Empenamento lateral no skid metálico de sustentação.',
        position: [0.32, 0.08, 0.24]
      },
      modelType: 'heavy_module'
    }
  ];

  function getProductByCode(code) {
    if (!code) return null;
    const normalized = String(code).trim().toUpperCase();
    return PRODUCT_CATALOG.find(item => item.code.toUpperCase() === normalized || item.id.toUpperCase() === normalized) || null;
  }

  function createMotorMesh(THREE, bodyColor, accentColor, scale) {
    const group = new THREE.Group();
    const bodyMat = new THREE.MeshStandardMaterial({ color: bodyColor, roughness: 0.4, metalness: 0.65 });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.55, metalness: 0.7 });
    const shaftMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.25, metalness: 0.9 });

    // Carcaça cilíndrica
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.62, 24), bodyMat);
    body.rotation.z = Math.PI / 2;
    body.position.y = 0.26;
    group.add(body);

    // Aletas de refrigeração
    for (let i = -3; i <= 3; i++) {
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.02, 0.52), bodyMat);
      fin.position.set(0, 0.26 + i * 0.055, 0);
      group.add(fin);
    }

    // Caixa de ligação superior
    const terminalBox = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.12, 0.18), new THREE.MeshStandardMaterial({ color: accentColor, roughness: 0.45, metalness: 0.5 }));
    terminalBox.position.set(0.04, 0.52, 0);
    group.add(terminalBox);

    // Tampa traseira (ventilador)
    const fanCover = new THREE.Mesh(new THREE.CylinderGeometry(0.245, 0.22, 0.14, 24), darkMat);
    fanCover.rotation.z = Math.PI / 2;
    fanCover.position.set(-0.36, 0.26, 0);
    group.add(fanCover);

    // Eixo frontal
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.24, 18), shaftMat);
    shaft.rotation.z = Math.PI / 2;
    shaft.position.set(0.42, 0.26, 0);
    group.add(shaft);

    // Base de fixação
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.06, 0.44), darkMat);
    base.position.y = 0.03;
    group.add(base);

    group.scale.setScalar(scale || 1);
    return group;
  }

  function createShaftMesh(THREE) {
    const group = new THREE.Group();
    const steelMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.22, metalness: 0.92 });
    const collarMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.4, metalness: 0.8 });

    // Corpo principal do eixo
    const mainShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.95, 24), steelMat);
    mainShaft.rotation.z = Math.PI / 2;
    mainShaft.position.y = 0.16;
    group.add(mainShaft);

    // Ressaltos / colares de rolamento
    [-0.26, 0.26].forEach(x => {
      const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.125, 0.12, 24), collarMat);
      collar.rotation.z = Math.PI / 2;
      collar.position.set(x, 0.16, 0);
      group.add(collar);
    });

    // Flange central
    const flange = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.06, 24), steelMat);
    flange.rotation.z = Math.PI / 2;
    flange.position.set(0, 0.16, 0);
    group.add(flange);

    return group;
  }

  function createGearMesh(THREE) {
    const group = new THREE.Group();
    const gearMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.3, metalness: 0.85 });
    const hubMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.45, metalness: 0.75 });

    // Disco principal
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.12, 28), gearMat);
    disc.rotation.x = Math.PI / 2;
    disc.position.y = 0.34;
    group.add(disc);

    // Cubo central
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.18, 20), hubMat);
    hub.rotation.x = Math.PI / 2;
    hub.position.y = 0.34;
    group.add(hub);

    // Dentes da engrenagem
    const teethCount = 16;
    for (let i = 0; i < teethCount; i++) {
      const angle = (i / teethCount) * Math.PI * 2;
      const tooth = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.09, 0.12), gearMat);
      tooth.position.set(Math.cos(angle) * 0.34, 0.34 + Math.sin(angle) * 0.34, 0);
      tooth.rotation.z = angle + Math.PI / 2;
      group.add(tooth);
    }

    return group;
  }

  function createHeavyModuleMesh(THREE) {
    const group = new THREE.Group();
    const skidMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6, metalness: 0.5 });
    const boxMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.45, metalness: 0.65 });
    const stripeMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.5, metalness: 0.2 });

    const skid = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.08, 0.62), skidMat);
    skid.position.y = 0.04;
    group.add(skid);

    const body = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.46, 0.52), boxMat);
    body.position.y = 0.31;
    group.add(body);

    const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.06, 0.54), stripeMat);
    stripe.position.y = 0.46;
    group.add(stripe);

    return group;
  }

  function createProductMesh(THREE, modelType) {
    switch (modelType) {
      case 'motor_w22':
        return createMotorMesh(THREE, 0x0284c7, 0x0369a1, 0.95);
      case 'motor_hgf':
        return createMotorMesh(THREE, 0x0f766e, 0x115e59, 1.1);
      case 'shaft':
        return createShaftMesh(THREE);
      case 'gear':
        return createGearMesh(THREE);
      case 'heavy_module':
        return createHeavyModuleMesh(THREE);
      default:
        return createMotorMesh(THREE, 0x0284c7, 0x0369a1, 1.0);
    }
  }

  global.KLIVIM_PRODUCTS = {
    catalog: PRODUCT_CATALOG,
    getByCode: getProductByCode,
    createMesh: createProductMesh
  };
})(window);
