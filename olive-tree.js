// =============================================================================
// SKAIK FAMILY — 60-FPS HiDPI CANVAS PALESTINIAN OLIVE TREE ENGINE (2026)
// + Live Kinship Calculator (Lowest Common Ancestor + Dual-Branch Illumination)
// =============================================================================

(function () {
  const FIRST_NAMES = [
    'أحمد','محمد','عبد الله','خالد','عمر','يوسف','إبراهيم','محمود','خليل','سمير',
    'سالم','حسن','طارق','رامي','مازن','نضال','كريم','زياد','فادي','بلال',
    'أنس','يزن','سعيد','مصطفى','وليد','هشام','منير','ناصر','جمال','عادل',
    'سارة','ريم','ليلى','نور','دانة','مريم'
  ];

  // FIRST NAME ONLY on every olive leaf — no father or family name repetition!
  const SEED_TREE = {
    id: 'root', name: 'الأصل الأول', genNum: 1, notable: true,
    bio: 'الجذر التاريخي الأول الذي تتفرع منه كافة الأجيال أوتوماتيكياً من قاعدة البيانات.',
    children: [
      {
        id: 'yousef', name: 'يوسف', genNum: 2, notable: true, bio: 'من أوائل رجالات العائلة وأعيانها.',
        children: [
          {
            id: 'samir', name: 'سمير', genNum: 3, notable: true, bio: 'تربوي ومؤرخ عائلي ساهم في حفظ الوثائق والمخطوطات.',
            children: [
              { id: 'tariq', name: 'طارق', genNum: 4, notable: true, bio: 'استشاري جراحة قلب في الرياض — موثّق في دليل العائلة.' },
              { id: 'reem', name: 'ريم', genNum: 4, bio: 'مهندسة معمارية في عمّان — عضو اللجنة الثقافية.' },
              { id: 'nidal', name: 'نضال', genNum: 4, bio: 'مساهم في مبادرات اللجنة الإغاثية.' },
            ]
          },
          {
            id: 'salem', name: 'سالم', genNum: 3, bio: 'من مؤسسي صندوق التكافل العائلي.',
            children: [
              { id: 'rami', name: 'رامي', genNum: 4, bio: 'مهندس مدني ومشارك في الأنشطة المجتمعية.' },
              { id: 'ziad', name: 'زياد', genNum: 4, bio: 'أحد أبناء العائلة المقيمين في الدوحة.' },
            ]
          }
        ]
      },
      {
        id: 'mahmoud', name: 'محمود', genNum: 2, notable: true, bio: 'من وجهاء العائلة ورجال الإصلاح عبر العقود.',
        children: [
          {
            id: 'khalil', name: 'خليل', genNum: 3, bio: 'من وجهاء العائلة المعروفين بالخير والإصلاح.',
            children: [
              { id: 'sara', name: 'سارة', genNum: 4, notable: true, bio: 'حاصلة على الدكتوراه بتقدير امتياز 2026 ومكرّمة من اللجنة الثقافية.' },
              { id: 'mazen', name: 'مازن', genNum: 4, notable: true, bio: 'أستاذ القانون الدولي — مؤلف 4 كتب في مكتبة العائلة.' },
              { id: 'fadi', name: 'فادي', genNum: 4, bio: 'ناشط إعلامي في اللجنة الإعلامية للعائلة.' },
            ]
          },
          {
            id: 'saeed', name: 'سعيد', genNum: 3, bio: 'من أعيان الجيل الثالث في العائلة.',
            children: [
              { id: 'waleed', name: 'وليد', genNum: 4, bio: 'عضو فعال في لقاءات العائلة.' },
              { id: 'jamal', name: 'جمال', genNum: 4, bio: 'مشارك في توثيق أرشيف الصور القديمة.' },
            ]
          }
        ]
      },
      {
        id: 'ibrahim', name: 'إبراهيم', genNum: 2, notable: true, bio: 'أحد أعمدة العائلة التاريخيين.',
        children: [
          {
            id: 'abdullah', name: 'عبد الله', genNum: 3, notable: true, bio: 'من مؤسسي مجلس العائلة الأول (1984) — موثّق في موسوعة الراحلين.',
            children: [
              {
                id: 'mohammed_a', name: 'محمد', genNum: 4, bio: 'من أبناء الجيل الرابع.',
                children: [
                  { id: 'omar', name: 'عمر', genNum: 5, notable: true, bio: 'مهندس برمجيات — عريس حفل الزفاف الأخير (ديسمبر 2026).' },
                  { id: 'anas', name: 'أنس', genNum: 5, bio: 'طالب هندسة حاسوب متفوّق.' },
                  { id: 'yazan', name: 'يزن', genNum: 5, bio: 'من أبناء الجيل الخامس.' },
                ]
              },
              { id: 'khaled', name: 'خالد', genNum: 4, notable: true, bio: 'عضو مجلس العائلة الحالي — ظهر في حفل الزفاف والاجتماع الدوري.' },
            ]
          },
          {
            id: 'hassan', name: 'حسن', genNum: 3, bio: 'من داعمي اللجنة الثقافية والإغاثية.',
            children: [
              { id: 'ahmad', name: 'أحمد', genNum: 4, notable: true, bio: 'من أوائل الثانوية العامة المكرّمين.' },
              { id: 'bilal', name: 'بلال', genNum: 4, bio: 'أحد أبناء الجيل الرابع.' },
            ]
          }
        ]
      }
    ]
  };

  let autoId = 1;
  function populateDemoCanopy(node) {
    if (!node.children) node.children = [];
    if (node.genNum === 4 && node.children.length === 0) {
      const cnt = 3 + (autoId % 3);
      for (let i = 0; i < cnt; i++) {
        node.children.push({
          id: 'auto_' + (autoId++),
          name: FIRST_NAMES[(autoId * 7 + i * 3) % FIRST_NAMES.length],
          genNum: 5,
          bio: 'من أبناء الجيل الخامس الموثّقين في شجرة الزيتون.',
          children: []
        });
      }
    }
    if (node.genNum === 5 && node.children.length === 0 && autoId < 210) {
      const cnt = 2 + (autoId % 2);
      for (let i = 0; i < cnt; i++) {
        node.children.push({
          id: 'auto_' + (autoId++),
          name: FIRST_NAMES[(autoId * 5 + i * 11) % FIRST_NAMES.length],
          genNum: 6,
          bio: 'من أحفاد الجيل السادس الموثّقين في شجرة الزيتون.',
          children: []
        });
      }
    }
    node.children.forEach(populateDemoCanopy);
  }
  populateDemoCanopy(SEED_TREE);

  const ROOT_X = 2100;
  const ROOT_Y = 2280;
  const ALL_NODES = [];
  const NODE_MAP = new Map();
  const ALL_EDGES = [];

  function countLeaves(n) {
    if (!n.children || n.children.length === 0) return 1;
    return n.children.reduce((s, c) => s + countLeaves(c), 0);
  }

  function computeOliveLayout(node, depth, aStart, aEnd, parent) {
    const mid = (aStart + aEnd) / 2;
    let x = ROOT_X, y = ROOT_Y;
    if (depth > 0) {
      const radii = [0, 490, 920, 1340, 1740, 2100];
      const jitter = ((node.id.charCodeAt(0) + node.id.charCodeAt(node.id.length - 1)) % 5 - 2) * 18;
      const r = radii[Math.min(depth, radii.length - 1)] + jitter;
      x = ROOT_X + Math.cos(mid) * r * 1.12;
      y = ROOT_Y + Math.sin(mid) * r * 0.96;
    }
    const rec = {
      ...node, depth, x, y,
      angle: mid,
      parentId: parent ? parent.id : null,
      childIds: (node.children || []).map(c => c.id),
    };
    ALL_NODES.push(rec);
    NODE_MAP.set(rec.id, rec);
    if (parent) ALL_EDGES.push({ from: parent, to: rec, depth });

    if (node.children && node.children.length > 0) {
      const total = countLeaves(node);
      let cur = aStart;
      for (const ch of node.children) {
        const span = (countLeaves(ch) / total) * (aEnd - aStart);
        computeOliveLayout(ch, depth + 1, cur, cur + span, rec);
        cur += span;
      }
    }
  }
  computeOliveLayout(SEED_TREE, 0, -Math.PI * 0.93, -Math.PI * 0.07, null);

  let cam = { x: ROOT_X, y: 1280, scale: 0.24 };
  let targetCam = { x: ROOT_X, y: 1280, scale: 0.24 };
  let selectedId = 'root';
  let secondSelectedId = null; // For Kinship Dual-Branch Highlight
  let lineageSet = new Set(['root']);
  let kinshipEdgeKeys = new Set();
  let childrenSet = new Set(NODE_MAP.get('root').childIds);
  let dragging = false, dragStart = { x: 0, y: 0 }, camStart = { x: 0, y: 0 }, movedDist = 0;

  let canvas = null, ctx = null;

  function getFitScale() {
    if (!canvas) return 0.24;
    const rect = canvas.parentElement.getBoundingClientRect();
    if (!rect.width || !rect.height) return 0.24;
    return Math.max(0.16, Math.min(0.38, Math.min(rect.width / 4650, rect.height / 2580) * 0.96));
  }

  function resizeCanvas() {
    if (!canvas) return;
    const rect = canvas.parentElement.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(rect.width * dpr));
    canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (selectedId === 'root' && !secondSelectedId) {
      targetCam.scale = getFitScale();
      targetCam.x = ROOT_X;
      targetCam.y = 1280;
    }
  }

  function screenToWorld(sx, sy) {
    const rect = canvas.parentElement.getBoundingClientRect();
    return {
      x: (sx - rect.width / 2) / cam.scale + cam.x,
      y: (sy - rect.height / 2) / cam.scale + cam.y,
    };
  }

  function drawOliveLeafNode(n, isSel, isChild, isLine, showText) {
    const scaleMult = [1.5, 1.35, 1.15, 1.0, 0.88, 0.8][Math.min(n.depth, 5)];
    const invS = 1 / Math.max(cam.scale, 0.28);
    const textFont = Math.min(34, Math.max(12, (isSel ? 15 : (isChild ? 13.5 : (n.notable ? 13 : 11.5))) * invS * 0.72));
    ctx.font = `${isSel || isChild || n.notable ? '800' : '700'} ${textFont}px Cairo, sans-serif`;
    const label = (n.notable ? '★ ' : '') + n.name;
    const tw = showText ? ctx.measureText(label).width : 0;

    const leafW = showText ? Math.max(tw + textFont * 2.1, 78 * scaleMult) : (48 * scaleMult);
    const leafH = showText ? Math.max(textFont * 2.35, 42 * scaleMult) : (24 * scaleMult);
    const hw = leafW / 2, hh = leafH / 2;

    ctx.save();
    ctx.translate(n.x, n.y);
    if (!showText) ctx.rotate(n.angle + Math.PI / 2);

    ctx.beginPath();
    ctx.moveTo(-hw, 0);
    ctx.bezierCurveTo(-hw * 0.55, -hh * 1.12, hw * 0.55, -hh * 1.12, hw, 0);
    ctx.bezierCurveTo(hw * 0.55, hh * 1.12, -hw * 0.55, hh * 1.12, -hw, 0);
    ctx.closePath();

    if (isSel) {
      ctx.shadowColor = 'rgba(11, 61, 46, 0.35)';
      ctx.shadowBlur = 22;
      ctx.fillStyle = '#0B3D2E';
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = '#D4B24C';
      ctx.lineWidth = Math.max(3, 2.2 * invS);
      ctx.stroke();
    } else if (isChild) {
      ctx.shadowColor = 'rgba(11, 61, 46, 0.18)';
      ctx.shadowBlur = 14;
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = '#0B3D2E';
      ctx.lineWidth = Math.max(2.6, 1.8 * invS);
      ctx.stroke();
    } else if (n.notable) {
      ctx.shadowColor = 'rgba(182, 142, 26, 0.28)';
      ctx.shadowBlur = 16;
      const g = ctx.createLinearGradient(-hw, -hh, hw, hh);
      g.addColorStop(0, '#FFFDF5');
      g.addColorStop(1, '#F5E4B0');
      ctx.fillStyle = g;
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = '#B68E1A';
      ctx.lineWidth = Math.max(2.2, 1.5 * invS);
      ctx.stroke();
    } else {
      ctx.globalAlpha = selectedId === 'root' || isLine ? 0.94 : 0.32;
      ctx.fillStyle = showText ? '#FAF9F4' : (n.depth % 2 === 0 ? '#86977B' : '#D4B24C');
      ctx.fill();
      ctx.strokeStyle = showText ? '#9AA98E' : '#B68E1A';
      ctx.lineWidth = Math.max(1.5, 1.1 * invS);
      ctx.stroke();
    }

    ctx.beginPath();
    ctx.moveTo(-hw * 0.78, 0);
    ctx.lineTo(hw * 0.78, 0);
    ctx.strokeStyle = isSel ? 'rgba(212,178,76,0.22)' : 'rgba(134,151,123,0.18)';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    if (showText) {
      ctx.globalAlpha = 1;
      ctx.fillStyle = isSel ? '#F6E5B3' : (isChild ? '#0B3D2E' : '#1C1917');
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, 0, 1);
    }
    ctx.restore();
  }

  function drawOliveRootTrunk(rootNode) {
    ctx.save();
    ctx.fillStyle = 'rgba(138, 107, 34, 0.12)';
    ctx.beginPath();
    ctx.ellipse(ROOT_X, ROOT_Y + 255, 360, 42, 0, 0, Math.PI * 2);
    ctx.fill();

    const trunkGrad = ctx.createLinearGradient(ROOT_X, ROOT_Y + 260, ROOT_X, ROOT_Y - 120);
    trunkGrad.addColorStop(0, '#5A4315');
    trunkGrad.addColorStop(0.42, '#866720');
    trunkGrad.addColorStop(0.82, '#B68E1A');
    trunkGrad.addColorStop(1, '#CFA93E');
    ctx.fillStyle = trunkGrad;

    ctx.beginPath();
    ctx.moveTo(ROOT_X - 310, ROOT_Y + 255);
    ctx.bezierCurveTo(ROOT_X - 190, ROOT_Y + 205, ROOT_X - 120, ROOT_Y + 135, ROOT_X - 95, ROOT_Y + 25);
    ctx.bezierCurveTo(ROOT_X - 82, ROOT_Y - 40, ROOT_X - 65, ROOT_Y - 70, ROOT_X - 35, ROOT_Y - 95);
    ctx.lineTo(ROOT_X + 35, ROOT_Y - 95);
    ctx.bezierCurveTo(ROOT_X + 65, ROOT_Y - 70, ROOT_X + 82, ROOT_Y - 40, ROOT_X + 95, ROOT_Y + 25);
    ctx.bezierCurveTo(ROOT_X + 120, ROOT_Y + 135, ROOT_X + 190, ROOT_Y + 205, ROOT_X + 310, ROOT_Y + 255);
    ctx.bezierCurveTo(ROOT_X + 210, ROOT_Y + 225, ROOT_X + 150, ROOT_Y + 195, ROOT_X + 110, ROOT_Y + 235);
    ctx.bezierCurveTo(ROOT_X + 65, ROOT_Y + 205, ROOT_X + 25, ROOT_Y + 190, ROOT_X, ROOT_Y + 225);
    ctx.bezierCurveTo(ROOT_X - 25, ROOT_Y + 190, ROOT_X - 65, ROOT_Y + 205, ROOT_X - 110, ROOT_Y + 235);
    ctx.bezierCurveTo(ROOT_X - 150, ROOT_Y + 195, ROOT_X - 210, ROOT_Y + 225, ROOT_X - 310, ROOT_Y + 255);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = 'rgba(255, 244, 214, 0.28)';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(ROOT_X - 48, ROOT_Y + 190); ctx.bezierCurveTo(ROOT_X - 10, ROOT_Y + 100, ROOT_X - 35, ROOT_Y + 20, ROOT_X + 8, ROOT_Y - 60);
    ctx.moveTo(ROOT_X + 52, ROOT_Y + 195); ctx.bezierCurveTo(ROOT_X + 15, ROOT_Y + 110, ROOT_X + 38, ROOT_Y + 25, ROOT_X - 6, ROOT_Y - 55);
    ctx.stroke();

    const invS = 1 / Math.max(cam.scale, 0.22);
    const fSize = Math.min(44, 17 * invS * 0.72);
    ctx.font = `900 ${fSize}px Cairo, sans-serif`;
    const tw = ctx.measureText(rootNode.name).width;
    const bw = tw + fSize * 2.4, bh = fSize * 2.1;
    ctx.beginPath();
    ctx.roundRect(ROOT_X - bw / 2, ROOT_Y + 40 - bh / 2, bw, bh, bh / 2);
    ctx.fillStyle = selectedId === 'root' ? '#0B3D2E' : '#1C1917';
    ctx.fill();
    ctx.strokeStyle = '#D4B24C';
    ctx.lineWidth = Math.max(3, 2 * invS);
    ctx.stroke();
    ctx.fillStyle = '#F6E5B3';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(rootNode.name, ROOT_X, ROOT_Y + 41);
    ctx.restore();
  }

  function drawTreeFrame() {
    cam.x += (targetCam.x - cam.x) * 0.14;
    cam.y += (targetCam.y - cam.y) * 0.14;
    cam.scale += (targetCam.scale - cam.scale) * 0.14;

    if (canvas) {
      const rect = canvas.parentElement.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        ctx.clearRect(0, 0, rect.width, rect.height);
        ctx.save();
        ctx.translate(rect.width / 2, rect.height / 2);
        ctx.scale(cam.scale, cam.scale);
        ctx.translate(-cam.x, -cam.y);

        for (const e of ALL_EDGES) {
          const edgeKey = `${e.from.id}->${e.to.id}`;
          const isKinEdge = kinshipEdgeKeys.has(edgeKey);
          const isLineage = lineageSet.has(e.from.id) && lineageSet.has(e.to.id);
          const isDirectChild = !secondSelectedId && e.from.id === selectedId;
          const dx = e.to.x - e.from.x, dy = e.to.y - e.from.y;
          const cx1 = e.from.x + dx * 0.16, cy1 = e.from.y + dy * 0.62;
          const cx2 = e.from.x + dx * 0.74, cy2 = e.from.y + dy * 0.36;
          const widths = [0, 52, 24, 11, 5, 2.8];

          ctx.beginPath();
          ctx.moveTo(e.from.x, e.from.y);
          ctx.bezierCurveTo(cx1, cy1, cx2, cy2, e.to.x, e.to.y);
          ctx.lineCap = 'round';

          if (isKinEdge) {
            ctx.strokeStyle = '#0B3D2E';
            ctx.lineWidth = Math.max(widths[Math.min(e.depth, 5)] * 1.45, 9);
            ctx.globalAlpha = 1;
          } else if (isDirectChild) {
            ctx.strokeStyle = '#0B3D2E';
            ctx.lineWidth = Math.max(widths[Math.min(e.depth, 5)] * 1.35, 7);
            ctx.globalAlpha = 0.95;
          } else if (isLineage) {
            ctx.strokeStyle = '#9E7814';
            ctx.lineWidth = Math.max(widths[Math.min(e.depth, 5)] * 1.2, 6);
            ctx.globalAlpha = 1;
          } else {
            ctx.strokeStyle = e.depth <= 2 ? '#9C7B2A' : '#C4A349';
            ctx.lineWidth = widths[Math.min(e.depth, 5)];
            ctx.globalAlpha = selectedId === 'root' && !secondSelectedId ? (e.depth <= 2 ? 0.88 : 0.56) : 0.20;
          }
          ctx.stroke();
        }
        ctx.globalAlpha = 1;

        drawOliveRootTrunk(NODE_MAP.get('root'));

        const viewHalfW = (rect.width / 2) / cam.scale + 260;
        const viewHalfH = (rect.height / 2) / cam.scale + 200;
        const topNodes = [];

        for (const n of ALL_NODES) {
          if (n.depth === 0) continue;
          if (Math.abs(n.x - cam.x) > viewHalfW || Math.abs(n.y - cam.y) > viewHalfH) continue;
          const isSel = n.id === selectedId || n.id === secondSelectedId;
          const isChild = !secondSelectedId && childrenSet.has(n.id);
          const isLine = lineageSet.has(n.id);
          if (isSel || isChild || isLine || n.notable) {
            topNodes.push({ n, isSel, isChild, isLine });
          } else {
            const showText = (n.depth === 1) ||
              (n.depth === 2 && cam.scale >= 0.30) ||
              (n.depth === 3 && cam.scale >= 0.48) ||
              (n.depth >= 4 && cam.scale >= 0.72);
            drawOliveLeafNode(n, false, false, false, showText);
          }
        }
        for (const item of topNodes) {
          drawOliveLeafNode(item.n, item.isSel, item.isChild, item.isLine, true);
        }
        ctx.restore();
      }
    }
    requestAnimationFrame(drawTreeFrame);
  }

  function getPathToRoot(id) {
    const path = [];
    let cur = NODE_MAP.get(id);
    while (cur) { path.push(cur); cur = cur.parentId ? NODE_MAP.get(cur.parentId) : null; }
    return path;
  }

  function fullLineage(node) {
    const parts = [];
    let cur = node;
    while (cur && cur.depth > 0 && parts.length < 4) {
      parts.push(cur.name);
      cur = cur.parentId ? NODE_MAP.get(cur.parentId) : null;
    }
    return parts.length ? parts.join(' بن ') : node.name;
  }

  function computeLineageSet(id) {
    return new Set(getPathToRoot(id).map(n => n.id));
  }

  function focusNode(id) {
    const node = NODE_MAP.get(id);
    if (!node) return;
    selectedId = id;
    secondSelectedId = null;
    kinshipEdgeKeys = new Set();
    lineageSet = computeLineageSet(id);
    childrenSet = new Set(node.childIds);

    const kRes = document.getElementById('kinshipResult');
    if (kRes) kRes.classList.remove('show');

    const kids = node.childIds.map(cid => NODE_MAP.get(cid)).filter(Boolean);
    let fx = node.x, fy = node.y;
    if (kids.length > 0 && node.depth > 0) {
      fx = kids.reduce((s, k) => s + k.x, node.x) / (kids.length + 1);
      fy = kids.reduce((s, k) => s + k.y, node.y) / (kids.length + 1);
    }
    const zoomByDepth = [getFitScale(), 0.45, 0.66, 0.90, 1.15, 1.35][Math.min(node.depth, 5)];
    targetCam = { x: fx, y: fy, scale: zoomByDepth };

    const parent = node.parentId ? NODE_MAP.get(node.parentId) : null;
    const fullName = fullLineage(node);
    const bc = document.getElementById('branchBreadcrumb');
    if (bc) bc.textContent = `${fullName} • الجيل ${node.genNum} (${kids.length} أبناء)`;
    const ig = document.getElementById('inspGen');
    if (ig) ig.textContent = `الجيل ${node.genNum}${node.notable ? ' • شخصية بارزة' : ''}`;
    const ip = document.getElementById('inspParent');
    if (ip) ip.textContent = parent ? `الأب: ${parent.name}` : 'الأصل الأول';
    const inm = document.getElementById('inspName');
    if (inm) inm.textContent = fullName;
    const ib = document.getElementById('inspBio');
    if (ib) ib.textContent = node.bio || '';

    const cTitle = document.getElementById('inspChildrenTitle');
    const cBox = document.getElementById('inspChildren');
    if (cTitle && cBox) {
      cTitle.textContent = kids.length > 0 ? `الأبناء المباشرون (${kids.length}) — اضغط للانتقال:` : 'لا يوجد أبناء مسجّلون بعد';
      let html = kids.map(k => `<button class="child-jump" onclick="SkaikTree.focusNode('${k.id}')">${k.name} ←</button>`).join('');
      if (parent) {
        html += `<button class="child-jump" style="background:var(--gold-soft); border-color:var(--gold);" onclick="SkaikTree.focusNode('${parent.id}')">↑ الأب (${parent.name})</button>`;
      }
      cBox.innerHTML = html;
    }
    const sr = document.getElementById('searchResults');
    if (sr) sr.classList.remove('open');
  }

  // LIVE KINSHIP CALCULATOR (LCA + Illuminates BOTH branches on Olive Tree!)
  function calculateKinship(idA, idB) {
    const a = NODE_MAP.get(idA), b = NODE_MAP.get(idB);
    if (!a || !b) return;
    if (idA === idB) {
      focusNode(idA);
      return;
    }
    const pathA = getPathToRoot(idA); // [a, ..., root]
    const pathB = getPathToRoot(idB);
    const setB = new Set(pathB.map(n => n.id));
    let lca = pathA.find(n => setB.has(n.id)) || NODE_MAP.get('root');

    const idxA = pathA.findIndex(n => n.id === lca.id);
    const idxB = pathB.findIndex(n => n.id === lca.id);

    // Build dual illuminated path between A <-> LCA <-> B
    selectedId = idA;
    secondSelectedId = idB;
    childrenSet = new Set();
    lineageSet = new Set();
    kinshipEdgeKeys = new Set();

    for (let i = 0; i <= idxA; i++) {
      lineageSet.add(pathA[i].id);
      if (i < idxA) kinshipEdgeKeys.add(`${pathA[i + 1].id}->${pathA[i].id}`);
    }
    for (let i = 0; i <= idxB; i++) {
      lineageSet.add(pathB[i].id);
      if (i < idxB) kinshipEdgeKeys.add(`${pathB[i + 1].id}->${pathB[i].id}`);
    }

    // Frame A, B, and LCA smoothly
    const pts = [a, b, lca];
    const minX = Math.min(...pts.map(p => p.x)), maxX = Math.max(...pts.map(p => p.x));
    const minY = Math.min(...pts.map(p => p.y)), maxY = Math.max(...pts.map(p => p.y));
    const rect = canvas.parentElement.getBoundingClientRect();
    const spanX = Math.max(600, maxX - minX + 520);
    const spanY = Math.max(500, maxY - minY + 460);
    targetCam = {
      x: (minX + maxX) / 2,
      y: (minY + maxY) / 2,
      scale: Math.max(0.22, Math.min(1.05, Math.min(rect.width / spanX, rect.height / spanY)))
    };

    // Translate (idxA, idxB) into exact Arabic kinship relation
    let relation = '';
    if (idxA === 0) relation = idxB === 1 ? 'والد مباشر' : (idxB === 2 ? 'جد مباشر' : `جد من الدرجة ${idxB}`);
    else if (idxB === 0) relation = idxA === 1 ? 'ابن مباشر' : (idxA === 2 ? 'حفيد مباشر' : `حفيد من الدرجة ${idxA}`);
    else if (idxA === 1 && idxB === 1) relation = 'أشقاء (أخ / أخت)';
    else if (idxA === 2 && idxB === 1) relation = 'ابن أخ / عم مباشر';
    else if (idxA === 1 && idxB === 2) relation = 'عم مباشر / ابن أخ';
    else if (idxA === 2 && idxB === 2) relation = 'أبناء عمومة من الدرجة الأولى';
    else relation = `أبناء عمومة (يجمعهما الجد المشترك: ${lca.name} — البُعد ${idxA} و ${idxB} أجيال)`;

    const kRes = document.getElementById('kinshipResult');
    if (kRes) {
      kRes.innerHTML = `صلة القرابة بين <strong>${a.name}</strong> و <strong>${b.name}</strong>: <span style="color:var(--gold);">${relation}</span> — الجد المشترك: <strong>${lca.name}</strong>`;
      kRes.classList.add('show');
    }
    const bc = document.getElementById('branchBreadcrumb');
    if (bc) bc.textContent = `مسار القرابة: ${a.name} ↔ ${lca.name} ↔ ${b.name}`;
  }

  function resetZoom() {
    selectedId = 'root';
    secondSelectedId = null;
    kinshipEdgeKeys = new Set();
    lineageSet = new Set(['root']);
    childrenSet = new Set(NODE_MAP.get('root').childIds);
    focusNode('root');
    targetCam = { x: ROOT_X, y: 1280, scale: getFitScale() };
    const bc = document.getElementById('branchBreadcrumb');
    if (bc) bc.textContent = `شجرة الزيتون الكاملة • ${ALL_NODES.length} ورقة (60 FPS)`;
  }

  function stepZoom(delta) {
    targetCam.scale = Math.max(0.15, Math.min(2.2, targetCam.scale + delta));
  }

  function searchNodes(q) {
    const query = (q || '').trim();
    if (!query) return ALL_NODES.filter(n => n.notable).slice(0, 7);
    return ALL_NODES.filter(n => fullLineage(n).includes(query)).slice(0, 8);
  }

  function init() {
    canvas = document.getElementById('treeCanvas');
    if (!canvas) return;
    ctx = canvas.getContext('2d');

    window.addEventListener('resize', resizeCanvas);
    canvas.addEventListener('pointerdown', (e) => {
      dragging = true; movedDist = 0;
      dragStart = { x: e.clientX, y: e.clientY };
      camStart = { x: targetCam.x, y: targetCam.y };
      canvas.setPointerCapture(e.pointerId);
    });
    canvas.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - dragStart.x, dy = e.clientY - dragStart.y;
      movedDist = Math.hypot(dx, dy);
      targetCam.x = camStart.x - dx / cam.scale;
      targetCam.y = camStart.y - dy / cam.scale;
    });
    canvas.addEventListener('pointerup', (e) => {
      dragging = false;
      if (movedDist < 8) {
        const rect = canvas.getBoundingClientRect();
        const w = screenToWorld(e.clientX - rect.left, e.clientY - rect.top);
        let best = null, bestD = 95 / cam.scale;
        for (const n of ALL_NODES) {
          const d = Math.hypot(n.x - w.x, n.y - w.y);
          if (d < bestD) { bestD = d; best = n; }
        }
        if (best) focusNode(best.id);
      }
    });
    canvas.addEventListener('wheel', (e) => {
      e.preventDefault();
      stepZoom(e.deltaY < 0 ? 0.12 : -0.12);
    }, { passive: false });

    // Populate Kinship dropdowns with prominent family members
    const notableList = ALL_NODES.filter(n => n.depth > 0 && (n.notable || n.depth <= 3));
    const selA = document.getElementById('kinA'), selB = document.getElementById('kinB');
    if (selA && selB) {
      const opts = notableList.map(n => `<option value="${n.id}">${fullLineage(n)}</option>`).join('');
      selA.innerHTML = opts;
      selB.innerHTML = opts;
      selA.value = 'omar';
      selB.value = 'sara';
    }

    resizeCanvas();
    resetZoom();
    requestAnimationFrame(drawTreeFrame);
  }

  window.SkaikTree = {
    init, resizeCanvas, focusNode, resetZoom, stepZoom, calculateKinship,
    searchNodes, fullLineage, getAllNodes: () => ALL_NODES, getNode: (id) => NODE_MAP.get(id)
  };
})();
