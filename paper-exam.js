// AIPDD lab exam: the professor's exam rules, and for each of the ten skills a pipeline, the key functions and pseudocode.
(function () {
  const { b, ps, li, tb, h2, h3, stp, flow, esc } = K, { s, L } = PREP.aip;
  const pre = t => `<pre class="soft" lang="en">${esc(t)}</pre>`, wrap = t => `<pre class="soft" lang="en">${esc(t)}</pre>`;
  // id: [part, name, pipeline boxes, [function, its job][], pseudocode for story 1, what changes in story 2]
  const P = {
    arch: ['1a', 'Architecture and setup¦Architecture aur setup', ['*Sensors + camera', 'Arduino + OpenCV/YOLO', 'Python controller', '+Pumps, valves, lights', 'SQLite database'],
      [['cv2.VideoCapture()', 'opens the camera¦camera kholta hai'], ['YOLO()', 'loads the trained model¦trained model load karta hai'], ['serial.Serial()', 'opens the USB cable to the Arduino¦Arduino ki USB cable kholta hai'], ['sqlite3.connect()', 'opens the database file¦database file kholta hai'], ['python -m venv env', 'makes a separate folder for the libraries¦libraries ka alag folder banata hai'], ['pip freeze > requirements.txt', 'saves the library versions¦library versions save karta hai'], ['git commit', 'saves this version of the code¦code ka yeh version save karta hai']],
      `LIBRARIES: opencv-python, ultralytics, pyserial, sqlite3
START
  open the camera with cv2.VideoCapture()
  open the Arduino with serial.Serial()
  open the database with sqlite3.connect()
  load the model with YOLO()
  REPEAT until the user stops
    read the newest sensor values
    read one picture from the camera
    IF the camera fails THEN
      use only the sensors and turn the warning light ON
    ELSE
      ask YOLO if a fish looks sick
    decide which machine must run
    send the order to the Arduino
    save the values and the order in the database
  close the camera, the cable and the database
END`, 'fish → plant, sick fish → pest or damaged leaf, aerator → water pump', `ARCHITECTURE

[Water sensors]                [Tank camera]
      | signals                      | pictures
      v                              v
[Sensor I/O module]            [Vision module]
 Arduino + pyserial             OpenCV + YOLO
      | clean values                 | problem + confidence
      +--------------+---------------+
                     v
           [Decision controller]
                  Python
                     |
      +--------------+---------------+
      | commands                     | every event
      v                              v
[Actuator module]              [Storage module]
 Arduino + relays               SQLite + pandas`],
    vision: ['1b', 'Camera and YOLO¦Camera aur YOLO', ['*Camera picture', 'Resize', 'Gaussian blur', 'BGR to RGB', 'YOLO', 'Confidence + NMS', '+Result'],
      [['cap.read()', 'takes one picture¦ek picture leta hai'], ['cv2.resize()', 'changes the size¦size badalta hai'], ['cv2.GaussianBlur()', 'removes small dots¦chhote daane hatata hai'], ['cv2.cvtColor()', 'changes the colour order¦colours ki tarteeb badalta hai'], ['YOLO("best.pt")', 'loads the trained model¦trained model load karta hai'], ['model(picture, conf=0.5, iou=0.6)', 'finds objects. conf = how sure, iou = limit for double boxes¦cheezein dhoondta hai. conf = kitna yaqeen, iou = double boxes ki limit']],
      `LIBRARIES: cv2 (opencv-python), ultralytics
START
  load the model with YOLO("best.pt")
  open the camera with cv2.VideoCapture()
  REPEAT for every picture
    read the picture with cap.read()
    IF there is no picture THEN report "camera failed" and try again
    make it 640 x 640 with cv2.resize(), keep the shape
    remove small dots with cv2.GaussianBlur()
    IF the model needs RGB THEN change BGR to RGB with cv2.cvtColor()
    give the picture to the model: conf = 0.5, iou = 0.6
    FOR each box that the model found
      save the name, the place and the confidence
    send the highest confidence to the controller
END`, 'sick fish → insect or damaged leaf'],
    stream: ['1c', 'Arduino to Python¦Arduino se Python', ['*Sensors', 'Arduino', 'USB serial', 'Read + check line', 'Remove bad values', 'Smooth', '+Clean value + time'],
      [['Serial.begin(115200)', 'Arduino: sets the speed¦Arduino: speed set karta hai'], ['analogRead()', 'Arduino: reads a sensor¦Arduino: sensor parhta hai'], ['Serial.println()', 'Arduino: sends one line¦Arduino: ek line bhejta hai'], ['serial.Serial("COM3", 115200, timeout=1)', 'Python: opens the cable, waits 1 second at most¦Python: cable kholta hai, zyada se zyada 1 second intezar'], ['readline()', 'Python: reads one line¦Python: ek line parhta hai'], ['statistics.median()', 'gives the middle value¦darmiyani value deta hai'], ['time.time()', 'gives the time now¦abhi ka waqt deta hai']],
      `LIBRARIES: pyserial (serial), statistics, time

ARDUINO
  set the speed with Serial.begin(115200)
  REPEAT two times per second
    read the sensors with analogRead()
    send one line with Serial.println(), for example "T=26.4;PH=7.1;DO=5.8"

PYTHON
  open the cable: serial.Serial("COM3", 115200, timeout=1)
  REPEAT
    read one line with readline()
    IF the line is empty THEN count it as "no data"
      IF there is no data 5 times THEN turn the warning ON and connect again
    ELSE IF a part of the line is missing THEN throw it away
    ELSE
      add the time with time.time()
      IF pH is not between 0 and 14 THEN throw the value away
      keep the last 5 good values
      clean value = statistics.median() of these 5 values
      send the clean value and its time to the controller`, 'pH and oxygen → soil water and temperature. Impossible value: a temperature of 200'],
    fuse: ['1d', 'Camera and sensors decide together¦Camera aur sensors mil kar faisla', ['*Camera result + time', '*Sensor values + time', 'Match by time', 'Risk score', 'Decision', '+Machine ON or OFF', 'Sensor checks it'],
      [['time.time()', 'gives the time now¦abhi ka waqt deta hai'], ['collections.deque(maxlen=50)', 'keeps only the newest values¦sirf nayi values rakhta hai'], ['abs(t1 - t2)', 'gives the time between two values¦do values ke beech ka waqt deta hai'], ['ser.write()', 'sends the order to the Arduino¦Arduino ko order bhejta hai'], ['digitalWrite()', 'Arduino: turns the machine on or off¦Arduino: machine on ya off karta hai']],
      `LIBRARIES: time, collections (deque), pyserial (serial)
START
  REPEAT
    take the newest camera result and its time
    find the sensor value with the nearest time
    IF the sensor value is too old THEN
      turn the warning ON and go to the safe mode
    ELSE
      make every danger a number from 0 to 1
      risk = 0.4 x camera + 0.4 x low oxygen + 0.2 x temperature
      IF oxygen is very low THEN aerator ON at once
      ELSE IF risk is 0.5 or more THEN aerator ON
      ELSE IF risk is 0.3 or less THEN aerator OFF
      ELSE change nothing
    send the order with ser.write()
    check after some time: did the oxygen go up?
    IF not THEN call a person
END`, 'low oxygen → dry soil, aerator → irrigation pump. The camera gives 25 pictures per second, the Arduino 2 values per second'],
    store: ['1e', 'Database and reports¦Database aur reports', ['*Sensor values + events', 'INSERT', 'Commit', 'SQLite file', 'pandas', '+Chart and report'],
      [['sqlite3.connect("farm.db")', 'opens the database file¦database file kholta hai'], ['execute("CREATE TABLE …")', 'makes a table¦table banata hai'], ['execute("INSERT … VALUES (?, ?)")', 'adds one row¦ek row dalta hai'], ['commit()', 'saves it on the disk¦disk par save karta hai'], ['pandas.read_sql_query()', 'reads rows into a pandas table¦rows ko pandas table mein parhta hai'], ['groupby().mean()', 'gives the average for each group¦har group ka average deta hai']],
      `LIBRARIES: sqlite3, pandas

TABLES
  tanks     (tank_id PRIMARY KEY, name)
  samples   (id PRIMARY KEY, tank_id -> tanks, time, sensor, value)
  incidents (id PRIMARY KEY, tank_id -> tanks, time, type, confidence, action)

SAVE
  open the database with sqlite3.connect()
  make the tables if they do not exist
  FOR each new sensor value
    add a row with INSERT
    commit() after a few seconds
  FOR each incident or machine order
    add a row with INSERT
    commit() at once, so a power cut cannot delete it

REPORT
  read the last 7 days with pandas.read_sql_query()
  calculate the average for each day with groupby().mean()
  draw a line chart`, 'tanks → zones, samples → readings, incidents → detections and actions'],
    speech: ['2a', 'Voice to text¦Awaaz se text', ['*Microphone: question.wav', 'librosa: 16,000 Hz, mono', 'Filter: cut below 80 Hz', '+Silero VAD: keep speech only', 'Whisper: speech to text', 'User checks the text'],
      [['librosa.load("question.wav", sr=16000, mono=True)', 'loads the sound in the form that Whisper needs¦awaaz us shakal mein load karta hai jo Whisper ko chahiye'], ['get_speech_timestamps(sound, vad_model)', 'Silero VAD: gives the start and end of each part with speech¦Silero VAD: har baat wale hisse ka shuru aur aakhir deta hai'], ['pipeline("automatic-speech-recognition", model="openai/whisper-tiny.en")', 'loads Whisper, as in Lab 4¦Whisper load karta hai, jaise Lab 4 mein'], ['soundfile.write("clean.wav", speech, 16000)', 'saves the cleaned sound¦saaf awaaz save karta hai'], ['load_silero_vad()', 'loads the VAD model¦VAD model load karta hai'], ['scipy.signal.butter(), sosfilt()', 'make and use the filter for low noise¦neeche ke shor ka filter banate aur chalate hain'], ['librosa.stft()', 'calculates the spectrogram (only for testing)¦spectrogram banata hai (sirf testing ke liye)']],
      `LIBRARIES: librosa, soundfile, scipy, silero-vad, transformers (Whisper)
START
  load Silero VAD with load_silero_vad()
  load Whisper with pipeline("automatic-speech-recognition", model="openai/whisper-tiny.en")
  record while the button is pressed, save question.wav
  sound = librosa.load("question.wav", sr=16000, mono=True)
  remove everything below 80 Hz with a scipy filter
  parts = get_speech_timestamps(sound, vad_model)
  IF there are no parts THEN
    say "I heard no speech, please record again"
  ELSE
    speech = join only these parts
    save it with soundfile.write("clean.wav", speech, 16000)
    text = whisper("clean.wav")["text"]
    show the text, the user can correct it
    send the text to the search
END`, 'farmer → visitor, wind → crowd noise'],
    match: ['2b', 'Search by meaning¦Matlab se search', ['*User text', 'Clean, keep "not"', 'all-MiniLM-L6-v2: text to numbers', 'Cosine similarity', '+Best 3 answers'],
      [['nltk.word_tokenize()', 'cuts the text into words¦text ko alfaaz mein kaatta hai'], ['spacy.load("en_core_web_sm")', 'loads a tool that finds the basic form of words¦tool load karta hai jo lafz ki bunyadi shakal dhoondta hai'], ['TfidfVectorizer().fit_transform()', 'turns words into numbers¦alfaaz ko numbers banata hai'], ['SentenceTransformer("all-MiniLM-L6-v2")', 'loads the meaning model¦matlab wala model load karta hai'], ['model.encode()', 'turns a sentence into numbers¦jumle ko numbers banata hai'], ['cosine_similarity(), util.cos_sim()', 'say how similar two texts are. The first is for TF-IDF, the second for the transformer¦batate hain do texts kitne milte hain. Pehla TF-IDF ke liye, doosra transformer ke liye']],
      `LIBRARIES: spacy (or nltk), scikit-learn, sentence-transformers

ONCE, BEFORE USE
  load the model with SentenceTransformer() from the computer
  turn every disease in the catalogue into numbers with model.encode()
  save these numbers

FOR EACH QUESTION
  take the text and make it clean
  keep the words "no" and "not"
  turn the text into numbers with model.encode()
  find the best 3 entries with util.semantic_search()
  IF the best score is below 0.4 THEN
    say "not sure" and ask the user for more details
  ELSE
    show the 3 entries with their scores

SIMPLE WAY, TO COMPARE
  tokenize, lemmatize, then TfidfVectorizer() and cosine_similarity()
  this finds only the same words, not the same meaning`, 'disease → museum object (artifact), farmer → visitor'],
    api: ['2c', 'Local API¦Local API', ['*Dashboard', 'POST /match (JSON)', 'Pydantic checks', 'Model', '+JSON answer', 'Dashboard shows it'],
      [['FastAPI()', 'makes the service¦service banata hai'], ['class Request(BaseModel)', 'Pydantic: says which data is allowed¦Pydantic: batata hai kaun sa data allowed hai'], ['Field(min_length=3)', 'gives a rule for one value¦ek value ka rule deta hai'], ['@app.post("/match")', 'gives the function an address¦function ko address deta hai'], ['uvicorn.run()', 'starts the service¦service start karta hai'], ['requests.post()', 'dashboard: sends the question¦dashboard: sawal bhejta hai']],
      `LIBRARIES: fastapi, pydantic, uvicorn, requests

SERVICE (one computer in the office)
  make the service with FastAPI()
  load the speech model and the search model ONE time at the start
  REQUEST has:  text (at least 3 letters), top_k (1 to 10), min_score (0 to 1)
  RESPONSE has: a list of results, each with a title and a score

  WHEN a request comes to POST /match
    Pydantic checks the data
    IF the data is wrong THEN answer with error 422
    ELSE search the catalogue and send back the list

  WHEN a request comes to POST /transcribe
    check the sound file, run the speech model, send back the text

  start the service with uvicorn.run()

DASHBOARD (every other computer)
  send the text with requests.post()
  IF there is no answer THEN show "service not available"
  ELSE show the results`, 'field offices → kiosks, catalogue of diseases → catalogue of artifacts', `ARCHITECTURE

[Dashboard 1]                  [Dashboard 2]
      ^                              ^
      | question / answer (JSON)     |
      +--------------+---------------+
                     v
           [FastAPI + Pydantic]
     /transcribe    /match    /health
                     ^
                     | checked data / result
      +--------------+---------------+
      v                              v
[Speech model]                 [Search model]
 Whisper                        Sentence-Transformers
                                     ^
                                     | read
                                     v
                        [Catalogue]     [SQLite history]`],
    dash: ['2d', 'Dashboard¦Dashboard', ['*Upload voice', 'Edit text', 'Set threshold', 'Call API', '+Ranked results', 'History chart'],
      [['st.file_uploader()', 'the user gives a file¦user file deta hai'], ['st.audio()', 'plays the sound¦awaaz chalata hai'], ['st.text_area()', 'a box for editing text¦text badalne ka box'], ['st.slider()', 'a slider for the threshold¦threshold ka slider'], ['st.session_state', 'remembers values after each click¦har click ke baad values yaad rakhta hai'], ['st.dataframe(), st.line_chart()', 'show a table and a chart¦table aur chart dikhate hain']],
      `LIBRARIES: streamlit, requests, pandas
START (Streamlit runs this from the top after EVERY click)
  IF "notes" is not in st.session_state THEN
    put empty values for audio, notes, threshold and results
  file = st.file_uploader()
  IF there is a new file THEN
    save it in st.session_state
    get its text from the API and save it as notes
  play the sound with st.audio()
  let the expert edit the notes with st.text_area()
  let the expert set the threshold with st.slider()
  IF the button "Search" is pressed THEN
    send the notes to the API with requests.post()
    save the results in st.session_state
  show the results above the threshold with st.dataframe()
  show the old cases with st.line_chart()
END`, 'agronomist → museum guide, symptom notes → visitor question'],
    pack: ['2e', 'Make the Windows app¦Windows app banao', ['*app.py + models', 'PyInstaller', '--onedir folder', 'Test on a clean PC', 'Installer or ZIP', '+Office computer'],
      [['pyinstaller --onedir app.py', 'makes a folder with the .exe¦.exe wala folder banata hai'], ['--add-data "models;models"', 'puts the model files inside¦model files andar dalta hai'], ['--onefile', 'makes one big .exe that unpacks at every start¦ek bara .exe banata hai jo har start par khulta hai'], ['sys._MEIPASS', 'the folder of the packed files¦packed files ka folder'], ['getattr(sys, "_MEIPASS", ".")', 'uses this folder, or the normal one while you test¦yeh folder use karta hai, ya test karte waqt normal folder'], ['os.path.join()', 'puts folder and file name together¦folder aur file ka naam jorta hai']],
      `LIBRARIES AND TOOLS: pyinstaller, sys, os

BUILD (on my computer)
  make a clean venv and install only the needed libraries
  run: pyinstaller --onedir --add-data "models;models" app.py
  test the folder on a Windows PC without Python and without internet
  put the folder in an installer or a ZIP file

FIND A FILE (inside the program)
  IF sys._MEIPASS exists THEN base folder = sys._MEIPASS
  ELSE base folder = the normal project folder
  full path = os.path.join(base folder, "models", file name)

START THE APP
  show "Loading, please wait"
  IF the computer has little RAM THEN load the small model
  ELSE load the normal model
  open the dashboard

CHOICE: --onedir, because big models then start faster`, 'field office → museum kiosk, agronomist app → visitor app']
  };
  // 2b compares two pipelines, so it gets two diagrams and two pseudocodes
  P.match.two = [['Pipeline 1: TF-IDF¦Pipeline 1: TF-IDF', PREP.aip.tfidf, `LIBRARIES: spacy, scikit-learn
START
  load spaCy with spacy.load("en_core_web_sm")
  FOR each disease text AND the text of the farmer
    cut the text into words (tokenize)
    change each word to its basic form (lemmatize)
    delete small words, but keep "no" and "not"
  vectorizer = TfidfVectorizer()
  disease numbers = vectorizer.fit_transform(disease texts)
  farmer numbers = vectorizer.transform(farmer text)
  scores = cosine_similarity(farmer numbers, disease numbers)
  show the 3 diseases with the highest scores
END`], ['Pipeline 2: Transformer (Sentence-Transformers)¦Pipeline 2: Transformer (Sentence-Transformers)', PREP.aip.transformer, `LIBRARIES: sentence-transformers
START
  model = SentenceTransformer("all-MiniLM-L6-v2")
  disease numbers = model.encode(disease texts)
  farmer numbers = model.encode(full sentence of the farmer)
  scores = util.cos_sim(farmer numbers, disease numbers)
  IF the highest score is below 0.4 THEN
    say "not sure" and ask for more details
  ELSE
    show the 3 diseases with the highest scores
END`]];
  const card = ([, , boxes, fn, code, swap, typed], two) => (two ? two.map(([n, pic, c]) => h3(n) + pic() + pre(c)).join('') : typed ? ps('Draw the architecture diagram from above. No time to draw? Type it like this:¦Oopar wala architecture diagram banao. Draw karne ka waqt nahi? Isay aise type karo:') + pre(typed).replace(' class="soft"', '') : flow(boxes, 'Your diagram. The arrows show where the data goes.¦Tumhara diagram. Arrows dikhate hain data kahan jata hai.')) +
    h3('Libraries and key functions¦Libraries aur key functions') + tb(['Write this¦Yeh likho', 'What it does¦Yeh kya karta hai'], fn.map(([f, w]) => [`<code>${esc(f)}</code>`, w])) +
    (two ? '' : h3('Pseudocode to type¦Type karne ka pseudocode') + pre(code)) +
    `<p><b>${b('For the second story, change these words:¦Doosri kahani ke liye yeh alfaaz badlo:')}</b> <span lang="en">${swap}</span></p>`;
  UR.add({ 'Type this in the exam': 'Exam mein yeh type karo' });
  for (const id in P) {
    const t = s.topics.find(t => t.id === id);
    t.easy = t.easy.replace(/<\/section>$/, () => `<h2>Type this in the exam</h2>${ps('Your professor wants pseudocode, not a full program. Learn the order of the steps and the names of the functions. The words around them can be your own.¦Professor ko pseudocode chahiye, poora program nahi. Steps ki tarteeb aur functions ke naam yaad karo. Baaki alfaaz tumhare apne ho sakte hain.')}${card(P[id], P[id].two)}</section>`);
  }

  const mock = (name, story, parts) => `<details class="item"><summary>${name}</summary><div lang="en"><p>${story}</p><ol type="a">${parts.map(([q, id]) => `<li><p>${q}<br><a href="#aip-${id}">Check with ${P[id][0]}</a></p></li>`).join('')}</ol></div></details>`;
  s.topics.unshift({
    id: 'exam', title: b('The exam: rules, time and what to type¦Exam: rules, waqt aur kya type karna hai'), say: b('Your professor’s rules, a plan for 80 minutes, and two new stories for practice.¦Professor ke rules, 80 minute ka plan, aur practice ke liye do nayi kahaniyan.'),
    html: h2('The rules of your professor¦Professor ke rules') +
      tb(['The rule¦Rule', 'What it means for you¦Tumhare liye matlab'], [
        ['2 groups, 2 papers, 4 scenarios in total¦2 groups, 2 papers, kul 4 scenarios', 'Each paper has 2 scenarios. A scenario is a story with a system to design.¦Har paper mein 2 scenarios hain. Scenario ek kahani hai jis ka system design karna hai.'],
        ['2 of the 4 scenarios are exactly like the ones discussed¦4 mein se 2 scenarios bilkul discuss kiye hue jaise hain', 'The other 2 can be new. You do not know which ones you get. So learn all ten skills.¦Baaki 2 naye ho sakte hain. Pata nahi tumhein kaun se milenge. Is liye das ki das skills seekho.'],
        ['No complete programs¦Poore programs nahi', 'Write pseudocode: the steps in simple English.¦Pseudocode likho: steps aasan English mein.'],
        ['Include important libraries and key functions¦Zaroori libraries aur key functions likho', 'Write real names, for example cv2.resize().¦Asli naam likho, misaal cv2.resize().'],
        ['Draw proper pipelines and diagrams with clear arrows¦Saaf arrows ke saath pipelines aur diagrams banao', 'Start every part with a row of boxes and arrows.¦Har part boxes aur arrows ki line se shuru karo.'],
        ['2:00 PM to 5:00 PM, 1 hour 20 minutes for each group¦2:00 se 5:00 baje, har group ke liye 1 ghanta 20 minute', 'You have 80 minutes. Ask if your group is first or second.¦Tumhare paas 80 minute hain. Poocho tumhara group pehla hai ya doosra.'],
        ['Everything is done on a computer¦Sab kuch computer par', 'Practise typing and drawing on a computer, not on paper.¦Computer par type aur draw karne ki practice karo, paper par nahi.']]) +
      h2('Your plan for 80 minutes¦80 minute ka plan') + ps('This plan is for 2 scenarios with 5 parts each, like the sample paper. If your paper is different, share the time in the same way.¦Yeh plan 2 scenarios ke liye hai, har ek mein 5 parts, sample paper ki tarah. Paper alag ho to waqt isi tarah baanto.') +
      tb(['Minutes¦Minute', 'What to do¦Kya karna hai'], [['0 to 5¦0 se 5', 'Read both scenarios. Start with the one that you know better.¦Dono scenarios parho. Jo behtar aata hai us se shuru karo.'], ['5 to 40¦5 se 40', 'First scenario. 7 minutes for each part.¦Pehla scenario. Har part ke 7 minute.'], ['40 to 75¦40 se 75', 'Second scenario. 7 minutes for each part.¦Doosra scenario. Har part ke 7 minute.'], ['75 to 80¦75 se 80', 'Check that no part is empty. Save the file.¦Dekho koi part khaali nahi. File save karo.']]) +
      ps('When the 7 minutes are over, go to the next part. Five half answers are better than two full answers.¦7 minute khatam hon to agle part par jao. Paanch aadhe jawab do poore jawabon se behtar hain.') +
      h2('Type every part in this form¦Har part is shakal mein type karo') + ps('Learn this empty form. Type it first, then fill it.¦Yeh khaali form yaad karo. Pehle isay type karo, phir bharo.') +
      flow(['*Pipeline with arrows¦*Arrows wali pipeline', 'Libraries + functions¦Libraries + functions', 'Pseudocode¦Pseudocode', 'Why this choice¦Yeh choice kyun', '+What if it fails¦+Kharab ho to kya'], 'The five pieces of every answer, in this order.¦Har jawab ke paanch hisse, isi tarteeb mein.') +
      wrap(`Part (_): ______

PIPELINE:   [ input ] --> [ step 1 ] --> [ step 2 ] --> [ result ]

LIBRARIES AND KEY FUNCTIONS:
  library: function() - what it does

PSEUDOCODE:
  START
    read ...
    IF ... THEN ...
    ELSE ...
    save ...
  END

WHY: I choose ______ because ______.
IF IT FAILS: ______ happens. My solution is ______.`) +
      h2('Drawing on the computer¦Computer par drawing') +
      stp([['In Word¦Word mein', 'Open Insert, then Shapes. Draw a rectangle and type the name in it. Draw an arrow to the next one.¦Insert kholo, phir Shapes. Rectangle banao aur us mein naam likho. Agle tak arrow banao.'], ['Copy the first box¦Pehla box copy karo', 'Click the box, press Ctrl + D and change the name. This is faster than drawing a new box.¦Box click karo, Ctrl + D dabao aur naam badlo. Yeh naya box banane se tez hai.'], ['No time?¦Waqt nahi?', 'Type the boxes: [Camera] --> [OpenCV] --> [YOLO]. A typed diagram is better than no diagram.¦Boxes type karo: [Camera] --> [OpenCV] --> [YOLO]. Type kiya diagram na hone se behtar hai.']]) +
      ps('The rules do not say which program you will use. Ask your professor if it is Word.¦Rules mein nahi likha kaun sa program hoga. Professor se poocho kya Word hai.') +
      h2('The ten skills¦Das skills') + ps('Each lesson has a box “Type this in the exam” with the pipeline, the functions and the pseudocode.¦Har lesson mein “Exam mein yeh type karo” hai: pipeline, functions aur pseudocode.') +
      tb(['Part¦Part', 'Skill¦Skill', 'Functions you must know¦Functions jo yaad hon'], Object.entries(P).map(([id, p]) => [p[0], `<a href="#aip-${id}">${b(p[1])}</a>`, p[3].slice(0, 4).map(f => `<code>${esc(f[0])}</code>`).join('<br>')])) +
      h2('How to prepare¦Tayyari kaise karni hai') +
      stp([['Learn one skill, 15 minutes¦Ek skill seekho, 15 minute', 'Read the easy part. Read the pseudocode two times. Close the app and type it. Compare.¦Aasan hissa parho. Pseudocode do dafa parho. App band karo aur type karo. Milao.'], ['Do 1a to 1e, then 2a to 2e¦1a se 1e, phir 2a se 2e', 'Ten skills need about two and a half hours.¦Das skills mein taqreeban dhai ghante lagte hain.'], ['Do one practice paper, 80 minutes¦Ek practice paper karo, 80 minute', 'Use the two new stories below. Set a timer. Do not open the app.¦Neeche ki do nayi kahaniyan use karo. Timer lagao. App mat kholo.'], ['Repeat only your weak parts¦Sirf kamzor parts dohrao', 'If you could not type a part, read this lesson again.¦Jo part type nahi hua, woh lesson dobara parho.']]) +
      h2('Practice paper with new stories¦Nayi kahaniyon wala practice paper') + ps('This app made these two stories for practice. They are not from your professor. The parts have the same form as the sample paper.¦Yeh do kahaniyan app ne practice ke liye banayi hain. Professor ki nahi hain. Parts ki shakal sample paper jaisi hai.') +
      mock('Scenario 1: PoultryGuard, a chicken farm', 'A chicken farm needs a safety system. An Arduino reads temperature, humidity and ammonia gas. It controls fans, a heater and a warning light. A camera looks for birds that are sick or lying down. A Python program on the farm computer saves everything.', [
        ['Draw the architecture and a data-flow diagram. Give two non-functional requirements. Explain venv and Git.', 'arch'], ['Design the pipeline from the camera picture to the detection of a sick bird. Say what OpenCV does and what YOLO does.', 'vision'], ['Plan the communication between the Arduino and Python. Choose the baud rate, message format and timeout. Clean the ammonia values.', 'stream'], ['Combine the camera and the sensors to control the fan. The camera gives 20 pictures per second and the sensors give 1 value per second.', 'fuse'], ['Design the database tables for sheds, sensor values and incidents. Why is SQLite better than CSV files?', 'store']]) +
      mock('Scenario 2: LibraryMate, an offline helper for a library', 'A library wants a helper that works without internet. A visitor speaks or types what kind of book they want. The program searches the local book catalogue by meaning. A librarian uses a dashboard. The program runs on several Windows computers.', [
        ['Design the pipeline from the voice of the visitor to text in a noisy hall. Where do you use VAD?', 'speech'], ['Design the search by meaning. Compare TF-IDF with sentence embeddings. Why must the word “not” stay?', 'match'], ['Design a local API with FastAPI and Pydantic. Describe the request and the response.', 'api'], ['Design the dashboard of the librarian. Compare Streamlit and Gradio. What does st.session_state save?', 'dash'], ['Plan the Windows app with PyInstaller. Compare --onedir and --onefile. What is sys._MEIPASS?', 'pack']]),
    quiz: [
      ['What does your professor want in place of a full program?¦Professor poore program ki jagah kya chahte hain?', ['Pseudocode with libraries and key functions¦Libraries aur key functions ke saath pseudocode', 'Only definitions¦Sirf definitions', 'A finished .exe file¦Tayyar .exe file', 'Only a story¦Sirf kahani'], 'Write the steps in simple English and add the real function names.¦Steps aasan English mein likho aur functions ke asli naam dalo.'],
      ['How long do you have for one scenario, if you share the time well?¦Waqt achha baanto to ek scenario ke liye kitna waqt hai?', ['About 35 minutes¦Taqreeban 35 minute', '80 minutes¦80 minute', '3 hours¦3 ghante', '10 minutes¦10 minute'], '80 minutes, minus 5 for reading and 5 for checking, divided by 2 is 35.¦80 minute, minus 5 parhne ke aur 5 check karne ke, 2 par taqseem, 35 banta hai.'],
      ['What comes first in every part?¦Har part mein sab se pehle kya aata hai?', ['A pipeline with clear arrows¦Saaf arrows wali pipeline', 'The price¦Qeemat', 'A long history¦Lambi history', 'Your opinion¦Tumhari raaye'], 'The professor asked for diagrams with clear arrows.¦Professor ne saaf arrows wale diagrams maange hain.']
    ].map(([q, c, w, right = 0]) => ({ q: b(q), o: c.map(b), a: right, w: b(w) }))
  });
  PREP.addExtra('aip-exam', ['Each group has <b>80 minutes</b> for 2 scenarios.¦Har group ke paas 2 scenarios ke liye <b>80 minute</b> hain.', 'Write <b>pseudocode</b>, libraries and key functions. No full program.¦<b>Pseudocode</b>, libraries aur key functions likho. Poora program nahi.', 'Start every part with a pipeline and clear arrows.¦Har part pipeline aur saaf arrows se shuru karo.'], [], '');
})();
