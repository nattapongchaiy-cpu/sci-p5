(function () {
  'use strict';

  // =========================================================================
  // 0. CONFIGURATION (แก้ไขลิงก์ Google Sheets / PDF เพิ่มเติมได้ที่นี่)
  // =========================================================================
  const CONFIG = {
    // ใส่ Google Spreadsheet ID ของภาคเรียนที่ 1 เมื่อแปลงไฟล์เสร็จแล้ว (เช่น '1abc...')
    TERM1_SHEET_ID: '',
    TERM2_SHEET_ID: '1nhm8fqJrRcYzpW6_0UOBOPwaQ0JThMTWoSJDtdLJLRg',
    DRIVE_TERM1_FOLDER: 'https://drive.google.com/drive/folders/1opUmhhnqaBskNzM35hJ9u2xiMcaSlTq8',
    DRIVE_TERM2_FOLDER: 'https://drive.google.com/drive/folders/14e60pkZeSw9Vavc0zZcxnEbOlHUZ6_jV',
    DRIVE_SLIDES_FOLDER: 'https://drive.google.com/drive/folders/1ixzWVilCnMzzP6d7Ve4INs27aq6izLiM',
    DRIVE_ROOT_FOLDER: 'https://drive.google.com/drive/folders/1CMRu5q9ChcGc2nHqwdEr128yERGkkm8d',
  };

  function drivePdfDownload(fileId) {
    return `https://drive.google.com/uc?export=download&id=${fileId}`;
  }

  function driveFilePreview(fileId) {
    return `https://drive.google.com/file/d/${fileId}/view`;
  }

  function driveEmbedPreview(fileId) {
    return `https://drive.google.com/file/d/${fileId}/preview`;
  }

  // =========================================================================
  // 1. STARFIELD CANVAS BACKGROUND
  // =========================================================================
  function initStarfield() {
    const canvas = document.getElementById('starfieldCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let stars = [];
    let width = 0;
    let height = 0;

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      const count = Math.min(140, Math.floor((width * height) / 11000));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.6 + 0.4,
        alpha: Math.random() * 0.7 + 0.25,
        delta: (Math.random() * 0.014 + 0.004) * (Math.random() > 0.5 ? 1 : -1),
      }));
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);
      for (const s of stars) {
        s.alpha += s.delta;
        if (s.alpha <= 0.15 || s.alpha >= 0.95) s.delta *= -1;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(226, 232, 240, ${s.alpha.toFixed(2)})`;
        ctx.fill();
      }
      requestAnimationFrame(draw);
    }

    resize();
    draw();
    window.addEventListener('resize', resize);
  }

  // =========================================================================
  // 2. NAVIGATION (MOBILE DRAWER + ACTIVE SECTION HIGHLIGHT)
  // =========================================================================
  function initNavigation() {
    const toggle = document.getElementById('menuToggle');
    const drawer = document.getElementById('mobileDrawer');
    if (toggle && drawer) {
      toggle.addEventListener('click', () => {
        const isHidden = drawer.hasAttribute('hidden');
        if (isHidden) {
          drawer.removeAttribute('hidden');
          toggle.setAttribute('aria-expanded', 'true');
        } else {
          drawer.setAttribute('hidden', '');
          toggle.setAttribute('aria-expanded', 'false');
        }
      });

      drawer.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
          drawer.setAttribute('hidden', '');
          toggle.setAttribute('aria-expanded', 'false');
        });
      });
    }

    // Active nav on scroll
    const sections = document.querySelectorAll('main > section[id]');
    const navLinks = document.querySelectorAll('.nav-link[data-section], .mb-item[data-section]');

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.id;
            navLinks.forEach((el) => {
              el.classList.toggle('active', el.dataset.section === id);
            });
          });
        },
        { rootMargin: '-30% 0px -55% 0px', threshold: 0.01 }
      );
      sections.forEach((sec) => observer.observe(sec));
    }
  }

  // =========================================================================
  // 3. CURRICULUM DATA (ส่วนที่ 2: คำอธิบายรายวิชาและตัวชี้วัดทั้ง 7 หน่วย)
  // =========================================================================
  const CURRICULUM_UNITS = [
    {
      unit: 1,
      term: 1,
      icon: '🔬',
      title: 'หน่วยที่ 1: เรียนรู้วิทยาศาสตร์',
      strand: 'พื้นฐานกระบวนการทางวิทยาศาสตร์',
      hours: 6,
      midCodes: ['กระบวนการทางวิทยาศาสตร์'],
      endCodes: [],
      indicators: [],
      essence:
        'วิทยาศาสตร์เป็นการศึกษาเกี่ยวกับสิ่งที่อยู่รอบตัวเรา ซึ่งวิธีการและขั้นตอนที่เราใช้ในการสืบเสาะหาความรู้จากสิ่งที่เราสงสัยอย่างเป็นระบบและมีเหตุผล เรียกว่า กระบวนการทางวิทยาศาสตร์ แบ่งออกเป็น 3 ประเภท ได้แก่ วิธีการทางวิทยาศาสตร์ ทักษะกระบวนการทางวิทยาศาสตร์ และจิตวิทยาศาสตร์',
    },
    {
      unit: 2,
      term: 1,
      icon: '🧲',
      title: 'หน่วยที่ 2: แรงในชีวิตประจำวัน',
      strand: 'สาระที่ 2 วิทยาศาสตร์กายภาพ • มาตรฐาน ว 2.2 (กลุ่มที่ 4)',
      hours: 8,
      midCodes: ['ว 2.2 ป.5/1', 'ว 2.2 ป.5/2', 'ว 2.2 ป.5/3', 'ว 2.2 ป.5/5'],
      endCodes: ['ว 2.2 ป.5/4'],
      indicators: [
        { code: 'ว 2.2 ป.5/1', kind: 'mid', text: 'อธิบายวิธีการหาแรงลัพธ์ของแรงหลายแรงในแนวเดียวกัน ที่กระทำต่อวัตถุในกรณีที่วัตถุอยู่นิ่งจากหลักฐานเชิงประจักษ์' },
        { code: 'ว 2.2 ป.5/2', kind: 'mid', text: 'เขียนแผนภาพแสดงแรงที่กระทำต่อวัตถุที่อยู่ในแนวเดียวกันและแรงลัพธ์ที่กระทำต่อวัตถุ' },
        { code: 'ว 2.2 ป.5/3', kind: 'mid', text: 'ใช้เครื่องชั่งสปริงในการวัดแรงที่กระทำต่อวัตถุ' },
        { code: 'ว 2.2 ป.5/5', kind: 'mid', text: 'เขียนแผนภาพแสดงแรงเสียดทานและแรงที่อยู่ในแนวเดียวกันที่กระทำต่อวัตถุ' },
        { code: 'ว 2.2 ป.5/4 (ปลายทาง)', kind: 'end', text: 'ระบุผลของแรงเสียดทานที่มีต่อการเปลี่ยนแปลงการเคลื่อนที่ของวัตถุจากหลักฐานเชิงประจักษ์' },
      ],
      essence:
        'แรงลัพธ์ คือ ผลรวมของแรงหลายแรงที่กระทำต่อวัตถุเดียวกันในทิศทางเดียวกัน หรือผลต่างของแรงสองแรงที่กระทำต่อวัตถุในทิศทางตรงข้ามกัน สำหรับวัตถุที่อยู่นิ่งแรงลัพธ์จะมีค่าเป็นศูนย์ แรงเสียดทาน คือ แรงที่เกิดขึ้นระหว่างผิวสัมผัสของวัตถุ 2 ชนิด เพื่อต้านการเคลื่อนที่ของวัตถุนั้น ๆ และมีทิศทางตรงข้ามกับการเคลื่อนที่ของวัตถุนั้น ๆ',
    },
    {
      unit: 3,
      term: 1,
      icon: '🔊',
      title: 'หน่วยที่ 3: พลังงานเสียง',
      strand: 'สาระที่ 2 วิทยาศาสตร์กายภาพ • มาตรฐาน ว 2.3 (กลุ่มที่ 5)',
      hours: 10,
      midCodes: ['ว 2.3 ป.5/1', 'ว 2.3 ป.5/2', 'ว 2.3 ป.5/3', 'ว 2.3 ป.5/4'],
      endCodes: ['ว 2.3 ป.5/5'],
      indicators: [
        { code: 'ว 2.3 ป.5/1', kind: 'mid', text: 'อธิบายการได้ยินเสียงผ่านตัวกลางจากหลักฐานเชิงประจักษ์' },
        { code: 'ว 2.3 ป.5/2', kind: 'mid', text: 'ระบุตัวแปร ทดลอง และอธิบายลักษณะและการเกิดเสียงสูงและเสียงต่ำ' },
        { code: 'ว 2.3 ป.5/3', kind: 'mid', text: 'ออกแบบการทดลองและอธิบายลักษณะและการเกิดเสียงดัง เสียงค่อย' },
        { code: 'ว 2.3 ป.5/4', kind: 'mid', text: 'วัดระดับเสียงโดยใช้เครื่องมือวัดระดับเสียง' },
        { code: 'ว 2.3 ป.5/5 (ปลายทาง)', kind: 'end', text: 'ตระหนักในคุณค่าของความรู้เรื่องระดับเสียง โดยเสนอแนะแนวทางในการหลีกเลี่ยงและลดมลพิษทางเสียง' },
      ],
      essence:
        'เสียง เกิดจากการสั่นสะเทือนของวัตถุที่เป็นแหล่งกำเนิดเสียง เสียงเคลื่อนที่ได้ทุกทิศทางโดยอาศัยตัวกลาง คือ ของแข็ง ของเหลว และแก๊ส มาถึงหูของผู้ฟัง เสียงจากแหล่งกำเนิดเสียงต่าง ๆ จะมีเสียงสูง เสียงต่ำ หรือจะมีเสียงดัง เสียงค่อย แตกต่างกัน หากเสียงมีความดังมาก ๆ จะก่อให้เกิดอันตรายต่อการได้ยินเสียงของเรา',
    },
    {
      unit: 4,
      term: 1,
      icon: '⚗️',
      title: 'หน่วยที่ 4: การเปลี่ยนแปลง',
      strand: 'สาระที่ 2 วิทยาศาสตร์กายภาพ • มาตรฐาน ว 2.1 (กลุ่มที่ 3)',
      hours: 16,
      midCodes: ['ว 2.1 ป.5/1', 'ว 2.1 ป.5/2', 'ว 2.1 ป.5/3'],
      endCodes: ['ว 2.1 ป.5/4'],
      indicators: [
        { code: 'ว 2.1 ป.5/1', kind: 'mid', text: 'อธิบายการเปลี่ยนสถานะของสสารเมื่อทำให้สสารร้อนขึ้นหรือเย็นลง โดยใช้หลักฐานเชิงประจักษ์' },
        { code: 'ว 2.1 ป.5/2', kind: 'mid', text: 'อธิบายการละลายของสารในน้ำ โดยใช้หลักฐานเชิงประจักษ์' },
        { code: 'ว 2.1 ป.5/3', kind: 'mid', text: 'วิเคราะห์การเปลี่ยนแปลงของสารเมื่อเกิดการเปลี่ยนแปลงทางเคมี โดยใช้หลักฐานเชิงประจักษ์' },
        { code: 'ว 2.1 ป.5/4 (ปลายทาง)', kind: 'end', text: 'วิเคราะห์และระบุการเปลี่ยนแปลงที่ผันกลับได้และการเปลี่ยนแปลงที่ผันกลับไม่ได้' },
      ],
      essence:
        'สสารที่อยู่รอบตัวเรามีสถานะเป็นของแข็ง ของเหลว หรือแก๊ส อาจเปลี่ยนสถานะได้โดยเพิ่มหรือลดความร้อน การละลายของสารในน้ำทำให้เกิดสารละลายซึ่งมีตัวทำละลายและตัวละลาย การเปลี่ยนแปลงทางเคมีทำให้มีสารใหม่เกิดขึ้น ส่วนการเปลี่ยนแปลงของสารมีทั้งการเปลี่ยนแปลงที่ผันกลับได้และการเปลี่ยนแปลงที่ผันกลับไม่ได้',
    },
    {
      unit: 5,
      term: 2,
      icon: '💧',
      title: 'หน่วยที่ 5: แหล่งน้ำและลมฟ้าอากาศ',
      strand: 'สาระที่ 3 วิทยาศาสตร์โลก และอวกาศ • มาตรฐาน ว 3.2 (กลุ่มที่ 7)',
      hours: 14,
      midCodes: ['ว 3.2 ป.5/1', 'ว 3.2 ป.5/4', 'ว 3.2 ป.5/5'],
      endCodes: ['ว 3.2 ป.5/2', 'ว 3.2 ป.5/3'],
      indicators: [
        { code: 'ว 3.2 ป.5/1', kind: 'mid', text: 'เปรียบเทียบปริมาณน้ำในแต่ละแหล่ง และระบุปริมาณน้ำที่มนุษย์สามารถนำมาใช้ประโยชน์ได้จากข้อมูลที่รวบรวมได้' },
        { code: 'ว 3.2 ป.5/4', kind: 'mid', text: 'เปรียบเทียบกระบวนการเกิดเมฆ หมอก น้ำค้าง และน้ำค้างแข็ง จากแบบจำลอง' },
        { code: 'ว 3.2 ป.5/5', kind: 'mid', text: 'เปรียบเทียบกระบวนการเกิดฝน หิมะ และลูกเห็บ จากข้อมูลที่รวบรวมได้' },
        { code: 'ว 3.2 ป.5/2 (ปลายทาง)', kind: 'end', text: 'ตระหนักถึงคุณค่าของน้ำโดยนำเสนอแนวทางการใช้น้ำอย่างประหยัดและการอนุรักษ์น้ำ' },
        { code: 'ว 3.2 ป.5/3 (ปลายทาง)', kind: 'end', text: 'สร้างแบบจำลองที่อธิบายการหมุนเวียนของน้ำในวัฏจักรน้ำ' },
      ],
      essence:
        'โลกมีน้ำปกคลุมเป็นส่วนใหญ่ แบ่งเป็นแหล่งน้ำผิวดินและใต้ดิน โดยเป็นน้ำเค็มประมาณ 97.5 ส่วน และน้ำจืด 2.5 ส่วน จึงควรใช้น้ำอย่างประหยัดและร่วมกันอนุรักษ์น้ำ ปรากฏการณ์จากการเปลี่ยนสถานะของน้ำ ได้แก่ เมฆ หมอก น้ำค้าง น้ำค้างแข็ง ส่วนฝน หิมะ และลูกเห็บ เป็นหยาดน้ำฟ้า โดยน้ำมีการหมุนเวียนแบบรูปซ้ำเดิมและต่อเนื่องเป็นวัฏจักรน้ำ',
    },
    {
      unit: 6,
      term: 2,
      icon: '🪐',
      title: 'หน่วยที่ 6: ดาวบนท้องฟ้า',
      strand: 'สาระที่ 3 วิทยาศาสตร์โลก และอวกาศ • มาตรฐาน ว 3.1 (กลุ่มที่ 6)',
      hours: 8,
      midCodes: ['ว 3.1 ป.5/1'],
      endCodes: ['ว 3.1 ป.5/2'],
      indicators: [
        { code: 'ว 3.1 ป.5/1', kind: 'mid', text: 'เปรียบเทียบความแตกต่างของดาวเคราะห์และดาวฤกษ์จากแบบจำลอง' },
        { code: 'ว 3.1 ป.5/2 (ปลายทาง)', kind: 'end', text: 'ใช้แผนที่ดาวระบุตำแหน่งและเส้นทางการขึ้นและตกของกลุ่มดาวฤกษ์บนท้องฟ้า และอธิบายแบบรูปเส้นทางการขึ้นและตกของกลุ่มดาวฤกษ์บนท้องฟ้าในรอบปี' },
      ],
      essence:
        'ดาวฤกษ์เป็นดาวที่มีแสงสว่างในตัวเอง มองเห็นเป็นจุดสว่างและมีแสงระยิบระยับ ส่วนดาวเคราะห์ไม่มีแสงสว่างในตัวเอง มองเห็นเป็นแสงนิ่งไม่กะพริบเนื่องจากสะท้อนแสงจากดวงอาทิตย์เข้าสู่ตาเรา กลุ่มดาวฤกษ์แต่ละกลุ่มมีดาวฤกษ์เรียงกันที่ตำแหน่งคงที่ และมีเส้นทางการขึ้นและตกตามเส้นทางเดิมทุกคืน',
    },
    {
      unit: 7,
      term: 2,
      icon: '🌿',
      title: 'หน่วยที่ 7: สิ่งมีชีวิตกับสิ่งแวดล้อม',
      strand: 'สาระที่ 1 วิทยาศาสตร์ชีวภาพ • มาตรฐาน ว 1.1 และ ว 1.3 (กลุ่มที่ 1–2)',
      hours: 18,
      midCodes: ['ว 1.1 ป.5/1', 'ว 1.1 ป.5/3', 'ว 1.3 ป.5/2'],
      endCodes: ['ว 1.1 ป.5/2', 'ว 1.1 ป.5/4', 'ว 1.3 ป.5/1'],
      indicators: [
        { code: 'ว 1.1 ป.5/1', kind: 'mid', text: 'บรรยายโครงสร้างและลักษณะของสิ่งมีชีวิตที่เหมาะสมกับการดำรงชีวิต ซึ่งเป็นผลมาจากการปรับตัวของสิ่งมีชีวิตในแต่ละแหล่งที่อยู่' },
        { code: 'ว 1.1 ป.5/3', kind: 'mid', text: 'เขียนโซ่อาหารและระบุบทบาทหน้าที่ของสิ่งมีชีวิตที่เป็นผู้ผลิตและผู้บริโภคในโซ่อาหาร' },
        { code: 'ว 1.3 ป.5/2', kind: 'mid', text: 'แสดงความอยากรู้อยากเห็นโดยการถามคำถามเกี่ยวกับลักษณะที่คล้ายคลึงกันของตนเองกับพ่อแม่' },
        { code: 'ว 1.1 ป.5/2 (ปลายทาง)', kind: 'end', text: 'อธิบายความสัมพันธ์ระหว่างสิ่งมีชีวิตกับสิ่งมีชีวิตและความสัมพันธ์ระหว่างสิ่งมีชีวิตกับสิ่งไม่มีชีวิตเพื่อประโยชน์ต่อการดำรงชีวิต' },
        { code: 'ว 1.1 ป.5/4 (ปลายทาง)', kind: 'end', text: 'ตระหนักในคุณค่าของสิ่งแวดล้อมที่มีต่อการดำรงชีวิตของสิ่งมีชีวิต โดยมีส่วนร่วมในการดูแลรักษาสิ่งแวดล้อม' },
        { code: 'ว 1.3 ป.5/1 (ปลายทาง)', kind: 'end', text: 'อธิบายลักษณะทางพันธุกรรมที่มีการถ่ายทอดจากพ่อแม่สู่ลูกของพืช สัตว์ และมนุษย์' },
      ],
      essence:
        'สิ่งมีชีวิตเมื่อเจริญเติบโตเต็มที่จะสืบพันธุ์และถ่ายทอดลักษณะทางพันธุกรรมจากพ่อและแม่สู่ลูก สิ่งมีชีวิตทั้งพืชและสัตว์มีการปรับตัวด้านโครงสร้างและลักษณะให้เหมาะสมกับแต่ละแหล่งที่อยู่ มีความสัมพันธ์ซึ่งกันและกันและสัมพันธ์กับสิ่งไม่มีชีวิต รวมถึงบทบาทผู้ผลิตและผู้บริโภคในโซ่อาหาร',
    },
  ];

  function initCurriculum() {
    const grid = document.getElementById('curriculumUnitsGrid');
    const filterBtns = document.querySelectorAll('[data-unit-filter]');
    if (!grid) return;

    function render(filter) {
      const list =
        filter === 'all'
          ? CURRICULUM_UNITS
          : CURRICULUM_UNITS.filter((u) => String(u.term) === String(filter));

      grid.innerHTML = list
        .map((u) => {
          const indHtml =
            u.indicators && u.indicators.length > 0
              ? `<details class="unit-indicators-details">
                  <summary>🎯 ดูคำอธิบายตัวชี้วัดประจำหน่วย (${u.indicators.length} ตัวชี้วัด)</summary>
                  <ul class="indicator-detail-list">
                    ${u.indicators
                      .map(
                        (ind) =>
                          `<li class="${ind.kind === 'end' ? 'is-end-item' : ''}"><strong>${ind.code}:</strong> ${ind.text}</li>`
                      )
                      .join('')}
                  </ul>
                </details>`
              : '';

          return `
        <article class="glass-panel unit-detail-card" id="unit-card-${u.unit}">
          <div class="unit-detail-head">
            <div class="unit-detail-title">
              <span class="planet-icon">${u.icon}</span>
              <div>
                <span class="sem-pill ${u.term === 1 ? 'sem-pill-1' : 'sem-pill-2'}">ภาคเรียนที่ ${u.term} • ${u.hours} ชม.</span>
                <h4>${u.title}</h4>
                <div class="unit-strand-label">${u.strand || ''}</div>
              </div>
            </div>
          </div>
          <div class="unit-codes">
            ${u.midCodes.map((c) => `<span class="code-chip" title="ตัวชี้วัดระหว่างทาง">${c}</span>`).join('')}
            ${u.endCodes.map((c) => `<span class="code-chip is-end" title="ตัวชี้วัดปลายทาง">⭐ ${c} (ปลายทาง)</span>`).join('')}
          </div>
          <p class="unit-essence">${u.essence}</p>
          ${indHtml}
        </article>`;
        })
        .join('');
    }

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        render(btn.dataset.unitFilter);
      });
    });

    // Jump from Section 1 Roadmap cards
    document.querySelectorAll('[data-jump-unit]').forEach((link) => {
      link.addEventListener('click', () => {
        filterBtns.forEach((b) => b.classList.toggle('active', b.dataset.unitFilter === 'all'));
        render('all');
      });
    });

    render('all');
  }

  // =========================================================================
  // 4. RESOURCES, DIRECT PDF DOWNLOADS, QUIZ GAME & VIDEO SLOTS (ส่วนที่ 3)
  // =========================================================================
  const RESOURCES_BY_TERM = {
    1: {
      slidesSubtitle: 'สไลด์การสอนและสื่อมัลติเกม ภาคเรียนที่ 1 (หน่วยที่ 1–4) จากโฟลเดอร์สไลด์การสอน',
      slides: [
        {
          unit: 'หน่วยที่ 2',
          type: 'สไลด์การสอน • PDF',
          title: 'มัลติเกม ตอน ไขแรงปริศนา',
          desc: 'สไลด์การสอนและกิจกรรมมัลติเกมทบทวนเรื่องแรงลัพธ์และแรงเสียดทาน (4.2 MB)',
          fileId: '11V8ZQG9MjeU2QIYEmreiQ4ABii_R66_w',
        },
        {
          unit: 'โฟลเดอร์รวมสไลด์',
          type: 'Google Drive',
          title: 'คลังสไลด์การสอนทั้งหมดของครูนัฐ',
          desc: 'ติดตามสไลด์การสอนเพิ่มเติมที่จะอัปเดตสำหรับหน่วยที่ 1, 3 และ 4 ในโฟลเดอร์นี้',
          folderUrl: CONFIG.DRIVE_SLIDES_FOLDER,
        },
      ],
      subtitle: 'สื่อการสอน แผนการเรียนรู้ และใบงานภาคเรียนที่ 1 (หน่วยที่ 1–4) จาก Google Drive',
      folderUrl: CONFIG.DRIVE_TERM1_FOLDER,
      worksheets: [
        {
          unit: 'เอกสารหลักสูตร',
          type: 'PDF ดาวน์โหลดตรง',
          title: 'คำอธิบายรายวิชาและตัวชี้วัด ป.5 (27 ตัวชี้วัด)',
          desc: 'คำอธิบายรายวิชาและรายละเอียดตัวชี้วัดระหว่างทาง-ปลายทางครบทุกสาระ',
          fileId: '1TLpR_O3AsrMmtCLmOeJUVjjdf5d1P2F7',
        },
        {
          unit: 'เอกสารหลักสูตร',
          type: 'PDF ดาวน์โหลดตรง',
          title: 'โครงสร้างรายวิชาวิทยาศาสตร์ ป.5 (80 ชม.)',
          desc: 'ตารางโครงสร้างรายวิชา สาระสำคัญ และเวลาเรียนครบทั้ง 7 หน่วยการเรียนรู้',
          fileId: '1PNQ_0vrjKDs_WOSvbHmy4blldo7JiUlm',
        },
        {
          unit: 'หน่วยที่ 1',
          type: 'โฟลเดอร์สื่อการสอน',
          title: 'เรียนรู้วิทยาศาสตร์ (กระบวนการทางวิทยาศาสตร์)',
          desc: 'แผนและสื่อประกอบหน่วยที่ 1: กระบวนการและทักษะทางวิทยาศาสตร์',
          folderUrl: CONFIG.DRIVE_TERM1_FOLDER,
        },
        {
          unit: 'หน่วยที่ 2',
          type: 'โฟลเดอร์สื่อการสอน',
          title: 'แรงในชีวิตประจำวัน (แรงลัพธ์ & แรงเสียดทาน)',
          desc: 'เอกสารและสื่อประกอบการเรียนเรื่องแรงลัพธ์และผลของแรงเสียดทาน',
          folderUrl: CONFIG.DRIVE_TERM1_FOLDER,
        },
        {
          unit: 'หน่วยที่ 3',
          type: 'โฟลเดอร์สื่อการสอน',
          title: 'พลังงานเสียง (เสียงสูง-ต่ำ ดัง-ค่อย)',
          desc: 'สื่อประกอบการเรียนเรื่องการได้ยินเสียงผ่านตัวกลางและมลพิษทางเสียง',
          folderUrl: CONFIG.DRIVE_TERM1_FOLDER,
        },
        {
          unit: 'หน่วยที่ 4',
          type: 'โฟลเดอร์สื่อการสอน',
          title: 'การเปลี่ยนแปลงของสสาร',
          desc: 'การเปลี่ยนสถานะ การละลาย การเปลี่ยนแปลงทางเคมี ผันกลับได้-ไม่ได้',
          folderUrl: CONFIG.DRIVE_TERM1_FOLDER,
        },
      ],
      videos: [
        { title: 'วิดีโอหน่วยที่ 1: นักวิทยาศาสตร์น้อย', desc: 'พื้นที่รองรับคลิปสรุปกระบวนการทางวิทยาศาสตร์ (เร็วๆ นี้)' },
        { title: 'วิดีโอหน่วยที่ 2–3: แรงและเสียงน่ารู้', desc: 'พื้นที่รองรับคลิปการทดลองแรงลัพธ์ แรงเสียดทาน และคลื่นเสียง' },
        { title: 'วิดีโอหน่วยที่ 4: การเปลี่ยนแปลงสสาร', desc: 'พื้นที่รองรับคลิปการทดลองเปลี่ยนสถานะและการละลายของสาร' },
      ],
    },
    2: {
      slidesSubtitle: 'สไลด์การสอนประกอบบทเรียน ภาคเรียนที่ 2 (หน่วยที่ 5–7) ครบทั้ง 11 เรื่อง พร้อมเปิดดูตัวอย่างและดาวน์โหลด',
      slides: [
        {
          unit: 'หน่วยที่ 5',
          type: 'สไลด์การสอน • PDF',
          title: 'แหล่งน้ำบนโลก',
          desc: 'สไลด์สรุปสัดส่วนน้ำเค็ม-น้ำจืด แหล่งน้ำผิวดิน-ใต้ดิน และแนวทางการอนุรักษ์น้ำ',
          fileId: '1ZQtBNRN_6YNMhX7-xQ8xRejnbcjL46yl',
        },
        {
          unit: 'หน่วยที่ 5',
          type: 'สไลด์การสอน • PDF',
          title: 'ลมฟ้าอากาศ (เมฆ หมอก น้ำค้าง)',
          desc: 'สไลด์อธิบายกระบวนการเกิดเมฆ หมอก น้ำค้าง และน้ำค้างแข็งจากการเปลี่ยนสถานะของน้ำ',
          fileId: '14zir1pa-nvuUa0pocJlDGA6TXs2Pc800',
        },
        {
          unit: 'หน่วยที่ 5',
          type: 'สไลด์การสอน • PDF',
          title: 'หยาดน้ำฟ้า (ฝน หิมะ ลูกเห็บ)',
          desc: 'สไลด์สรุปความแตกต่างและกระบวนการเกิดหยาดน้ำฟ้าทั้ง 3 ชนิด',
          fileId: '19A7Q7EaI8D5-r6A9qrEn68br2y7Vv9BP',
        },
        {
          unit: 'หน่วยที่ 5',
          type: 'สไลด์การสอน • PDF',
          title: 'The Water Cycle • วัฏจักรน้ำ',
          desc: 'สไลด์ภาพประกอบอธิบายการหมุนเวียนของน้ำในธรรมชาติอย่างต่อเนื่อง',
          fileId: '1S8o6US9aSG5Oe5feA-YXlIdxu3u3ODT3',
        },
        {
          unit: 'หน่วยที่ 6',
          type: 'สไลด์การสอน • PDF',
          title: 'ดาวฤกษ์และดาวเคราะห์',
          desc: 'สไลด์เปรียบเทียบความแตกต่าง แหล่งกำเนิดแสง และลักษณะการมองเห็นดาวฤกษ์กับดาวเคราะห์',
          fileId: '1bgtH9lhYZ0HlfVrLhWFSBqZeCFwbV9K4',
        },
        {
          unit: 'หน่วยที่ 6',
          type: 'สไลด์การสอน • PDF',
          title: 'ตะลุยความลับกลุ่มดาวฤกษ์',
          desc: 'สไลด์สำรวจกลุ่มดาวฤกษ์บนท้องฟ้า รูปร่าง และเส้นทางการขึ้น-ตกในรอบปี',
          fileId: '1U4gHxrM0YDIdoNKxTF646TwDLrIjLQ_T',
        },
        {
          unit: 'หน่วยที่ 6',
          type: 'สไลด์การสอน • PDF',
          title: 'คู่มือนักดูดาววัยจิ๋ว',
          desc: 'คู่มือภาพประกอบสำหรับฝึกใช้แผนที่ดาวและสังเกตท้องฟ้ายามค่ำคืน',
          fileId: '1z276Ed9_a9udSZZq0XO2qGVUfmu5O_qw',
        },
        {
          unit: 'หน่วยที่ 7',
          type: 'สไลด์การสอน • PDF',
          title: 'นักสืบพันธุกรรม',
          desc: 'สไลด์เรียนรู้ลักษณะทางพันธุกรรมและการถ่ายทอดจากพ่อแม่สู่ลูกของพืช สัตว์ และมนุษย์',
          fileId: '1j1789SZLozdyMM6RfKTfEbLL8lPMGjyJ',
        },
        {
          unit: 'หน่วยที่ 7',
          type: 'สไลด์การสอน • PDF',
          title: 'การปรับตัวของสิ่งมีชีวิต',
          desc: 'สไลด์ศึกษาการปรับโครงสร้างและลักษณะของพืชและสัตว์ให้เหมาะสมกับแหล่งที่อยู่',
          fileId: '1bORCFw1ZeIQEecMUu7tRe8ExytOr5KMK',
        },
        {
          unit: 'หน่วยที่ 7',
          type: 'สไลด์การสอน • PDF',
          title: 'ความสัมพันธ์ในระบบนิเวศ',
          desc: 'สไลด์สรุปความสัมพันธ์ระหว่างสิ่งมีชีวิตกับสิ่งมีชีวิต และสิ่งมีชีวิตกับสิ่งไม่มีชีวิต',
          fileId: '13ucNTiAMR0ylNJKTc0oS57l_Dfm6V_sl',
        },
        {
          unit: 'หน่วยที่ 7',
          type: 'สไลด์การสอน • PDF',
          title: 'ห่วงโซ่อาหารและสายใยอาหาร',
          desc: 'สไลด์บทบาทผู้ผลิตและผู้บริโภค และการเขียนแผนภาพโซ่อาหาร-สายใยอาหาร',
          fileId: '1pJSDEjrdovjj4boUej69BGd2QQvvgeOg',
        },
      ],
      subtitle: 'ดาวน์โหลดใบงาน PDF ตรงจาก Google Drive สำหรับภาคเรียนที่ 2 (หน่วยที่ 5–7)',
      folderUrl: CONFIG.DRIVE_TERM2_FOLDER,
      worksheets: [
        {
          unit: 'หน่วยที่ 5',
          type: 'ใบงานคู่ • PDF',
          title: 'ใบงานคู่ หน่วยที่ 5 เรื่อง วัฏจักรน้ำ',
          desc: 'กิจกรรมสร้างแบบจำลองและอธิบายการหมุนเวียนของน้ำในวัฏจักรน้ำ',
          fileId: '1jfB22_IRDA9PGN8NQ4yFUDg6KpHJlTAP',
        },
        {
          unit: 'หน่วยที่ 5',
          type: 'ใบงานเดี่ยว • PDF',
          title: 'ใบงานเดี่ยว หน่วยที่ 5 เรื่อง หยาดน้ำฟ้า',
          desc: 'สรุปกระบวนการเกิดฝน หิมะ ลูกเห็บ และความแตกต่างของเมฆ-หมอก-น้ำค้าง',
          fileId: '16FgCjsgfSQDi9A_5Kyx-T1B-UzsaoBCu',
        },
        {
          unit: 'หน่วยที่ 6',
          type: 'ใบงานเดี่ยว • PDF',
          title: 'ใบงานเดี่ยว หน่วยที่ 6 เรื่อง ดาวฤกษ์ ดาวเคราะห์',
          desc: 'เปรียบเทียบลักษณะแสงและการมองเห็นระหว่างดาวฤกษ์กับดาวเคราะห์',
          fileId: '1KqfVr-HTgps6zW39WRqLh0cgABYTpOz3',
        },
        {
          unit: 'หน่วยที่ 5',
          type: 'เอกสารประกอบ • PDF',
          title: 'ชุดแผนและใบความรู้ หน่วยที่ 5 แหล่งน้ำฯ',
          desc: 'เนื้อหาแหล่งน้ำบนโลก การอนุรักษ์น้ำ เมฆ หมอก และวัฏจักรน้ำ',
          fileId: '1EFur9XV1wFN7-X9Jw21e-MjRUrDlm-VC',
        },
        {
          unit: 'หน่วยที่ 6',
          type: 'เอกสารประกอบ • PDF',
          title: 'ชุดแผนและใบความรู้ หน่วยที่ 6 ดาวบนท้องฟ้า',
          desc: 'เนื้อหาดาวฤกษ์ ดาวเคราะห์ การใช้แผนที่ดาว และกลุ่มดาวฤกษ์',
          fileId: '1yowRcJ5Jk7DsMU0ryUCuhm5osacGgRLp',
        },
        {
          unit: 'หน่วยที่ 7',
          type: 'เอกสารประกอบ • PDF',
          title: 'ชุดแผนและใบความรู้ หน่วยที่ 7 สิ่งมีชีวิตฯ',
          desc: 'ลักษณะทางพันธุกรรม การปรับตัว ความสัมพันธ์ และโซ่อาหาร',
          fileId: '1llrKMmrUcZAj7Kr9X7UBP36nC1_0H8sl',
        },
      ],
      videos: [
        { title: 'วิดีโอหน่วยที่ 5: วัฏจักรน้ำและหยาดน้ำฟ้า', desc: 'พื้นที่รองรับคลิปสรุปเรื่องแหล่งน้ำ เมฆ หมอก ฝน หิมะ ลูกเห็บ' },
        { title: 'วิดีโอหน่วยที่ 6: ท่องจักรวาลและกลุ่มดาว', desc: 'พื้นที่รองรับคลิปสอนดูแผนที่ดาวและแยกดาวฤกษ์-ดาวเคราะห์' },
        { title: 'วิดีโอหน่วยที่ 7: พันธุกรรมและโซ่อาหาร', desc: 'พื้นที่รองรับคลิปสรุปการปรับตัวของสิ่งมีชีวิตและสายใยอาหาร' },
      ],
    },
  };

  const QUIZ_BANK = {
    1: [
      {
        q: 'วัตถุชิ้นหนึ่งอยู่นิ่งกับที่ แสดงว่าแรงลัพธ์ที่กระทำต่อวัตถุนั้นมีค่าเท่าใด?',
        options: ['มีค่าเป็น 0 นิวตัน', 'มีค่ามากกว่า 10 นิวตัน', 'มีค่าติดลบเสมอ', 'ไม่สามารถหาค่าได้'],
        ans: 0,
        explain: 'เมื่อวัตถุอยู่นิ่ง แรงที่กระทำในทิศทางตรงข้ามกันจะหักล้างกันพอดี ทำให้แรงลัพธ์เท่ากับ 0 นิวตัน',
      },
      {
        q: 'แรงเสียดทานมีทิศทางอย่างไรเมื่อเทียบกับทิศทางการเคลื่อนที่ของวัตถุ?',
        options: ['ทิศทางเดียวกัน', 'ทิศทางตั้งฉากกัน', 'ทิศทางตรงข้ามกัน', 'ไม่มีทิศทางแน่นอน'],
        ans: 2,
        explain: 'แรงเสียดทานเป็นแรงต้านการเคลื่อนที่ จึงมีทิศทางตรงข้ามกับทิศทางการเคลื่อนที่ของวัตถุเสมอ',
      },
      {
        q: 'เสียงเคลื่อนที่ผ่านตัวกลางใดได้ดีที่สุด?',
        options: ['สุญญากาศในอวกาศ', 'แก๊ส (อากาศ)', 'ของเหลว (น้ำ)', 'ของแข็ง (เหล็ก/ไม้)'],
        ans: 3,
        explain: 'อนุภาคของของแข็งอยู่ชิดกันมากที่สุด ทำให้เสียงถ่ายทอดการสั่นสะเทือนได้เร็วและดีที่สุด (และเสียงไม่สามารถเดินทางในสุญญากาศได้)',
      },
      {
        q: 'เมื่อนำเกลือแกงละลายลงในน้ำจนได้น้ำเกลือ สิ่งใดทำหน้าที่เป็น "ตัวทำละลาย"?',
        options: ['เกลือแกง', 'น้ำ', 'ทั้งน้ำและเกลือแกง', 'อากาศรอบแก้ว'],
        ans: 1,
        explain: 'น้ำมีปริมาณมากกว่าและมีสถานะเดียวกับสารละลาย (ของเหลว) จึงเป็นตัวทำละลาย ส่วนเกลือแกงเป็นตัวละลาย',
      },
      {
        q: 'ข้อใดคือการเปลี่ยนแปลงทางเคมีที่ "ผันกลับไม่ได้"?',
        options: ['น้ำแข็งหลอมเหลวเป็นน้ำ', 'การเผากระดาษจนกลายเป็นเถ้าถ่าน', 'การต้มน้ำให้เดือดเป็นไอน้ำ', 'การละลายน้ำตาลในน้ำ'],
        ans: 1,
        explain: 'การเผากระดาษเกิดสารใหม่คือเถ้าถ่านและแก๊ส ซึ่งไม่สามารถเปลี่ยนกลับมาเป็นกระดาษแผ่นเดิมได้',
      },
    ],
    2: [
      {
        q: 'หากสมมติให้น้ำบนโลกทั้งหมดมี 100 ส่วน จะเป็นน้ำจืดประมาณกี่ส่วน?',
        options: ['50 ส่วน', '25 ส่วน', '2.5 ส่วน', '97.5 ส่วน'],
        ans: 2,
        explain: 'น้ำบนโลกส่วนใหญ่เป็นน้ำเค็มถึง 97.5 ส่วน และมีน้ำจืดเพียงประมาณ 2.5 ส่วนเท่านั้น เราจึงต้องช่วยกันประหยัดน้ำ',
      },
      {
        q: 'ข้อใดจัดเป็น "หยาดน้ำฟ้า" ทั้งหมด?',
        options: ['เมฆ หมอก น้ำค้าง', 'ฝน หิมะ ลูกเห็บ', 'น้ำค้าง น้ำค้างแข็ง หมอก', 'ไอน้ำ เมฆ ฝน'],
        ans: 1,
        explain: 'หยาดน้ำฟ้าคือน้ำในสถานะต่างๆ ที่ตกลงมาจากฟ้าสู่พื้นดิน ได้แก่ ฝน (ของเหลว) หิมะ และลูกเห็บ (ของแข็ง)',
      },
      {
        q: 'ความแตกต่างสำคัญระหว่าง "ดาวฤกษ์" กับ "ดาวเคราะห์" คือข้อใด?',
        options: [
          'ดาวฤกษ์ไม่มีแสงในตัวเอง ดาวเคราะห์มีแสงในตัวเอง',
          'ดาวฤกษ์มีแสงสว่างในตัวเอง ดาวเคราะห์ไม่มีแสงในตัวเอง',
          'ดาวฤกษ์มีขนาดเล็กกว่าดาวเคราะห์เสมอ',
          'ดาวฤกษ์มองไม่เห็นด้วยตาเปล่า',
        ],
        ans: 1,
        explain: 'ดาวฤกษ์เป็นแหล่งกำเนิดแสงจึงเห็นเป็นแสงระยิบระยับ ส่วนดาวเคราะห์สะท้อนแสงจากดวงอาทิตย์จึงเห็นเป็นแสงนิ่ง',
      },
      {
        q: 'สิ่งมีชีวิตใดทำหน้าที่เป็น "ผู้ผลิต" ในโซ่อาหาร?',
        options: ['ตั๊กแตน', 'กบ', 'ต้นข้าว (พืชสีเขียว)', 'เหยี่ยว'],
        ans: 2,
        explain: 'พืชสีเขียวสามารถสร้างอาหารเองได้ด้วยกระบวนการสังเคราะห์ด้วยแสง จึงเป็นผู้ผลิตในโซ่อาหาร',
      },
      {
        q: 'ลักษณะใดต่อไปนี้เป็น "ลักษณะทางพันธุกรรม" ที่ถ่ายทอดจากพ่อแม่สู่ลูกได้?',
        options: ['รอยแผลเป็นจากการหกล้ม', 'สีผมและลักษณะติ่งหู', 'การพูดภาษาอังกฤษเก่ง', 'ทรงผมที่ตัดจากร้าน'],
        ans: 1,
        explain: 'สีผม สีตา ลักยิ้ม ติ่งหู และลักษณะการห่อลิ้น เป็นลักษณะทางพันธุกรรมที่ถ่ายทอดจากพ่อแม่สู่ลูกได้',
      },
    ],
  };

  function initResourcesAndQuiz() {
    const termTabs = document.querySelectorAll('[data-res-term]');
    const slidesGrid = document.getElementById('slidesGrid');
    const slidesSubtitle = document.getElementById('slidesTermSubtitle');
    const slidesPreviewStage = document.getElementById('slidesPreviewStage');
    const slidesPreviewTitle = document.getElementById('slidesPreviewTitle');
    const slidesPreviewFrame = document.getElementById('slidesPreviewFrame');
    const slidesPreviewDownload = document.getElementById('slidesPreviewDownload');
    const btnExpandSlidePreview = document.getElementById('btnExpandSlidePreview');

    const wsGrid = document.getElementById('worksheetGrid');
    const wsPreviewStage = document.getElementById('worksheetPreviewStage');
    const wsPreviewTitle = document.getElementById('worksheetPreviewTitle');
    const wsPreviewFrame = document.getElementById('worksheetPreviewFrame');
    const wsPreviewDownload = document.getElementById('worksheetPreviewDownload');
    const btnExpandWsPreview = document.getElementById('btnExpandWorksheetPreview');

    const pdfModal = document.getElementById('pdfModal');
    const pdfModalBackdrop = document.getElementById('pdfModalBackdrop');
    const pdfModalClose = document.getElementById('pdfModalClose');
    const pdfModalTitle = document.getElementById('pdfModalTitle');
    const pdfModalFrame = document.getElementById('pdfModalFrame');
    const pdfModalDownload = document.getElementById('pdfModalDownload');
    const pdfModalOpenTab = document.getElementById('pdfModalOpenTab');

    const videoGrid = document.getElementById('videoPlaceholderGrid');
    const subtitle = document.getElementById('resourceTermSubtitle');
    const folderBtn = document.getElementById('resourceDriveFolderBtn');
    const quizBadge = document.getElementById('quizTermBadge');
    const quizBox = document.getElementById('quizContainer');

    let currentTerm = 1;
    let qIndex = 0;
    let score = 0;
    let answered = false;
    let activeSlideItem = null;
    let activeWsItem = null;

    function openPdfModal(item) {
      if (!pdfModal || !item || !item.fileId) return;
      if (pdfModalTitle) pdfModalTitle.textContent = item.title;
      if (pdfModalFrame) pdfModalFrame.src = driveEmbedPreview(item.fileId);
      if (pdfModalDownload) pdfModalDownload.href = drivePdfDownload(item.fileId);
      if (pdfModalOpenTab) pdfModalOpenTab.href = driveFilePreview(item.fileId);
      pdfModal.removeAttribute('hidden');
      document.body.style.overflow = 'hidden';
    }

    function closePdfModal() {
      if (!pdfModal) return;
      pdfModal.setAttribute('hidden', '');
      if (pdfModalFrame) pdfModalFrame.src = 'about:blank';
      document.body.style.overflow = '';
    }

    pdfModalClose?.addEventListener('click', closePdfModal);
    pdfModalBackdrop?.addEventListener('click', closePdfModal);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && pdfModal && !pdfModal.hasAttribute('hidden')) closePdfModal();
    });

    btnExpandSlidePreview?.addEventListener('click', () => openPdfModal(activeSlideItem));
    btnExpandWsPreview?.addEventListener('click', () => openPdfModal(activeWsItem));
    document.querySelectorAll('[data-open-doc]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openPdfModal({
          fileId: btn.dataset.openDoc,
          title: btn.dataset.docTitle || 'เอกสารหลักสูตร PDF',
        });
      });
    });

    function setInlinePreview(kind, item, gridEl) {
      const stage = kind === 'slide' ? slidesPreviewStage : wsPreviewStage;
      const titleEl = kind === 'slide' ? slidesPreviewTitle : wsPreviewTitle;
      const frameEl = kind === 'slide' ? slidesPreviewFrame : wsPreviewFrame;
      const dlEl = kind === 'slide' ? slidesPreviewDownload : wsPreviewDownload;

      if (!item || !item.fileId) {
        if (stage) stage.setAttribute('hidden', '');
        return;
      }

      if (kind === 'slide') activeSlideItem = item;
      else activeWsItem = item;

      if (stage) stage.removeAttribute('hidden');
      if (titleEl) titleEl.textContent = `${item.unit} • ${item.title}`;
      if (frameEl) frameEl.src = driveEmbedPreview(item.fileId);
      if (dlEl) dlEl.href = drivePdfDownload(item.fileId);

      gridEl?.querySelectorAll('.worksheet-card').forEach((card) => {
        card.classList.toggle('is-previewing', card.dataset.fileId === item.fileId);
      });
    }

    function renderInteractiveList(items, kind, gridEl) {
      if (!gridEl) return;
      gridEl.innerHTML = items
        .map((item, idx) => {
          const buttons = item.fileId
            ? `<button type="button" class="btn btn-sm btn-primary" data-preview-idx="${idx}">👁️ ดูตัวอย่าง</button>
               <a href="${drivePdfDownload(item.fileId)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-ghost">⬇️ ดาวน์โหลด</a>`
            : `<a href="${item.folderUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-secondary">📂 เปิดโฟลเดอร์ Drive</a>`;

          return `
            <article class="worksheet-card" data-file-id="${item.fileId || ''}">
              <div>
                <div class="ws-top">
                  <span class="ws-unit">${item.unit}</span>
                  <span class="ws-type">${item.type}</span>
                </div>
                <h4>${item.title}</h4>
                <p>${item.desc}</p>
              </div>
              <div class="ws-actions">${buttons}</div>
            </article>`;
        })
        .join('');

      gridEl.querySelectorAll('[data-preview-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const item = items[Number(btn.dataset.previewIdx)];
          if (!item) return;
          setInlinePreview(kind, item, gridEl);
          const stage = kind === 'slide' ? slidesPreviewStage : wsPreviewStage;
          stage?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });
      });

      const firstPdf = items.find((i) => i.fileId);
      setInlinePreview(kind, firstPdf || null, gridEl);
    }

    function renderResources(term) {
      const data = RESOURCES_BY_TERM[term];
      if (slidesSubtitle) slidesSubtitle.textContent = data.slidesSubtitle;
      renderInteractiveList(data.slides || [], 'slide', slidesGrid);

      if (subtitle) subtitle.textContent = data.subtitle;
      if (folderBtn) folderBtn.href = data.folderUrl;
      renderInteractiveList(data.worksheets || [], 'worksheet', wsGrid);

      if (videoGrid) {
        videoGrid.innerHTML = data.videos
          .map(
            (v) => `
          <div class="video-slot">
            <div class="video-thumb" aria-hidden="true">▶️</div>
            <h4>${v.title}</h4>
            <p>${v.desc}</p>
          </div>`
          )
          .join('');
      }
    }

    function renderQuiz() {
      if (!quizBox) return;
      const questions = QUIZ_BANK[currentTerm];
      if (quizBadge) quizBadge.textContent = `ชุดคำถาม: ภาคเรียนที่ ${currentTerm} (${questions.length} ข้อ)`;

      if (qIndex >= questions.length) {
        const stars = score === questions.length ? '🌟🌟🌟' : score >= 3 ? '⭐⭐' : '⭐';
        const msg =
          score === questions.length
            ? 'สุดยอดนักบินอวกาศ! ตอบถูกครบทุกข้อเลยครับ'
            : score >= 3
            ? 'เยี่ยมมาก! พร้อมลุยภารกิจต่อไปแล้ว'
            : 'ลองทบทวนบทเรียนแล้วมาเล่นใหม่อีกครั้งนะครับ สู้ๆ!';

        quizBox.innerHTML = `
          <div class="quiz-result">
            <div class="stars">${stars}</div>
            <h4>จบภารกิจภาคเรียนที่ ${currentTerm}! คุณได้ ${score} / ${questions.length} คะแนน</h4>
            <p style="color: var(--text-muted); margin: 8px 0 18px;">${msg}</p>
            <button type="button" class="btn btn-primary" id="btnRestartQuiz">🚀 เล่นภารกิจนี้อีกครั้ง</button>
          </div>`;

        document.getElementById('btnRestartQuiz')?.addEventListener('click', () => {
          qIndex = 0;
          score = 0;
          answered = false;
          renderQuiz();
        });
        return;
      }

      const item = questions[qIndex];
      const pct = Math.round(((qIndex + 1) / questions.length) * 100);

      quizBox.innerHTML = `
        <div class="quiz-progress-row">
          <span>🚀 ด่านที่ ${qIndex + 1} จาก ${questions.length}</span>
          <span>⭐ คะแนนสะสม: ${score}</span>
        </div>
        <div class="quiz-bar"><div class="quiz-bar-fill" style="width:${pct}%"></div></div>
        <div class="quiz-question">${qIndex + 1}. ${item.q}</div>
        <div class="quiz-options">
          ${item.options
            .map((opt, idx) => `<button type="button" class="quiz-opt" data-opt="${idx}">${opt}</button>`)
            .join('')}
        </div>
        <div id="quizFeedbackWrap"></div>`;

      quizBox.querySelectorAll('.quiz-opt').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (answered) return;
          answered = true;
          const picked = Number(btn.dataset.opt);
          const isCorrect = picked === item.ans;
          if (isCorrect) score += 1;

          quizBox.querySelectorAll('.quiz-opt').forEach((b, i) => {
            b.disabled = true;
            if (i === item.ans) b.classList.add('correct');
            else if (i === picked && !isCorrect) b.classList.add('wrong');
          });

          const fb = document.getElementById('quizFeedbackWrap');
          if (fb) {
            fb.innerHTML = `
              <div class="quiz-feedback">
                <div>
                  <strong>${isCorrect ? '✅ ถูกต้องครับ!' : '❌ ยังไม่ถูกนะครับ'}</strong>
                  <p style="font-size:0.9rem;color:var(--text-muted);margin-top:4px;">${item.explain}</p>
                </div>
                <button type="button" class="btn btn-sm btn-secondary" id="btnNextQuestion">
                  ${qIndex + 1 < questions.length ? 'ข้อถัดไป →' : 'ดูสรุปคะแนน 🏆'}
                </button>
              </div>`;
            document.getElementById('btnNextQuestion')?.addEventListener('click', () => {
              qIndex += 1;
              answered = false;
              renderQuiz();
            });
          }
        });
      });
    }

    termTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        termTabs.forEach((t) => {
          t.classList.remove('active');
          t.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('active');
        tab.setAttribute('aria-selected', 'true');

        currentTerm = Number(tab.dataset.resTerm);
        qIndex = 0;
        score = 0;
        answered = false;
        renderResources(currentTerm);
        renderQuiz();
      });
    });

    renderResources(currentTerm);
    renderQuiz();
  }

  // =========================================================================
  // 5. SCORE TRACKER (ส่วนที่ 4: เช็กคะแนนแยกภาคเรียน Mobile-Friendly + Sheets)
  // =========================================================================
  function initScoreTracker() {
    const scoreTermTabs = document.querySelectorAll('[data-score-term]');
    const term1Panel = document.getElementById('scoreTerm1Panel');
    const term2Panel = document.getElementById('scoreTerm2Panel');
    const viewPills = document.querySelectorAll('[data-score-view]');
    const webAppView = document.getElementById('scoreWebAppView');
    const mobileView = document.getElementById('scoreMobileView');
    const sheetView = document.getElementById('scoreSheetView');

    // Term 1 Google Sheet auto-embed if TERM1_SHEET_ID is configured
    if (CONFIG.TERM1_SHEET_ID) {
      const t1Wrap = document.getElementById('term1EmbedContainer');
      if (t1Wrap) {
        t1Wrap.innerHTML = `
          <div class="sheet-embed-note">
            <span>💡 เคล็ดลับดูบนมือถือ: เลื่อนซ้าย-ขวาในตาราง หรือเปิดในแอป Google Sheets ได้เลยครับ</span>
          </div>
          <div class="iframe-wrap">
            <iframe title="ตารางคะแนนเก็บวิทยาศาสตร์ ป.5 ภาคเรียนที่ 1"
              src="https://docs.google.com/spreadsheets/d/${CONFIG.TERM1_SHEET_ID}/preview?rm=minimal"
              loading="lazy" allowfullscreen></iframe>
          </div>`;
      }
    }

    scoreTermTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const term = tab.dataset.scoreTerm;
        scoreTermTabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle('active', active);
          t.setAttribute('aria-selected', String(active));
        });
        if (term === '1') {
          term1Panel?.removeAttribute('hidden');
          term2Panel?.setAttribute('hidden', '');
        } else {
          term2Panel?.removeAttribute('hidden');
          term1Panel?.setAttribute('hidden', '');
        }
      });
    });

    viewPills.forEach((pill) => {
      pill.addEventListener('click', () => {
        const view = pill.dataset.scoreView;
        viewPills.forEach((p) => p.classList.toggle('active', p === pill));
        if (view === 'webapp') {
          webAppView?.removeAttribute('hidden');
          mobileView?.setAttribute('hidden', '');
          sheetView?.setAttribute('hidden', '');
        } else if (view === 'mobile') {
          mobileView?.removeAttribute('hidden');
          webAppView?.setAttribute('hidden', '');
          sheetView?.setAttribute('hidden', '');
        } else {
          sheetView?.removeAttribute('hidden');
          webAppView?.setAttribute('hidden', '');
          mobileView?.setAttribute('hidden', '');
        }
      });
    });

    // ---- Term 2 Mobile-Friendly Student Lookup ----
    let scoreData = window.SCORE_DATA || null;
    const updatedText = document.getElementById('scoreUpdatedText');
    const searchInput = document.getElementById('studentSearchInput');
    const clearBtn = document.getElementById('btnClearSearch');
    const classSelect = document.getElementById('studentClassSelect');
    const quickClassRow = document.getElementById('quickClassRow');
    const suggestionsEl = document.getElementById('searchSuggestions');
    const resultEl = document.getElementById('studentScoreResult');
    const syncBtn = document.getElementById('btnSyncLive');

    let allStudents = [];
    let activeKeysByClass = {};

    function formatThaiDate(iso) {
      if (!iso) return '-';
      const d = new Date(iso);
      if (Number.isNaN(d.getTime())) return iso;
      return d.toLocaleString('th-TH', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    }

    function buildIndex() {
      allStudents = [];
      activeKeysByClass = {};
      if (!scoreData || !Array.isArray(scoreData.classes)) return;

      if (updatedText) {
        updatedText.textContent = `เชื่อมข้อมูลจาก Google Sheets • อัปเดตล่าสุด: ${formatThaiDate(scoreData.updatedAt)}`;
      }

      const studentsArr = Array.isArray(scoreData.students) ? scoreData.students : [];
      const classesArr = scoreData.classes;

      if (classSelect) {
        classSelect.innerHTML = `<option value="all">🏫 ทุกห้องเรียน (${classesArr.length} ห้อง • ${studentsArr.length} คน)</option>`;
      }
      if (quickClassRow) {
        quickClassRow.innerHTML = '';
      }

      classesArr.forEach((cls) => {
        const ck = String(cls.id);
        const label = cls.label || `ป.${ck}`;
        const classStudents = studentsArr.filter((st) => String(st.classId) === ck);

        // Detect which assignment keys have at least 1 score in this class
        const activeSet = new Set();
        classStudents.forEach((st) => {
          const sc = st.scores || {};
          Object.keys(sc).forEach((k) => {
            if (sc[k] !== null && sc[k] !== '' && sc[k] !== undefined) activeSet.add(k);
          });
          allStudents.push({ ...st, classKey: ck, classLabel: st.classLabel || label });
        });
        activeKeysByClass[ck] = activeSet;

        if (classSelect) {
          const opt = document.createElement('option');
          opt.value = ck;
          opt.textContent = `🏫 ${label} (${classStudents.length} คน)`;
          classSelect.appendChild(opt);
        }

        if (quickClassRow) {
          const chip = document.createElement('button');
          chip.type = 'button';
          chip.className = 'class-chip';
          chip.textContent = `${label} (${classStudents.length})`;
          chip.addEventListener('click', () => {
            if (classSelect) classSelect.value = ck;
            quickClassRow.querySelectorAll('.class-chip').forEach((c) => c.classList.remove('active'));
            chip.classList.add('active');
            renderSuggestions();
          });
          quickClassRow.appendChild(chip);
        }
      });
    }

    function renderStudentCard(st) {
      if (!resultEl || !scoreData) return;
      const assignments = scoreData.assignments || [];
      const activeSet = activeKeysByClass[st.classKey] || new Set();

      let totalScore = 0;
      let totalMax = 0;
      let doneCount = 0;
      let missCount = 0;

      const byUnit = { 5: [], 6: [], 7: [] };

      assignments.forEach((a) => {
        const val = st.scores ? st.scores[a.key] : null;
        const hasScore = val !== null && val !== '' && val !== undefined;
        const isActive = activeSet.has(a.key);

        let status = 'wait';
        let statusText = 'ยังไม่เริ่ม';
        if (hasScore) {
          const num = Number(val);
          if (!Number.isNaN(num)) totalScore += num;
          doneCount += 1;
          status = 'done';
          statusText = `${val} / ${a.maxScore}`;
        } else if (isActive) {
          missCount += 1;
          status = 'miss';
          statusText = 'ค้างส่ง';
        }
        if (isActive || hasScore) totalMax += Number(a.maxScore || 0);

        if (byUnit[a.unit]) {
          byUnit[a.unit].push({ label: a.label, max: a.maxScore, status, statusText });
        }
      });

      const unitTitles = {
        5: '💧 หน่วยที่ 5: แหล่งน้ำและลมฟ้าอากาศ',
        6: '🪐 หน่วยที่ 6: ดาวบนท้องฟ้า',
        7: '🌿 หน่วยที่ 7: สิ่งมีชีวิตกับสิ่งแวดล้อม',
      };

      resultEl.innerHTML = `
        <div class="glass-panel student-report">
          <div class="report-header">
            <div>
              <h4 class="report-student-name">🧑‍🚀 ${st.name}</h4>
              <div class="report-meta">ห้อง ${st.classLabel} • เลขที่ ${st.no || '-'} • เลขประจำตัว ${st.studentId || '-'}</div>
            </div>
            <span class="badge ${missCount === 0 ? 'badge-cyan' : 'badge-urgent'}">
              ${missCount === 0 ? '✅ ส่งครบทุกชิ้นที่เปิดแล้ว' : `⚠️ ค้างส่ง ${missCount} ชิ้น`}
            </span>
          </div>

          <div class="report-kpi-row">
            <div class="kpi-box">
              <strong>${totalScore} / ${totalMax || 100}</strong>
              <span>คะแนนรวม (งานที่เปิดแล้ว)</span>
            </div>
            <div class="kpi-box">
              <strong style="color:var(--emerald);">${doneCount}</strong>
              <span>ส่งงานแล้ว (ชิ้น)</span>
            </div>
            <div class="kpi-box">
              <strong style="color:${missCount > 0 ? 'var(--rose)' : 'var(--emerald)'};">${missCount}</strong>
              <span>งานค้างส่ง (ชิ้น)</span>
            </div>
          </div>

          <div class="unit-score-grid">
            ${[5, 6, 7]
              .map(
                (u) => `
              <div class="unit-score-card">
                <h5>${unitTitles[u]}</h5>
                <div class="score-item-list">
                  ${(byUnit[u] || [])
                    .map(
                      (item) => `
                    <div class="score-item-row">
                      <span>${item.label} <small style="color:var(--text-dim);">(${item.max})</small></span>
                      <span class="status-pill st-${item.status}">${item.statusText}</span>
                    </div>`
                    )
                    .join('')}
                </div>
              </div>`
              )
              .join('')}
          </div>
        </div>`;

      if (suggestionsEl) suggestionsEl.setAttribute('hidden', '');
    }

    function renderSuggestions() {
      if (!suggestionsEl) return;
      const q = (searchInput?.value || '').trim().toLowerCase();
      const cls = classSelect?.value || 'all';

      if (clearBtn) {
        if (q) clearBtn.removeAttribute('hidden');
        else clearBtn.setAttribute('hidden', '');
      }

      if (!q && cls === 'all') {
        suggestionsEl.setAttribute('hidden', '');
        return;
      }

      const matches = allStudents
        .filter((st) => {
          if (cls !== 'all' && st.classKey !== cls) return false;
          if (!q) return true;
          const hay = `${st.studentId || ''} ${st.name || ''} ${st.no || ''}`.toLowerCase();
          return hay.includes(q);
        })
        .slice(0, 45);

      if (matches.length === 0) {
        suggestionsEl.innerHTML = `<div class="suggestion-row"><span>ไม่พบข้อมูลนักเรียนที่ค้นหา ลองพิมพ์เฉพาะชื่อหรือเลขประจำตัว 5 หลักครับ</span></div>`;
        suggestionsEl.removeAttribute('hidden');
        return;
      }

      suggestionsEl.innerHTML = matches
        .map(
          (st, idx) => `
        <button type="button" class="suggestion-row" data-match-idx="${idx}">
          <span><strong>${st.name}</strong> (เลขที่ ${st.no || '-'})</span>
          <small>${st.classLabel} • ${st.studentId || '-'}</small>
        </button>`
        )
        .join('');
      suggestionsEl.removeAttribute('hidden');

      suggestionsEl.querySelectorAll('[data-match-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const picked = matches[Number(btn.dataset.matchIdx)];
          if (picked) renderStudentCard(picked);
        });
      });

      // Exact studentId match auto-opens card
      if (q.length >= 4 && matches.length === 1) {
        renderStudentCard(matches[0]);
      }
    }

    searchInput?.addEventListener('input', renderSuggestions);
    classSelect?.addEventListener('change', renderSuggestions);
    clearBtn?.addEventListener('click', () => {
      if (searchInput) searchInput.value = '';
      renderSuggestions();
    });

    // Live sync button (fetches fresh data from public Google Sheets per class)
    syncBtn?.addEventListener('click', async () => {
      if (!scoreData || !Array.isArray(scoreData.classes)) return;
      const orig = syncBtn.textContent;
      syncBtn.disabled = true;
      syncBtn.textContent = '⏳ กำลังซิงก์...';

      try {
        const sheetId = CONFIG.TERM2_SHEET_ID;
        const assignments = scoreData.assignments || [];
        const syncedStudents = [];

        await Promise.all(
          scoreData.classes.map(async (cls) => {
            const ck = String(cls.id);
            const url = `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:json&sheet=${encodeURIComponent(ck)}`;
            const res = await fetch(url);
            if (!res.ok) return;
            const txt = await res.text();
            const match = txt.match(/google\.visualization\.Query\.setResponse\(([\s\S]*)\);?/);
            if (!match) return;
            const parsed = JSON.parse(match[1]);
            const rows = parsed?.table?.rows || [];

            rows.forEach((row) => {
              const cells = row.c || [];
              const no = cells[0]?.v ?? '';
              const sid = cells[1]?.f != null ? String(cells[1].f).trim() : (cells[1]?.v != null ? String(cells[1].v).trim() : '');
              const gender = cells[2]?.v != null ? String(cells[2].v).trim() : '';
              const name = cells[3]?.v != null ? String(cells[3].v).trim() : '';
              if (!name || !sid || !/^\d/.test(sid)) return;
              const scores = {};
              assignments.forEach((a) => {
                const cellVal = cells[a.index]?.v;
                scores[a.key] = cellVal !== null && cellVal !== undefined && cellVal !== '' ? cellVal : null;
              });
              syncedStudents.push({
                classId: ck,
                classLabel: cls.label || `ป.${ck}`,
                no,
                studentId: sid,
                gender,
                name,
                scores,
              });
            });
          })
        );

        if (syncedStudents.length > 0) {
          scoreData.students = syncedStudents;
        }
        scoreData.updatedAt = new Date().toISOString();
        buildIndex();
        syncBtn.textContent = '✅ ซิงก์สำเร็จ!';
        setTimeout(() => {
          syncBtn.textContent = orig;
          syncBtn.disabled = false;
        }, 1800);
      } catch (_err) {
        syncBtn.textContent = '⚠️ ใช้ข้อมูลล่าสุดในระบบ';
        setTimeout(() => {
          syncBtn.textContent = orig;
          syncBtn.disabled = false;
        }, 2200);
      }
    });

    buildIndex();
  }

  // =========================================================================
  // BOOTSTRAP
  // =========================================================================
  document.addEventListener('DOMContentLoaded', () => {
    initStarfield();
    initNavigation();
    initCurriculum();
    initResourcesAndQuiz();
    initScoreTracker();
  });
})();
