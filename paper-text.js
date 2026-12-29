// The sample paper of the teacher, word for word. Made from the Word file by a script. Never edit or translate the text.
PREP.paper = {
 "aqua": {
  "title": "Question 1: Development of \"AquaSafe-CPS\" — Aquaculture Water-Quality & Hatchery Safety Cyber-Physical System",
  "intro": [
   "System Description: You are hired as an AI Systems Engineer to design \"AquaSafe-CPS\", an automated water-quality and safety-monitoring prototype for a fish hatchery. An Arduino microcontroller reads water-temperature, pH, dissolved-oxygen, and turbidity sensors while controlling aerators, water valves, feeders, and warning indicators. An overhead camera monitors fish activity and visible signs of distress, while a local Python controller records abnormal readings and equipment events for hatchery staff.",
   "As an AI Systems Engineer, address the following 5 architectural and pipeline design tasks:"
  ],
  "parts": [
   [
    "Part (a): Modular Architecture, Data-Flow Plan & Environment Setup",
    "Design the complete modular architecture and outline a Data-Flow Diagram (DFD) connecting the microcontroller I/O layer, camera-based monitoring module, decision controller, actuator layer, and storage component. Identify two critical non-functional requirements for this hatchery prototype. Explain how venv or conda and Git can isolate dependencies such as opencv-python, ultralytics, and pyserial and keep the development environment reproducible."
   ],
   [
    "Part (b): Computer Vision Pipeline & Detector Selection",
    "Design the image-processing workflow from raw tank-camera frames to detection of fish distress or unwanted objects. Identify the roles of OpenCV and Ultralytics YOLO, and explain when resizing, color-space conversion, and filtering should occur before inference. Why can a trained detector outperform fixed thresholding or contour-based methods when water reflections, bubbles, and changing illumination are present? Explain the impact of incorrect channel order or image scaling."
   ],
   [
    "Part (c): Microcontroller Interfacing & Live Sensor Stream Pipeline",
    "Plan reliable communication between the Arduino water sensors and a Python monitoring service. Specify how pyserial and serial configuration such as baud rate, message format, and timeout should be selected. Describe how smoothing and outlier rejection can prepare pH and dissolved-oxygen readings for anomaly detection. Analyze the runtime consequences of a baud-rate mismatch or a blocking serial read after a loose connection."
   ],
   [
    "Part (d): Multi-Sensor Fusion & Closed-Loop Actuation Design",
    "Design a sensor-fusion controller that combines camera-based fish-distress confidence with water-temperature, pH, oxygen, and turbidity readings to operate aerators, valves, and warning indicators. Explain why combining sensor evidence can reduce false alarms compared with one fixed threshold. Analyze how the controller should synchronize a 20 FPS camera stream with slower serial sensor updates and what can happen when the streams are treated as simultaneous without timestamps."
   ],
   [
    "Part (e): Local Database Logging & Historical Analytics Pipeline",
    "Design a local persistence and reporting pipeline for water readings, fish-distress detections, and actuator events. Explain how sqlite3 and pandas can be used, propose a relational schema for tanks, sensor samples, and incidents, and justify SQLite over separate flat CSV logs. What is the risk to audit history if sensor events are buffered in memory and database commits are delayed before a power interruption?"
   ]
  ]
 },
 "farm": {
  "title": "Question 2: Development of \"FarmAssist-AI\" — Offline Crop Symptom & Field Advisory Assistant",
  "intro": [
   "System Description: You are appointed as Lead AI Solutions Architect & Analyst for an agricultural support network serving remote farming communities with unreliable internet. Your task is to design \"FarmAssist-AI\", an offline-capable assistant where farmers describe crop symptoms through voice recordings or typed field notes and receive ranked guidance from a local crop knowledge catalogue. The AI service must run as a local API, support an interactive agronomist dashboard at multiple field offices, and be packaged as a standalone desktop application.",
   "As an AI Architect and Analyst, address the following 5 architectural and pipeline design tasks:"
  ],
  "parts": [
   [
    "Part (a): Audio & Speech Recognition Pipeline Design",
    "Design the end-to-end speech-to-text pipeline for farmers recording crop symptoms in noisy outdoor environments. Specify how librosa or soundfile and a speech-recognition engine are used, when waveform or spectrogram inspection and Voice Activity Detection (VAD) are needed, and why passing wind noise, nearby conversations, and long silences directly to an ASR model can increase processing time and transcription errors."
   ],
   [
    "Part (b): Agricultural NLP & Semantic Symptom Matching",
    "Design an NLP pipeline that interprets spoken transcripts and typed field notes to match farmer descriptions with crop-disease and pest guidance. Compare an NLTK or spaCy pipeline using tokenization, lemmatization, and TF-IDF with Sentence-Transformers embeddings for semantically similar but differently worded symptoms. Explain the risk of removing important negation terms such as \"no\" or \"not\" during text preprocessing."
   ],
   [
    "Part (c): Decoupled Inference Backend Architecture",
    "Plan a backend architecture that keeps speech-recognition and NLP models separate from the agronomist dashboard. Explain how FastAPI and Pydantic should expose and validate inference endpoints, and describe the request and response payloads conceptually. Why is a local REST API a better design than embedding large AI models inside every dashboard instance when several field offices use the system?"
   ],
   [
    "Part (d): Interactive Agronomist Dashboard & State Architecture",
    "Design an interactive dashboard for agronomists to review audio, edit symptom notes, inspect ranked crop guidance, adjust confidence thresholds, and view historical trends. Compare Streamlit and Gradio for this workflow. Explain how st.session_state should preserve an uploaded recording, edited notes, and threshold selections across reruns, and analyze what fails when this state is not managed."
   ],
   [
    "Part (e): Standalone Packaging & Edge Deployment Strategy",
    "Design a deployment strategy for distributing \"FarmAssist-AI\" as a standalone Windows application to rural field offices. Explain how PyInstaller packages the application, compare --onedir and --onefile for large model weights and DLL dependencies, and describe how sys._MEIPASS is used to locate bundled resources at runtime. Discuss how limited RAM, disk space, and model startup time should influence the packaging choice."
   ]
  ]
 },
 "smart": {
  "title": "Question 1: Development of \"SmartHarvest-CPS\" — Intelligent Greenhouse Monitoring & Crop-Safety Cyber-Physical System)",
  "intro": [
   "System Description: You are hired as an AI Systems Engineer to design \"SmartHarvest-CPS\", an automated monitoring and control prototype for a commercial greenhouse. An Arduino microcontroller reads soil-moisture, temperature, humidity, and light sensors while controlling irrigation pumps, ventilation fans, and warning indicators. A fixed camera monitors plant rows for pest activity and visible leaf damage, while a local Python controller records environmental readings and crop-health events for the greenhouse operator.",
   "As an AI Systems Engineer, address the following 5 architectural and pipeline design tasks:"
  ],
  "parts": [
   [
    "Part (a): Modular Architecture, Data-Flow Plan & Environment Setup",
    "Design the end-to-end modular architecture and outline a Data-Flow Diagram (DFD) connecting the sensor I/O layer, computer vision module, decision controller, actuator layer, and local storage. Identify two important non-functional requirements for this greenhouse prototype, and explain how venv or conda and Git will isolate and manage dependencies such as opencv-python, ultralytics, and pyserial. Explain how modules should communicate through defined interfaces and how the controller should behave if camera input temporarily fails."
   ],
   [
    "Part (b): Computer Vision Pipeline & Detector Selection",
    "Design the image-processing pipeline from greenhouse camera capture to pest or leaf-damage detection. Specify where OpenCV and Ultralytics YOLO are used, when resizing, color-space conversion, or Gaussian filtering should be applied, and why a trained object detector is more suitable than Canny edges or fixed color thresholds when lighting and plant appearance change. Explain the effect of incorrect channel ordering or input scaling on detection results. Also discuss how confidence thresholds and non-maximum suppression affect detections in crowded plant rows."
   ],
   [
    "Part (c): Microcontroller Interfacing & Live Sensor Stream Pipeline",
    "Plan the communication and preprocessing pipeline between the Arduino sensor board and the Python controller. Identify how pyserial settings, including baud rate, data format, and read timeout, support reliable communication. Describe smoothing and outlier-rejection steps before soil-moisture and temperature readings enter an anomaly detector. What failures can occur when baud rates differ or a disconnected serial cable is read without a timeout?"
   ],
   [
    "Part (d): Multi-Sensor Fusion & Closed-Loop Actuation Design",
    "Design a sensor-fusion decision pipeline that combines camera-based pest confidence with soil-moisture, temperature, and humidity readings to control irrigation pumps, fans, and warning indicators. Explain why combining independent sensors is more reliable than using a single threshold or camera-only alert. Analyze how a controller should handle timestamps when the camera runs at 25 FPS but the Arduino sends readings only twice per second."
   ],
   [
    "Part (e): Local Database Logging & Historical Analytics Pipeline",
    "Design a local data-persistence and reporting pipeline for greenhouse readings, detected crop issues, and actuator events. Specify how sqlite3 and pandas can support the prototype, outline suitable relational tables and keys, and explain why SQLite is more reliable than writing unrelated CSV files for every event. What audit information may be lost if database transactions remain uncommitted in memory during a sudden power failure?"
   ]
  ]
 },
 "museum": {
  "title": "Question 2: Development of \"MuseumMate-AI\" — Offline Visitor Question & Collection Guidance Assistant",
  "intro": [
   "System Description: You are appointed as Lead AI Solutions Architect & Analyst for a network of museums where visitor kiosks must continue working during internet outages. Your task is to design \"MuseumMate-AI\", an offline-capable assistant that captures spoken visitor questions, accepts typed questions, and retrieves relevant artifact information from a local collection catalogue. The AI engine must run as a local API service, connect to an interactive guide dashboard, and be distributable as a standalone application for museum workstations.",
   "As an AI Architect and Analyst, address the following 5 architectural and pipeline design tasks:"
  ],
  "parts": [
   [
    "Part (a): Audio & Speech Recognition Pipeline Design",
    "Design an end-to-end speech-to-text pipeline for visitor questions recorded in busy museum galleries. Specify where librosa or soundfile and a speech-recognition engine fit in the workflow, when waveform or spectrogram inspection and Voice Activity Detection (VAD) should be applied, and what happens to transcription accuracy and latency when crowd conversations and long silences are passed directly to the ASR model."
   ],
   [
    "Part (b): NLP & Semantic Artifact-Matching Model Selection",
    "Design an NLP pipeline that interprets both transcribed speech and typed visitor questions to retrieve matching artifacts from the museum catalogue. Compare a classical NLTK or spaCy pipeline with tokenization, lemmatization, and TF-IDF against dense Sentence-Transformers embeddings for matching different phrasings of the same topic. Explain why removing negation words such as \"not\" can reverse the meaning of a visitor query."
   ],
   [
    "Part (c): Decoupled Inference Backend Architecture",
    "Plan a service architecture that separates speech and semantic-search models from the visitor-facing dashboard. Explain how FastAPI and Pydantic can expose and validate local inference endpoints, and describe the request and response data at a conceptual level. Why is a decoupled REST API easier to maintain and scale across several museum kiosks than loading all AI models directly inside each UI script?"
   ],
   [
    "Part (d): Interactive Visitor Dashboard & State Architecture",
    "Design a multi-component museum guide dashboard and compare Streamlit with Gradio for handling audio uploads, typed questions, artifact cards, language controls, and visual collection summaries. Explain when st.session_state should be used with the API and local history store. Describe the workflow error that can occur when a visitor uploads an audio question and changes a language or relevance control without preserving the session state."
   ],
   [
    "Part (e): Standalone Packaging & Edge Deployment Strategy",
    "Design a packaging strategy to distribute \"MuseumMate-AI\" as a standalone Windows application for museum kiosks. Specify how PyInstaller is used, compare --onedir and --onefile when bundling model weights and supporting DLLs, and explain how resource paths should be resolved through sys._MEIPASS. Also discuss how limited workstation RAM and model-loading time affect deployment decisions."
   ]
  ]
 }
};
