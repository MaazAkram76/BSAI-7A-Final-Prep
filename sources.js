// Which lecture file each topic comes from. Shown as small icons.
// Most files are PDF copies in the slides folder, shared with the teachers' permission. The icon opens the first page listed.
(function () {
  const D = id => `https://drive.google.com/file/d/${id}/view`;
  // key: [icon, short name, file name, link]
  const FILES = {
    is: {
      w1: ['slides', 'Week 1', 'IS_Week1_Introduction.pptx', 'slides/is/Week-1.pdf'],
      w2: ['slides', 'Week 2', 'IS-Week2.pptx', 'slides/is/Week-2.pdf'],
      w3: ['slides', 'Week 3', 'IS-Week3.pptx', 'slides/is/Week-3.pdf'],
      w4: ['slides', 'Week 4', 'IS-Week4.pptx', 'slides/is/Week-4.pdf'],
      w5m: ['slides', 'Week 5', 'IS-Week5.pptx', 'slides/is/Week-5-main.pdf'],
      w5: ['slides', 'Week 5–6 extra', 'Week 5 Additiona.pptx', 'slides/is/Week-5.pdf'],
      w7: ['slides', 'Week 7', 'IS-Week7.pptx', 'slides/is/Week-7.pdf'],
      w9: ['slides', 'Week 9', 'IS-Week9.pptx', 'slides/is/Week-9.pdf'],
      w10: ['slides', 'Week 10–12', 'Week 10 11 12.pptx', 'slides/is/Week-10-12.pdf'],
      l1: ['lab', 'Lab 1', 'Lab 1 Manual and task.pdf', 'slides/is/Lab-1.pdf'],
      l2: ['lab', 'Lab 2', 'Lab 2 Manual and Task.pdf', 'slides/is/Lab-2.pdf'],
      l3: ['lab', 'Lab 3', 'Lab_3_NSTISSC_Security_Model (1).pdf', 'slides/is/Lab-3.pdf'],
      l4: ['lab', 'Lab 4', 'Lab_4_Malware.docx', 'slides/is/Lab-4.pdf'],
      l5: ['lab', 'Lab 5', 'Lab_5_Ethical_Hacking.docx', 'slides/is/Lab-5.pdf'],
      l5k: ['lab', 'Lab 5 (two Kali)', 'Lab_5_Ethical_Hacking-Kali-Kali.docx', 'slides/is/Lab-5-two-Kali.pdf'],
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
      l2: ['lab', 'Lab 2', 'PDC_Lab_2_Decomposition_Architecture_Locality_Dr_Danish_Hamid.docx', 'slides/pdc/Lab-2.pdf'],
      l3: ['lab', 'Lab 3', 'PDC_Lab_3_Dependencies_Communication_Synchronization_Dr_Danish_Hamid.docx', 'slides/pdc/Lab-3.pdf'],
      l4: ['lab', 'Lab 4', 'Lab_04_Introduction_to_OpenMP.pdf', 'slides/pdc/Lab-4.pdf'],
      l5: ['lab', 'Lab 5', 'PDC_Week_5_Lab_OpenMP_II.pdf', 'slides/pdc/Lab-5.pdf'],
      l6: ['lab', 'Lab 6', 'Lab06.pdf', 'slides/pdc/Lab-6.pdf'],
      l6z: ['lab', 'Lab 6 code', 'Lab06_Linux_VM.zip', 'slides/pdc/Lab-6-Linux-VM.zip'],
      l7: ['lab', 'Lab 7', 'Lab_07_MPI_Point_to_Point_Communication.pdf', 'slides/pdc/Lab-7.pdf'],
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
      sc: ['slides', 'Scenarios', 'AI Project Design & Development Scenarios.pptx', 'slides/ai/Scenarios.pdf'],
      sg: ['slides', 'Streamlit vs Gradio', 'Streamlit vs Gradio_ Architectures & Use Cases.pptx', 'slides/ai/Streamlit-vs-Gradio.pdf'],
      gr: ['doc', 'Gradio', 'Gradio_Tutorial.docx', 'slides/ai/Gradio.pdf'],
      hc: ['slides', 'HCI', 'Implicit vs Explicit HCI in Ubiquitous Computing - Examples.pptx', 'slides/ai/HCI.pdf'],
      vm: ['slides', 'Vision models', 'Computer Vision Models for Project Design & Prototyping.pdf', 'slides/ai/Vision-models.pdf'],
      am: ['slides', 'Audio models', 'Week 04 - Audio Models for Project Design & Prototyping.pdf', 'slides/ai/Audio-models.pdf'],
      tm: ['slides', 'Text models', 'Text ProcessingModel Selection & Architecture in AI Systems.pptx', 'slides/ai/Text-models.pdf'],
      dl: ['slides', 'Data logging', 'Week 08- Data Logging and Architectures.pptx', 'slides/ai/Data-logging.pdf'],
      dc: ['slides', 'Data cases', 'Data Logging and Architectures (Case-Studies).pptx', 'slides/ai/Data-logging-cases.pdf'],
      fl: ['slides', 'AI failures', 'AI Project Life Cycle_ Failure Scenarios & Troubleshooting.pptx', 'slides/ai/Failures.pdf'],
      l1: ['lab', 'Lab 1', 'LAB01.docx', 'slides/ai/Lab-1.pdf'],
      l2: ['lab', 'Lab 2', 'LAB02.docx', 'slides/ai/Lab-2.pdf'],
      l3: ['lab', 'Lab 3', 'LAB03.docx', 'slides/ai/Lab-3.pdf'],
      l4: ['lab', 'Lab 4', 'aipdd-lab04.docx', 'slides/ai/Lab-4.pdf'],
      l5: ['lab', 'Lab 5', 'Lab 05.docx', 'slides/ai/Lab-5.pdf'],
      l6: ['lab', 'Lab 6', 'Lab 06.docx', 'slides/ai/Lab-6.pdf'],
      l7: ['lab', 'Lab 7', 'Lab_07_Streamlit_Reactive_Dashboards_Step_by_Step_Manual.docx', 'slides/ai/Lab-7.pdf'],
      l8: ['lab', 'Lab 8', 'Week_08_Data_Logging_SQLite_AI_Analytics_Lab_Manual-1.docx', 'slides/ai/Lab-8.pdf'],
      l9: ['lab', 'Lab 9', 'AI316_Lab_Introduction_to_Wokwi_Arduino_Simulation_Manual (1).docx', 'slides/ai/Lab-9.pdf'],
      l10: ['lab', 'Lab 10', 'Lab_10_Microcontroller_Arduino_Ecosystem_AI_Projects.docx', 'slides/ai/Lab-10.pdf'],
      l11: ['lab', 'Lab 11', 'Lab_11_AI_Based_Sensor_Data_Acquisition.docx', 'slides/ai/Lab-11.pdf'],
      l12: ['lab', 'Lab 12', 'Lab_12_Actuation_AI_Controlled_Hardware.docx', 'slides/ai/Lab-12.pdf'],
      l13: ['lab', 'Lab 13', 'Lab_13_Sensor_Fusion_AI_Based_Control.docx', 'slides/ai/Lab-13.pdf'],
      l14: ['lab', 'Lab 14', 'Lab_14_AI_APIs_Deployment_Application_Packaging.docx', 'slides/ai/Lab-14.pdf']
    },
    pe: {
      t1: ['doc', 'Lecture 1', 'Lecture 1 Transformers and Attention.docx', 'slides/pe/Lecture-1.pdf'],
      ta: ['doc', 'Attention', 'Transformer Lecture Attention Explained.docx', 'slides/pe/Attention.pdf'],
      t2: ['doc', 'Lecture 2', 'Lecture 2 Next-Token Prediction and Decoding.docx', 'slides/pe/Lecture-2.pdf'],
      n: ['doc', 'Notes', 'LLM_Architectures_and_Prompt_Engineering_Student_Notes (1).docx', 'slides/pe/Notes.pdf'],
      p3: ['doc', 'Lecture 3', 'Lecture 3 Prompt Engineering.docx', 'slides/pe/Lecture-3.pdf'],
      l1: ['lab', 'Lab 1', 'Lab Manual 1.pdf', 'slides/pe/Lab-1.pdf'],
      l2: ['lab', 'Lab 2', 'Lab Manual 2.pdf', 'slides/pe/Lab-2.pdf'],
      l3: ['lab', 'Lab 3', 'Lab Manual 3.pdf', 'slides/pe/Lab-3.pdf'],
      l4: ['lab', 'Lab 4', 'Lab Manual 4.pdf', 'slides/pe/Lab-4.pdf'],
      l5: ['lab', 'Lab 5', 'Lab Manual 5.pdf', 'slides/pe/Lab-5.pdf'],
      l6: ['lab', 'Lab 6', 'Lab Manual 6.pdf', 'slides/pe/Lab-6.pdf'],
      l7: ['lab', 'Lab 7', 'Lab Manual 7.pdf', 'slides/pe/Lab-7.pdf'],
      l8: ['lab', 'Lab 8', 'Lab Manual 8.pdf', 'slides/pe/Lab-8.pdf'],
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
    is: { what: 'w1:6–12,15–16', terms: 'w2:8 w3:3,5', cube: 'w2:30–36 l3', hist: 'w2:11–25', law: 'w1:24–27 w2:26–29', controls: 'w3:4', threats: 'w3:5–8 w1:17–23', iot: 'w3:9–13', buffer: 'w3:14–18', balance: 'w4:4–12', privacy: 'w4:14–20', tor: 'w4:21–23', crypt: 'w5m:5–10,16–18 w5:10,12', classic: 'w5m:11–15', aes: 'w5m:20–28 w5:3–4', stream: 'w5m:22,29–31', modes: 'w5m:33–38 w5:5–9', hash: 'w5m:7 w7:9', keys: 'w5:12–15', pki: 'w7:15–25', proto: 'w7:27–35', tls: 'w7:36–37', lab1: 'l1:3–6', lab2: 'l2', lab3: 'l3', lab4: 'l4', lab5: 'l5 l5k', recon: 'w9:4–12', cvss: 'w9:14–15 w10:21–22', web: 'w9:16–19 w10:23–24', rsa: 'w10:3–5', dh: 'w10:6', pass: 'w10:7 w5:14–15', cbc: 'w10:8–10', net: 'w10:11–16', fw: 'w10:17–20', ddos: 'w10:25–27', risk: 'w10:28–31', people: 'w10:32–34', sign: 'w7:5–13', labids: 'l6', labcrypto: 'l7', labrsa: 'l8', labecc: 'l9', labfw: 'l10', labauth: 'l11', labpki: 'l12' },
    pdc: { coll: 'mpi:3–31', rules: 'mpi:4–5,22,41', part: 'mpi:13–16', reduce: 'mpi:24–30', matvec: 'mpi:33–35', halo: 'mpi:36–40', cuda: 'c1:3–26', index: 'c1:9–14,24,33', timing: 'c1:16,27–32 c2:44–45', memory: 'c2:3–10', access: 'c2:11–19', warp: 'c2:20–27', matmul: 'c2:28–43', tensor: 'c3:2–8,19–28', precision: 'c3:9–18,29–31', lab2: 'l2', lab3: 'l3', lab4: 'l4', lab5: 'l5', lab6: 'l6 l6z', lab7: 'l7', labmpi1: 'l9:1–2', labmpi2: 'l9:2–3', labmpi3: 'l9:3–5', labcuda1: 'l10', labcuda2: 'l11 l11b', labcuda3: 'l11b:3 l12:3–4' },
    ai: { board: 'ab:2–10 hw:2–5', pins: 'hw:6–9 ab:5–14', serial: 'l10 hw:10–11', data: 'l11', act: 'l12 hw:12', loop: 'l12 sys:3', fusion: 'l13', design: 'act sys:2–9', wire: 'hw:9,12 ab:5–6,14', ui: 'gr sg:2–8 sc:2–5,8–10', hci: 'hc:3–11', arch: 'sc:6–7,10', models: 'vm:2–11 am:2–10 tm:2–11', store: 'dl:3–14 dc:2–5', fail: 'fl:2–12', scen: 'act sys:2–9', api: 'l14', pack: 'l14', lab1: 'l1', lab2: 'l2', lab3: 'l3', lab4: 'l4', lab5: 'l5', lab6: 'l6', lab9: 'l9', lab10: 'l10', labui: 'l7', labdb: 'l8', labdaq: 'l10 l11', labact: 'l12', labfus: 'l13', labapi: 'l14' },
    pe: { trans: 't1:1–5,8–12 ta:1–3,6', attn: 't1:5–8 ta:3–5', arch: 'n:1–5 t2:5–6', decode: 't2:2,4,6–8', prompt: 'p3 n:5–7', cot: 'n:7–9 p3:3–4', pretrain: 't2:5 o', sft: 'o', rlhf: 'o', react: 'n p3 l14', struct: 'n l14', llmapi: 'l12', embed: 'l13', rag: 'l13', advrag: 'o', agents: 'o l11:5', tune: 'o', eval: 'o p3', safe: 'o p3', lab1: 'l1', lab2: 'l2', lab3: 'l3', lab4: 'l4', lab5: 'l5', lab6: 'l6', lab7: 'l7', lab8: 'l8', lab9: 'l8', lab10: 'l10', lab11: 'l11', lab12: 'l12', lab13: 'l13', lab14: 'l14' },
    pak: { write: 'o', eco: 'e:2–8', inst: 'e:9–14', cpec: 'c:2–10', fp: 'f:2–12', neigh: 'o', wot: 'w:2–9', geo: 'o', rights: 'o', edu: 'o', media: 'o', sdg: 'o' }
  };
  // Files that no lesson uses. They get their own row of buttons on the subject page: [theory row, lab row].
  // Each file: [icon, short name, file name, link]
  const MORE = {
    pdc: { theory: ['Before mids slides¦Mids se pehle ki slides', [
      ['slides', 'Week 1', 'Week 1: Foundations, processor and ILP', 'slides/pdc/Week-1.pdf'],
      ['slides', 'Week 2', 'Week 2: Decomposition, architectures and memory', 'slides/pdc/Week-2.pdf'],
      ['slides', 'Week 3', 'Week 3: Dependencies, communication and synchronization', 'slides/pdc/Week-3.pdf'],
      ['slides', 'Week 4', 'Week 4: Introduction to OpenMP', 'slides/pdc/Week-4.pdf'],
      ['slides', 'Week 5', 'Week 5: OpenMP II', 'slides/pdc/Week-5.pdf'],
      ['slides', 'Week 7', 'Week 7: Clusters and MPI', 'slides/pdc/Week-7.pdf']]] },
    ai: { theory: ['Before mids slides¦Mids se pehle ki slides', [
      ['slides', 'Foundations', 'Week 1: Foundations of AI Engineering', 'slides/ai/Week-1-Foundations.pdf'],
      ['slides', 'Ubicomp', 'Week 1: Intro to Ubicomp and Context-Aware Systems', 'slides/ai/Week-1-Ubicom.pdf'],
      ['slides', 'Requirements', 'Week 2: AI System Requirements', 'slides/ai/Week-2-Requirements.html'],
      ['slides', 'System design', 'Week 2: AI System Design and Architecture', 'slides/ai/Week-2-System-Design.html'],
      ['slides', 'CV prototypes', 'Week 3: Prototyping CV Models', 'slides/ai/Week-3-CV-Models.html']]],
      lab: ['Extra lab guide¦Lab ki extra guide', [['doc', 'Wokwi guide', 'Arduino and Wokwi Project Ideas and A-to-Z Guide', 'slides/ai/Wokwi-Guide.pdf']]] },
    pe: { theory: ['Before mids notes¦Mids se pehle ke notes', [
      ['doc', 'Language models', 'Lecture 1: What Is a Language Model?', 'slides/pe/Language-Models.pdf'],
      ['doc', 'LSTM', 'Training and Testing an LSTM Encoder-Decoder', 'slides/pe/LSTM-Encoder-Decoder.pdf'],
      ['doc', 'Context vector, BPE', 'Context Vector, Semantic Similarity and Byte Pair Encoding', 'slides/pe/Context-Vector-and-BPE.pdf'],
      ['doc', 'RNN to Transformer', 'From RNN to Transformer: Board Notes', 'slides/pe/RNN-to-Transformer.pdf']]] },
    pak: { theory: ['Before mids slides¦Mids se pehle ki slides', [
      ['slides', 'Islamic arc', 'India’s Islamic Evolutionary Arc', 'slides/pak/Islamic-Evolutionary-Arc.pdf'],
      ['slides', 'Muslims in South Asia', 'Muslims in South Asia (1600–1927)', 'slides/pak/Muslims-in-South-Asia.pdf'],
      ['slides', 'Minority to nation', 'From Minority to Nationhood (1857–1947)', 'slides/pak/Minority-to-Nation.pdf'],
      ['slides', 'Geography', 'Geography of Pakistan', 'slides/pak/Geography.pdf'],
      ['slides', 'Culture', 'Socio-Cultural Diversity in Pakistan', 'slides/pak/Socio-Cultural-Diversity.pdf'],
      ['slides', '1947–1969', 'Political and Economic Developments 1947–1969', 'slides/pak/Pakistan-1947-1969.pdf'],
      ['slides', '1971–1977', 'Political and Economic Developments 1971–1977', 'slides/pak/Pakistan-1971-1977.pdf'],
      ['slides', '1977–1999', 'Pakistan 1977–1999', 'slides/pak/Pakistan-1977-1999.pdf'],
      ['slides', '1999–2008', 'Political and Economic Developments 1999–2008', 'slides/pak/Pakistan-1999-2008.pdf'],
      ['slides', '1971–2018', 'Pakistan’s Pendulum of Power 1971–2018', 'slides/pak/Pendulum-of-Power.pdf']]] }
  };
  const ICON = {
    slides: '<path d="M3 4h18v12H3zM12 16v4M8 20h8M7 12l3-3 2 2 4-4"/>',
    doc: '<path d="M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6"/>',
    lab: '<path d="M9 3h6M10 3v6l-5 10a1.4 1.4 0 0 0 1.3 2h11.4a1.4 1.4 0 0 0 1.3-2L14 9V3M7.5 15h9"/>',
    outline: '<path d="M5 4h14v17H5zM9 2h6v4H9zM8 11h1M12 11h4M8 16h1M12 16h4"/>'
  };
  const chip = ([icon, name, file, url], at) => { const say = K.esc(`${file}${at ? ', ' + at.replace(/,/g, ', ') : ''}`); return `<a class="src-i" href="${url}${at && url.endsWith('.pdf') ? '#page=' + parseInt(at) : ''}" target="_blank" rel="noopener" title="${say}" aria-label="${say}"><svg viewBox="0 0 24 24" aria-hidden="true">${ICON[icon]}</svg><span>${name}</span>${at ? `<b>${at.replace(/,/g, ', ')}</b>` : ''}</a>`; };
  window.SRC = {
    FILES, FROM, MORE,
    more: (s, lab, T) => { const m = (MORE[s] || {})[lab ? 'lab' : 'theory']; return m ? `<p class="lab">${T(K.b(m[0]))}</p><div class="srcs">${m[1].map(f => chip(f)).join('')}</div>` : ''; },
    topic: (s, t) => { const f = FROM[s] && FROM[s][t]; return f ? `<div class="srcs">${f.split(' ').map(x => { const [k, at] = x.split(':'); return chip(FILES[s][k], at); }).join('')}</div>` : ''; },
    // Every file that at least one topic uses. Lab manuals show in the lab section, everything else in theory.
    subject: (s, lab, ids) => { const used = new Set(Object.entries(FROM[s] || {}).filter(([t]) => !ids || ids.includes(t)).map(x => x[1]).join(' ').split(' ').map(x => x.split(':')[0])); return Object.entries(FILES[s] || {}).filter(([k, f]) => used.has(k) && (f[0] === 'lab') === !!lab).map(([, f]) => chip(f)).join(''); }
  };
})();
