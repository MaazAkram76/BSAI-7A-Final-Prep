// Which lecture file each topic comes from. Shown as small icons.
// Links open the teacher's own file in Google Drive or Classroom, so only people with access can open it.
(function () {
  const D = id => `https://drive.google.com/file/d/${id}/view`, C = id => `https://classroom.google.com/c/ODg0MjEzMTI5MjQ2/a/${id}/details`;
  // key: [icon, short name, file name, link]
  const FILES = {
    is: {
      w5: ['slides', 'Week 5', 'Week 5 Additiona.pptx', D('1xK8zR0nPUAZaKBa-2stEPEyxI5hCDia-')],
      w7: ['slides', 'Week 7', 'IS-Week7.pptx', D('1zFT-PULSM80H6ngt36rmLLv6Gi1Zq3Nr')],
      w9: ['slides', 'Week 9', 'IS-Week9.pptx', D('1kgKSDO8zqny80QzrVBh0nq66gL5RrVQV')],
      w10: ['slides', 'Week 10–12', 'Week 10 11 12.pptx', D('17rD1VQU17VC9wqOSDaL4tZ39j_IepHUZ')],
      l6: ['lab', 'Lab 6', 'Lab_6_IDS_IPS.docx', C('ODI2ODA1MTExNDkw')],
      l7: ['lab', 'Lab 7', 'Lab_7_Cryptography_Fundamentals.docx', D('16KnMGrfOqYlwijtFNnW5c1vSVCGeBoFC')],
      l8: ['lab', 'Lab 8', 'Lab_8_RSA_Algorithm.docx', C('OTAwMzkzODEzNjAx')],
      l9: ['lab', 'Lab 9', 'Lab_9_Elliptic_Curve_Cryptography.docx', D('1fVSle80jeAOpUEMEOlIqp_hDfTktFZ8i')],
      l10: ['lab', 'Lab 10', 'Lab_10_Firewalls.docx', C('OTAyMDUwNDkzNzYz')],
      l11: ['lab', 'Lab 11', 'Lab_11_Authentication_Access_Control.docx', C('OTAyMDQ4ODUxNTUz')],
      l12: ['lab', 'Lab 12', 'Lab_12_Public_Key_Infrastructure.docx', C('OTAyMDUwNjM2NzMw')]
    },
    pdc: {
      mpi: ['slides', 'MPI II', 'PDC_MPI_II_Collectives_Decomposition.pptx', D('1hS8ApLokkAsDgWN2NX8LCdpyvJsGBU0q')],
      c1: ['slides', 'CUDA I', 'PDC_Week__CUDA_10_Fundamentals.pptx', D('1_JkX52OGw7jSaIjCCh6ygTcukWtreWLS')],
      c2: ['slides', 'CUDA II', 'PDC_Week_11_CUDA_II.pptx', D('1NfS0pWmQ1KCRDZcAKxezz8hOkz-tjHoH')],
      c3: ['slides', 'CUDA III', 'PDC_WEEK14_CUDA_III.pptx', D('1aEmd308UGVlvk-vFM54mgEwmk8hnZIYU')],
      l9: ['lab', 'MPI lab', 'PDC__09_MPI_II_Lab.pdf', D('1z2B6l6dzxcAbuTlezmqS-VPul5-efD6b')],
      l10: ['lab', 'CUDA I lab', 'PDC_CUDA_I_Lab10.pdf', D('1kXGWuY5RAfkSHKLQmAgfbDqtdmAL9luC')],
      l11: ['lab', '2D arrays lab', 'PDC_Lab11_CUDA_II_2D_Arrays.pdf', D('1ZE2IV5VTVPoWLD2va-BUr5ChY__NzuLD')],
      l11b: ['lab', 'Matrix lab', 'PDC_CUDA_Lab_11_CUDA_Cores_Matrix_Operations_BW.pdf', D('1NsHYao9X_Cm8IeheajzmKmYCLvm3Z1QF')],
      l12: ['lab', 'CUDA memory lab', 'PDC_CUDA_III.pdf', D('1IBR-3SXyhH7NLfpVBdp3CmzfOKgM6vr8')]
    },
    ai: {
      ab: ['slides', 'Arduino Basics', 'Arduino-Basics.pptx', D('1BwWSjjIcR5s-N1oRaBfqLdG9phuzLqY2')],
      hw: ['slides', 'Hardware', 'Arduino & Hardware Interfaces for AI Systems.pptx', D('1dzsIhjgEsNlw2IHqZa0lwbv7PFF5CXj1')],
      sys: ['slides', 'AI + Arduino', 'AI + Arduino System Architecture.pptx', D('1ZyA29QPof0v_DaLQufnK_Q__MUk8x91o')],
      act: ['doc', 'Class activity', 'AI316_Arduino_Integration_Class_Activity.docx', D('1bJvnb2oe8pjHnrxOclB6TNkC5MQ-KH0t')],
      l7: ['lab', 'Lab 7', 'Lab_07_Streamlit_Reactive_Dashboards_Step_by_Step_Manual.docx', D('1AKaHfMJ9djJ52RVWmhWC6O6zn5mhmd55')],
      l8: ['lab', 'Lab 8', 'Week_08_Data_Logging_SQLite_AI_Analytics_Lab_Manual-1.docx', D('1tWjA2vMSsSyCd4XoAU6f31-IW5aMrnT_')],
      l10: ['lab', 'Lab 10', 'Lab_10_Microcontroller_Arduino_Ecosystem_AI_Projects.docx', D('1sUSlMkwZ0ZEl5eeIm56Hd5AsUmWrUKgD')],
      l11: ['lab', 'Lab 11', 'Lab_11_AI_Based_Sensor_Data_Acquisition.docx', D('14VcmnZuLvDptyjdo05IhHLbupfyF_zHQ')],
      l12: ['lab', 'Lab 12', 'Lab_12_Actuation_AI_Controlled_Hardware.docx', D('1-BaQcgqJeMoTXb1c7v8xlo4wn9yc9J2T')],
      l13: ['lab', 'Lab 13', 'Lab_13_Sensor_Fusion_AI_Based_Control.docx', D('1YeAgzQLJ47p1FmVDt8VKrgSVM7uotIHc')],
      l14: ['lab', 'Lab 14', 'Lab_14_AI_APIs_Deployment_Application_Packaging.docx', D('17wj6KjTUXhZVoO_wFMZxVP2jyM922aDN')]
    },
    pe: {
      n: ['doc', 'Notes', 'LLM_Architectures_and_Prompt_Engineering_Student_Notes (1).docx', D('1nUnyPoaqch7INdny_WEYahRmVfDcro1q')],
      p3: ['doc', 'Lecture 3', 'Lecture 3 Prompt Engineering.docx', D('1grP0nYIE-js6K3HCkAh6x-TGxxH6kF2E')],
      l10: ['lab', 'Lab 10', 'Lab Manual 10 Transformer_Encoder_Decoder.pdf', D('1qfKXx1ay_DFI47ynJ4O1Cttt-9wptQ0a')],
      l11: ['lab', 'Lab 11', 'Lab Manual 11 Prompt_Engineering_Basic.pdf', D('1oNQKGBWZAJNNgpK4DwTEbkOskeBruDRH')],
      l12: ['lab', 'Lab 12', 'Lab Manual 12 Build_chatbot_using_llm_apis.pdf', D('1csswuYaRdJVWBdmhBsJ7rpY1UsAiLK95')],
      l13: ['lab', 'Lab 13', 'Lab Manual 13 Building a Domain-Specific Chatbot with RAG.pdf', D('1z_0wqRtxxanNV6ULZnmhSHbpPr2S64Pe')],
      l14: ['lab', 'Lab 14', 'Lab Manual 14 Prompt Techniques.pdf', D('1oKuoDdvrxElxS52OdlHfN1cCD8vJihj7')],
      o: ['outline', 'Outline', 'Prompt_Engineering_and_LLMs_Course & Lab_Outline (1).docx', D('1mgJX0CIJVb36Jwbd0wFqXN50aDaCtGgd')]
    },
    pak: {
      e: ['slides', 'Economy', 'Pakistan Economy and State Institutions pptx.pptx', D('1-TauTKkqKd6uVo1BQFuIZzP51U-DxJVL')],
      c: ['slides', 'CPEC', 'CPEC_and_Its_Significance_HU115.pptx', D('1eXTWmY7iGpAY61LlT2CiKgE0t7Pjkx1G')],
      f: ['slides', 'Foreign Policy', 'Foreign_Policy_of_Pakistan.pptx', D('1v-4VTMoCeFHgB63RDwe33Q7HwTdTWuyI')],
      w: ['slides', 'War on Terror', 'War_on_Terror_and_Role_of_Pakistan.pptx', D('1EN2vhAcJ3mKP2lZVtzWtQbjd-iMTPpXI')],
      o: ['outline', 'Outline', '2. Updated Pakistan studies HU-115-29 Jan 2026.docx', D('1LWckt2HclT3Hnbq0iYLpPUWIBV6b_nnR')]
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
  const chip = ([icon, name, file, url], at) => { const say = K.esc(`${file}${at ? ', ' + at.replace(/,/g, ', ') : ''}`); return `<a class="src-i" href="${url}" target="_blank" rel="noopener" title="${say}" aria-label="${say}"><svg viewBox="0 0 24 24" aria-hidden="true">${ICON[icon]}</svg><span>${name}</span>${at ? `<b>${at.replace(/,/g, ', ')}</b>` : ''}</a>`; };
  window.SRC = {
    FILES, FROM,
    topic: (s, t) => { const f = FROM[s] && FROM[s][t]; return f ? `<div class="srcs">${f.split(' ').map(x => { const [k, at] = x.split(':'); return chip(FILES[s][k], at); }).join('')}</div>` : ''; },
    // Every file that at least one topic uses
    subject: s => { const used = new Set(Object.values(FROM[s] || {}).join(' ').split(' ').map(x => x.split(':')[0])); return Object.entries(FILES[s] || {}).filter(([k]) => used.has(k)).map(([, f]) => chip(f)).join(''); }
  };
})();
