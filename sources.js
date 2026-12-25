// Which lecture file each topic comes from. Shown as small icons.
// Most files are PDF copies in the slides folder, shared with the teachers' permission. The icon opens the first page listed.
(function () {
  const D = id => `https://drive.google.com/file/d/${id}/view`;
  // key: [icon, short name, file name, link]
  const FILES = {
    is: {
      w5: ['slides', 'Week 5', 'Week 5 Additiona.pptx', 'slides/is/Week-5.pdf'],
      w7: ['slides', 'Week 7', 'IS-Week7.pptx', 'slides/is/Week-7.pdf'],
      w9: ['slides', 'Week 9', 'IS-Week9.pptx', 'slides/is/Week-9.pdf'],
      w10: ['slides', 'Week 10–12', 'Week 10 11 12.pptx', 'slides/is/Week-10-12.pdf'],
      l6: ['lab', 'Lab 6', 'Lab_6_IDS_IPS.docx', 'slides/is/Lab-6.pdf'],
      l7: ['lab', 'Lab 7', 'Lab_7_Cryptography_Fundamentals.docx', 'slides/is/Lab-7.pdf'],
      l8: ['lab', 'Lab 8', 'Lab_8_RSA_Algorithm.docx', 'slides/is/Lab-8.pdf'],
      l9: ['lab', 'Lab 9', 'Lab_9_Elliptic_Curve_Cryptography.docx', 'slides/is/Lab-9.pdf'],
      l10: ['lab', 'Lab 10', 'Lab_10_Firewalls.docx', 'slides/is/Lab-10.pdf'],
      l11: ['lab', 'Lab 11', 'Lab_11_Authentication_Access_Control.docx', 'slides/is/Lab-11.pdf'],
      l12: ['lab', 'Lab 12', 'Lab_12_Public_Key_Infrastructure.docx', 'slides/is/Lab-12.pdf']
    },
    pdc: {
      mpi: ['slides', 'MPI II', 'PDC_MPI_II_Collectives_Decomposition.pptx', 'slides/pdc/MPI-II.pdf'],
      c1: ['slides', 'CUDA I', 'PDC_Week__CUDA_10_Fundamentals.pptx', 'slides/pdc/CUDA-I.pdf'],
      c2: ['slides', 'CUDA II', 'PDC_Week_11_CUDA_II.pptx', 'slides/pdc/CUDA-II.pdf'],
      c3: ['slides', 'CUDA III', 'PDC_WEEK14_CUDA_III.pptx', 'slides/pdc/CUDA-III.pdf'],
      l9: ['lab', 'MPI lab', 'PDC__09_MPI_II_Lab.pdf', 'slides/pdc/MPI-lab.pdf'],
      l10: ['lab', 'CUDA I lab', 'PDC_CUDA_I_Lab10.pdf', 'slides/pdc/CUDA-I-lab.pdf'],
      l11: ['lab', '2D arrays lab', 'PDC_Lab11_CUDA_II_2D_Arrays.pdf', 'slides/pdc/2D-arrays-lab.pdf'],
      l11b: ['lab', 'Matrix lab', 'PDC_CUDA_Lab_11_CUDA_Cores_Matrix_Operations_BW.pdf', 'slides/pdc/Matrix-lab.pdf'],
      l12: ['lab', 'CUDA memory lab', 'PDC_CUDA_III.pdf', 'slides/pdc/CUDA-memory-lab.pdf']
    },
    ai: {
      ab: ['slides', 'Arduino Basics', 'Arduino-Basics.pptx', D('1BwWSjjIcR5s-N1oRaBfqLdG9phuzLqY2')],
      hw: ['slides', 'Hardware', 'Arduino & Hardware Interfaces for AI Systems.pptx', 'slides/ai/Hardware.pdf'],
      sys: ['slides', 'AI + Arduino', 'AI + Arduino System Architecture.pptx', 'slides/ai/AI-and-Arduino.pdf'],
      act: ['doc', 'Class activity', 'AI316_Arduino_Integration_Class_Activity.docx', 'slides/ai/Class-activity.pdf'],
      l7: ['lab', 'Lab 7', 'Lab_07_Streamlit_Reactive_Dashboards_Step_by_Step_Manual.docx', 'slides/ai/Lab-7.pdf'],
      l8: ['lab', 'Lab 8', 'Week_08_Data_Logging_SQLite_AI_Analytics_Lab_Manual-1.docx', 'slides/ai/Lab-8.pdf'],
      l10: ['lab', 'Lab 10', 'Lab_10_Microcontroller_Arduino_Ecosystem_AI_Projects.docx', 'slides/ai/Lab-10.pdf'],
      l11: ['lab', 'Lab 11', 'Lab_11_AI_Based_Sensor_Data_Acquisition.docx', 'slides/ai/Lab-11.pdf'],
      l12: ['lab', 'Lab 12', 'Lab_12_Actuation_AI_Controlled_Hardware.docx', 'slides/ai/Lab-12.pdf'],
      l13: ['lab', 'Lab 13', 'Lab_13_Sensor_Fusion_AI_Based_Control.docx', 'slides/ai/Lab-13.pdf'],
      l14: ['lab', 'Lab 14', 'Lab_14_AI_APIs_Deployment_Application_Packaging.docx', 'slides/ai/Lab-14.pdf']
    },
    pe: {
      n: ['doc', 'Notes', 'LLM_Architectures_and_Prompt_Engineering_Student_Notes (1).docx', 'slides/pe/Notes.pdf'],
      p3: ['doc', 'Lecture 3', 'Lecture 3 Prompt Engineering.docx', 'slides/pe/Lecture-3.pdf'],
      l10: ['lab', 'Lab 10', 'Lab Manual 10 Transformer_Encoder_Decoder.pdf', 'slides/pe/Lab-10.pdf'],
      l11: ['lab', 'Lab 11', 'Lab Manual 11 Prompt_Engineering_Basic.pdf', 'slides/pe/Lab-11.pdf'],
      l12: ['lab', 'Lab 12', 'Lab Manual 12 Build_chatbot_using_llm_apis.pdf', 'slides/pe/Lab-12.pdf'],
      l13: ['lab', 'Lab 13', 'Lab Manual 13 Building a Domain-Specific Chatbot with RAG.pdf', 'slides/pe/Lab-13.pdf'],
      l14: ['lab', 'Lab 14', 'Lab Manual 14 Prompt Techniques.pdf', 'slides/pe/Lab-14.pdf'],
      o: ['outline', 'Outline', 'Prompt_Engineering_and_LLMs_Course & Lab_Outline (1).docx', 'slides/pe/Outline.pdf']
    },
    pak: {
      e: ['slides', 'Economy', 'Pakistan Economy and State Institutions pptx.pptx', 'slides/pak/Economy.pdf'],
      c: ['slides', 'CPEC', 'CPEC_and_Its_Significance_HU115.pptx', 'slides/pak/CPEC.pdf'],
      f: ['slides', 'Foreign Policy', 'Foreign_Policy_of_Pakistan.pptx', 'slides/pak/Foreign-Policy.pdf'],
      w: ['slides', 'War on Terror', 'War_on_Terror_and_Role_of_Pakistan.pptx', 'slides/pak/War-on-Terror.pdf'],
      o: ['outline', 'Outline', '2. Updated Pakistan studies HU-115-29 Jan 2026.docx', 'slides/pak/Outline.pdf']
    }
  };
  // topic: "file:pages file:pages"
  const FROM = {
    is: { recon: 'w9:4–12', cvss: 'w9:14–15 w10:21–22', web: 'w9:16–19 w10:23–24', rsa: 'w10:3–5', dh: 'w10:6', pass: 'w10:7 w5:14–15', cbc: 'w10:8–10', net: 'w10:11–16', fw: 'w10:17–20', ddos: 'w10:25–27', risk: 'w10:28–31', people: 'w10:32–34', sign: 'w7:5–13', labids: 'l6', labcrypto: 'l7', labrsa: 'l8', labecc: 'l9', labfw: 'l10', labauth: 'l11', labpki: 'l12' },
    pdc: { coll: 'mpi:3–31', rules: 'mpi:4–5,22,41', part: 'mpi:13–16', reduce: 'mpi:24–30', matvec: 'mpi:33–35', halo: 'mpi:36–40', cuda: 'c1:3–26', index: 'c1:9–14,24,33', timing: 'c1:16,27–32 c2:44–45', memory: 'c2:3–10', access: 'c2:11–19', warp: 'c2:20–27', matmul: 'c2:28–43', tensor: 'c3:2–8,19–28', precision: 'c3:9–18,29–31', labmpi1: 'l9:1–2', labmpi2: 'l9:2–3', labmpi3: 'l9:3–5', labcuda1: 'l10', labcuda2: 'l11 l11b', labcuda3: 'l11b:3 l12:3–4' },
    ai: { board: 'ab:2–10 hw:2–5', pins: 'hw:6–9 ab:5–14', serial: 'l10 hw:10–11', data: 'l11', act: 'l12 hw:12', loop: 'l12 sys:3', fusion: 'l13', design: 'act sys:2–9', api: 'l14', pack: 'l14', labui: 'l7', labdb: 'l8', labdaq: 'l10 l11', labact: 'l12', labfus: 'l13', labapi: 'l14' },
    pe: { react: 'n p3 l14', struct: 'n l14', llmapi: 'l12', embed: 'l13', rag: 'l13', advrag: 'o', agents: 'o l11:5', tune: 'o', eval: 'o p3', safe: 'o p3', lab10: 'l10', lab11: 'l11', lab12: 'l12', lab13: 'l13', lab14: 'l14' },
    pak: { write: 'o', eco: 'e:2–8', inst: 'e:9–14', cpec: 'c:2–10', fp: 'f:2–12', neigh: 'o', wot: 'w:2–9', geo: 'o', rights: 'o', edu: 'o', media: 'o', sdg: 'o' }
  };
  const ICON = {
    slides: '<path d="M3 4h18v12H3zM12 16v4M8 20h8M7 12l3-3 2 2 4-4"/>',
    doc: '<path d="M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6"/>',
    lab: '<path d="M9 3h6M10 3v6l-5 10a1.4 1.4 0 0 0 1.3 2h11.4a1.4 1.4 0 0 0 1.3-2L14 9V3M7.5 15h9"/>',
    outline: '<path d="M5 4h14v17H5zM9 2h6v4H9zM8 11h1M12 11h4M8 16h1M12 16h4"/>'
  };
  const chip = ([icon, name, file, url], at) => { const say = K.esc(`${file}${at ? ', ' + at.replace(/,/g, ', ') : ''}`); return `<a class="src-i" href="${url}${at && url.endsWith('.pdf') ? '#page=' + parseInt(at) : ''}" target="_blank" rel="noopener" title="${say}" aria-label="${say}"><svg viewBox="0 0 24 24" aria-hidden="true">${ICON[icon]}</svg><span>${name}</span>${at ? `<b>${at.replace(/,/g, ', ')}</b>` : ''}</a>`; };
  window.SRC = {
    FILES, FROM,
    topic: (s, t) => { const f = FROM[s] && FROM[s][t]; return f ? `<div class="srcs">${f.split(' ').map(x => { const [k, at] = x.split(':'); return chip(FILES[s][k], at); }).join('')}</div>` : ''; },
    // Every file that at least one topic uses. Lab manuals show in the lab section, everything else in theory.
    subject: (s, lab) => { const used = new Set(Object.values(FROM[s] || {}).join(' ').split(' ').map(x => x.split(':')[0])); return Object.entries(FILES[s] || {}).filter(([k, f]) => used.has(k) && (f[0] === 'lab') === !!lab).map(([, f]) => chip(f)).join(''); }
  };
})();
