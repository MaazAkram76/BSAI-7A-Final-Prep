// AI Project theory: the words, the steps and the full sentences of all lessons.
(function () {
  const { redo: R, ps, tb } = K;

  R('ai-board', [
    ['Microcontroller¦Microcontroller', 'A very small computer on one chip. It has a processor, memory and pins. It runs one program again and again.¦Ek chip par bohat chhota computer. Is mein processor, memory aur pins hain. Yeh ek hi program bar bar chalata hai.'],
    ['Arduino Uno¦Arduino Uno', 'A board with a microcontroller on it. The board adds a USB plug, power and holes for wires.¦Aisa board jis par microcontroller hai. Board USB plug, power aur wires ke surakh deta hai.'],
    ['Pin¦Pin', 'A connection point of the board. Here you connect a wire from a sensor or a light.¦Board ka connection point. Yahan sensor ya light ki wire lagti hai.'],
    ['Sensor¦Sensor', 'A part that measures the world, for example light, heat or distance.¦Aisa part jo duniya ko naapta hai, jaise roshni, garmi ya faasla.'],
    ['Actuator¦Actuator', 'A part that does something in the world, for example a motor, a lamp or a buzzer.¦Aisa part jo duniya mein kuch karta hai, jaise motor, lamp ya buzzer.'],
    ['Weight¦Weight', 'One learned number inside an AI model. Large models have millions of them.¦AI model ke andar ek seekha hua number. Bare models mein lakhon hote hain.']], [
    ['', 'see who does what¦Dekho kaun kya karta hai', ['An AI project in this course has two brains. The laptop is strong and runs the AI model. The Arduino is weak, but it can touch the real world through its pins. So they share the work.¦Is course ke AI project mein do dimagh hain. Laptop taqatwar hai aur AI model chalata hai. Arduino kamzor hai, lekin pins se asli duniya ko chhoo sakta hai. Is liye dono kaam baantte hain.']],
    ['Inside the chip', 'look inside the chip¦Chip ke andar dekho', ['The chip has a small processor, three kinds of memory and several helpers. KB means kilobyte: 1 KB is about one thousand letters. So the 2 KB of SRAM hold less than one page of text.¦Chip mein chhota processor, teen qism ki memory aur kuch madadgar hain. KB matlab kilobyte: 1 KB taqreeban ek hazar letters. Yani 2 KB SRAM mein text ka ek page bhi nahi aata.']],
    ['Microcontroller or computer?', 'compare it with a laptop¦Laptop se muqabla karo', ['Why do we not use only a laptop? Because each one is good at something else.¦Hum sirf laptop kyun nahi use karte? Kyunke har ek alag kaam mein achha hai.']],
    ['Which board?', 'choose a board¦Board chuno', ['The question in the exam tells you where the AI must run. That decides the board.¦Exam ka sawal batata hai ke AI kahan chalna hai. Isi se board tay hota hai.']]]);

  R('ai-pins', [
    ['Voltage¦Voltage', 'The electric pressure in a wire. It is measured in volts (V). The Uno works with 0 to 5 V.¦Wire mein bijli ka pressure. Yeh volts (V) mein naapa jata hai. Uno 0 se 5 V par chalta hai.'],
    ['Digital¦Digital', 'Only two states: HIGH (5 V) or LOW (0 V).¦Sirf do haalatein: HIGH (5 V) ya LOW (0 V).'],
    ['Analog¦Analog', 'Any value in between, for example 1.7 V.¦Beech ki koi bhi value, jaise 1.7 V.'],
    ['ADC¦ADC', 'Analog to digital converter. It measures a voltage and gives a number.¦Analog to digital converter. Yeh voltage naap kar number deta hai.'],
    ['PWM¦PWM', 'Pulse width modulation. The pin goes on and off very fast, so that a light looks half bright.¦Pulse width modulation. Pin bohat tezi se on aur off hoti hai, taake light aadhi roshan lage.'],
    ['Vref¦Vref', 'The highest voltage that the ADC can measure. On the Uno it is normally 5 V.¦Sab se zyada voltage jo ADC naap sakta hai. Uno par aam taur par 5 V.']], [
    ['', 'learn the five functions¦Paanch functions seekho', ['You control all pins with only five functions. Two read and two write. The first one, <code>pinMode</code>, comes before the others: it says whether the pin listens or speaks.¦Saari pins sirf paanch functions se chalti hain. Do parhte hain aur do likhte hain. Pehla, <code>pinMode</code>, baaki se pehle aata hai: yeh batata hai pin sunti hai ya bolti hai.', 'The formula below turns a reading back into volts. The letter n is the number of bits. On the Uno n = 10, so 2<sup>10</sup> − 1 = 1023.¦Neeche ka formula reading ko wapas volts mein badalta hai. Harf n bits ki tadad hai. Uno par n = 10, yani 2<sup>10</sup> − 1 = 1023.'], '', ['ai-adc']],
    ['PWM', 'make a light half bright¦Light ko aadha roshan karo', ['<code>analogWrite</code> takes a number from 0 to 255. 0 means always off, 255 means always on, and 128 means on for about half of the time.¦<code>analogWrite</code> 0 se 255 tak number leta hai. 0 matlab hamesha off, 255 matlab hamesha on, aur 128 matlab taqreeban aadha waqt on.'], '', ['ai-pwm']],
    ['INPUT_PULLUP', 'read a button¦Button parho', ['A button that is not pressed connects the pin to nothing. Then the pin shows random values. <code>INPUT_PULLUP</code> repairs this: a resistor inside the chip holds the pin at HIGH.¦Button dabaya na ho to pin kisi cheez se nahi juri hoti. Tab pin random values dikhati hai. <code>INPUT_PULLUP</code> yeh theek karta hai: chip ke andar ka resistor pin ko HIGH par rakhta hai.']],
    ['Sums in tiny steps', 'choose the resistor for an LED¦LED ke liye resistor chuno', ['An LED needs a resistor, or it burns. This last sum shows how large the resistor must be.¦LED ko resistor chahiye, warna jal jati hai. Yeh aakhri sum dikhata hai ke resistor kitna bara ho.']]]);

  R('ai-wire', [
    ['GND¦GND', 'Ground, 0 V. Every electric path ends here.¦Ground, 0 V. Bijli ka har raasta yahan khatam hota hai.'],
    ['Resistor¦Resistor', 'A small part that makes the current smaller.¦Chhota part jo current kam karta hai.'],
    ['Current¦Current', 'How much electricity flows. It is measured in milliampere (mA).¦Kitni bijli beh rahi hai. Yeh milliampere (mA) mein naapa jata hai.'],
    ['LED¦LED', 'A small light. The long leg is plus, the short leg is minus.¦Chhoti light. Lambi taang plus hai, chhoti minus.'],
    ['LDR¦LDR', 'Light dependent resistor. A sensor for light.¦Light dependent resistor. Roshni ka sensor.'],
    ['Driver¦Driver', 'A part between the pin and a strong device. It gives the power that the pin cannot give.¦Pin aur taqatwar device ke darmiyan part. Yeh woh power deta hai jo pin nahi de sakti.']], [
    ['Output: LED', 'connect a light¦Light lagao', ['This is the easiest circuit. Follow the path with your finger: out of the pin, through the resistor, through the LED, back to GND.¦Yeh sab se aasan circuit hai. Ungli se raasta dekho: pin se bahar, resistor se, LED se, wapas GND.']],
    ['Input: button', 'connect a button¦Button lagao', ['Now the Arduino does not speak, it listens. One leg of the button goes to the pin and the other leg goes to GND.¦Ab Arduino bolta nahi, sunta hai. Button ki ek taang pin par aur doosri GND par.']],
    ['Input: light sensor (LDR)', 'connect a light sensor¦Light sensor lagao', ['The Arduino cannot measure light directly. It can only measure a voltage. So we build a small circuit that turns light into a voltage.¦Arduino roshni seedhi nahi naap sakta. Yeh sirf voltage naapta hai. Is liye chhota circuit banate hain jo roshni ko voltage mein badalta hai.']],
    ['Output: motor', 'connect a motor¦Motor lagao', ['A motor needs far more current than a pin can give. So the pin only gives a signal, and a battery gives the power. Each part in the table has one clear reason.¦Motor ko pin se bohat zyada current chahiye. Is liye pin sirf signal deti hai, aur power battery deti hai. Table mein har part ki ek saaf wajah hai.']],
    ['Other parts', 'know the other parts¦Baaki parts jaano', ['In a design question you choose from this list. For every part, know if it is an input or an output, and which wires it needs.¦Design sawal mein is list se chunte ho. Har part ke liye jaano ke input hai ya output, aur kaun si wires chahiye.'], ps('TRIG, ECHO, SDA, SCL, TX and RX are names that are printed on the parts. TRIG starts a sound, ECHO hears it come back. SDA and SCL are the two wires of I2C, a way to connect several sensors with only two wires. TX sends and RX receives.¦TRIG, ECHO, SDA, SCL, TX aur RX woh naam hain jo parts par likhe hote hain. TRIG awaaz shuru karta hai, ECHO wapas sunta hai. SDA aur SCL I2C ki do wires hain, jis se do wires par kai sensors lagte hain. TX bhejta hai aur RX leta hai.')],
    ['How to draw it in the exam', 'draw it in the exam¦Exam mein draw karo', ['The drawing gives marks even if a small detail is wrong. Work in this order.¦Drawing se marks milte hain chahe chhoti tafseel ghalat ho. Is tarteeb se kaam karo.']]],
    { swap: { 'Draw the second power supply next to it.': 'A driver is the part that gives the power, for example a transistor. Draw the second power supply next to it.¦Driver woh part hai jo power deta hai, jaise transistor. Us ke saath doosri power supply banao.' } });

  R('ai-serial', [
    ['Serial¦Serial', 'The bits travel one after another through one wire.¦Bits ek wire mein ek ke baad ek jate hain.'],
    ['Baud rate¦Baud rate', 'The speed of the link, for example 9600 bits per second. Both sides must use the same number.¦Link ki speed, jaise 9600 bits per second. Dono sides ka number ek hona chahiye.'],
    ['Delimiter¦Delimiter', 'The sign between two values. We use a comma.¦Do values ke darmiyan nishan. Hum comma use karte hain.'],
    ['Newline¦Newline', 'An invisible sign at the end of a line. It tells the reader that the message is complete.¦Line ke aakhir mein nazar na aane wala nishan. Yeh batata hai message poora ho gaya.'],
    ['COM port¦COM port', 'The name that Windows gives to the USB link, for example COM3.¦Windows USB link ko jo naam deta hai, jaise COM3.'],
    ['TX, RX¦TX, RX', 'TX sends and RX receives. TX of one side goes to RX of the other side.¦TX bhejta hai aur RX leta hai. Ek side ka TX doosri ke RX par jata hai.']], [
    ['', 'follow one reading¦Ek reading ko dekho', ['The sensor gives a voltage. The Arduino turns it into a number and sends it as text. Python receives the text and turns it back into a number.¦Sensor voltage deta hai. Arduino isay number banata hai aur text ki tarah bhejta hai. Python text leta hai aur wapas number banata hai.']],
    ['Every Arduino program has two parts', 'write the Arduino side¦Arduino wala hissa likho', ['Every Arduino program has the same two functions. You cannot leave one out.¦Har Arduino program mein yehi do functions hote hain. Koi ek nahi chhor sakte.'], '', ['ai-ino']],
    ['Why millis() and not delay()', 'keep the board awake¦Board ko jagta rakho', ['You want one reading every half second. The easy way is <code>delay(500)</code>. The good way is <code>millis()</code>, a clock that gives the milliseconds since the start.¦Tumhein har aadhe second mein ek reading chahiye. Aasan tareeqa <code>delay(500)</code> hai. Achha tareeqa <code>millis()</code> hai, ek ghari jo shuru se ab tak ke milliseconds deti hai.']],
    [null, 'write the Python side¦Python wala hissa likho', ['Python opens the same port with the same speed. It reads one line, cuts it at the commas and checks it.¦Python wahi port usi speed par kholta hai. Ek line parhta hai, commas par kaatta hai aur check karta hai.'], '', ['ai-py']],
    [null, 'calculate how long a message takes¦Nikalo message mein kitna waqt lagta hai', ['One character needs 10 bits on the wire: 8 bits for the character, one start bit and one stop bit. With this you can calculate the time of a message.¦Ek character ko wire par 10 bits chahiye: 8 character ke, ek start bit aur ek stop bit. Is se message ka waqt nikalta hai.'], '', ['ai-baud']],
    ['If it does not work', 'repair it when it does not work¦Na chale to theek karo', ['These four problems happen to everybody. The exam also asks for them.¦Yeh chaar masle sab ke saath hote hain. Exam bhi poochhta hai.']]], { noWords: 1 });

  R('ai-data', [
    ['Raw data¦Raw data', 'The data exactly as it came from the sensor.¦Data bilkul waisa jaisa sensor se aaya.'],
    ['DAQ¦DAQ', 'Data acquisition. The whole way from the sensor to the saved file.¦Data acquisition. Sensor se save ki hui file tak poora raasta.'],
    ['Noise¦Noise', 'Small random changes in the values that mean nothing.¦Values mein chhoti random tabdeeliyan jin ka koi matlab nahi.'],
    ['Outlier¦Outlier', 'A value that is very far from the others.¦Aisi value jo baaki se bohat door ho.'],
    ['Sampling rate (fs)¦Sampling rate (fs)', 'How many readings you take per second. Ts is the time between two readings.¦Ek second mein kitni readings lete ho. Ts do readings ke darmiyan ka waqt hai.'],
    ['Mean μ, spread σ¦Mean μ, spread σ', 'μ is the average. σ (standard deviation) says how far the values usually are from the average.¦μ average hai. σ (standard deviation) batata hai values aam taur par average se kitni door hain.']], [
    ['', 'see the way of the data¦Data ka raasta dekho', ['Follow the picture from the sensor to the saved file. The check in the middle is the part that students forget.¦Tasveer mein sensor se save file tak dekho. Beech wala check woh hissa hai jo students bhool jate hain.']],
    ['How sensors connect', 'connect the sensor¦Sensor joro', ['There are five ways to connect a sensor. The first two are for simple sensors. I2C, SPI and UART are small languages between chips. They send whole numbers and not only a voltage.¦Sensor jorne ke paanch tareeqe hain. Pehle do saade sensors ke liye hain. I2C, SPI aur UART chips ke darmiyan chhoti languages hain. Yeh sirf voltage nahi, poore numbers bhejti hain.']],
    ['How often should you read?', 'decide how often you read¦Tay karo kitni baar parhna hai', ['If you read too rarely, you miss what happens. If you read too often, you fill the memory. The rule of Nyquist gives the lowest limit: read more than two times as fast as the fastest change.¦Bohat kam parho to cheezein chhoot jati hain. Bohat zyada parho to memory bhar jati hai. Nyquist ka rule kam se kam had deta hai: sab se tez tabdeeli se do guna se zyada tez parho.'], '', ['ai-nyq']],
    ['Cleaning steps', 'clean the data¦Data saaf karo', ['Always work on a copy. Go through these jobs from the top to the bottom.¦Hamesha copy par kaam karo. Yeh kaam upar se neeche karo.'], '', ['ai-avg']],
    ['Finding strange values', 'find strange values¦Ajeeb values dhoondo', ['How far away is “very far”? The z-score gives a number for this. The letter x is the value, μ is the average and σ is the usual distance. A z of 3 means: three times as far away as usual.¦“Bohat door” kitna door hai? z-score is ka number deta hai. Harf x value hai, μ average hai aur σ aam faasla. z = 3 matlab: aam se teen guna door.'], '', ['ai-z']],
    ['Save it', 'save the data¦Data save karo', ['For a small test a text file is enough. If you want to ask questions such as “show me all values above 30 from yesterday”, use a database.¦Chhote test ke liye text file kaafi hai. Agar aise sawal poochhne hon jaise “kal ki 30 se upar wali values dikhao”, to database use karo.']]],
    { drop: ['Sums in tiny steps'], swap: { 'Serial gives text': 'The serial link gives text, but you need numbers¦Serial link text deta hai, lekin tumhein numbers chahiye', 'Less noise': 'The small random changes become smaller¦Chhoti random tabdeeliyan kam ho jati hain' } });

  R('ai-act', [
    ['Actuator¦Actuator', 'A part that does something: a motor, a pump, a light.¦Aisa part jo kuch karta hai: motor, pump, light.'],
    ['Driver¦Driver', 'The part between the pin and the motor. It gives the strong current.¦Pin aur motor ke darmiyan part. Yeh taqatwar current deta hai.'],
    ['Relay¦Relay', 'An electric switch. A small signal opens or closes it, and you hear a click.¦Bijli ka switch. Chhota signal isay kholta ya band karta hai, aur click ki awaaz aati hai.'],
    ['ACK, ERR¦ACK, ERR', 'Two answers of the Arduino. ACK means “I accepted the command”. ERR means “something is wrong with it”.¦Arduino ke do jawab. ACK matlab “command maan li”. ERR matlab “is mein kuch ghalat hai”.'],
    ['Timeout¦Timeout', 'A time limit. If nothing comes until then, the system does something safe.¦Waqt ki had. Tab tak kuch na aaye to system mehfooz kaam karta hai.'],
    ['Fail-safe¦Fail-safe', 'If something breaks, the system goes into a state that hurts nobody.¦Kuch kharab ho to system aisi haalat mein jata hai jis se kisi ko nuqsan na ho.']], [
    ['', 'give power with a driver¦Driver se power do', ['The first picture shows what the Arduino does with a command. The second picture shows the way from a decision to a movement. Look for the driver between the pin and the motor.¦Pehli tasveer dikhati hai Arduino command ke saath kya karta hai. Doosri tasveer faisle se harkat tak ka raasta hai. Pin aur motor ke darmiyan driver dekho.']],
    ['The command language', 'agree on a small language¦Chhoti language tay karo', ['Python and the Arduino must use exactly the same words. In Lab 12 a command has three parts with commas between them: what to do, which part, and which value.¦Python aur Arduino ko bilkul wahi lafz use karne hain. Lab 12 mein command ke teen hisse hain, commas ke saath: kya karna hai, kaun sa part, aur kaun si value.']],
    ['The AI must pass a safety check', 'check the answer of the AI¦AI ka jawab check karo', ['An AI model always gives an answer, even when it is only guessing. So a small rule stands between the model and the motor.¦AI model hamesha jawab deta hai, chahe sirf andaza ho. Is liye model aur motor ke darmiyan ek chhota rule hota hai.']],
    ['Fail-safe rules', 'plan for the moment when something breaks¦Us lamhe ka plan banao jab kuch kharab ho', ['Cables fall out and laptops crash. Four rules keep the machine safe.¦Cables nikal jati hain aur laptops crash hote hain. Chaar rules machine ko mehfooz rakhte hain.']]]);

  R('ai-loop', [
    ['Open loop¦Open loop', 'The system acts and does not look at the result.¦System kaam karta hai aur result nahi dekhta.'],
    ['Closed loop¦Closed loop', 'The system acts, measures the result and corrects itself.¦System kaam karta hai, result naapta hai aur khud ko theek karta hai.'],
    ['Feedback¦Feedback', 'The measurement that comes back after the action.¦Woh naap jo kaam ke baad wapas aata hai.'],
    ['Error¦Error', 'Here it is not a mistake. It is the difference between the value now and the value that you want.¦Yahan yeh ghalti nahi. Yeh abhi ki value aur chahi hui value ka farq hai.'],
    ['Stale data¦Stale data (baasi data)', 'Data that is too old to be used.¦Itna purana data ke use nahi karna chahiye.']], [
    ['', 'compare the two loops¦Do loops ka muqabla karo', ['Look for one arrow in the pictures: the arrow that goes from the result back to the start. If it is there, the loop is closed.¦Tasveeron mein ek arrow dhoondo: jo result se wapas shuru par jata hai. Woh ho to loop closed hai.']],
    ['The full safe loop', 'write the full safe loop¦Poora safe loop likho', ['In a design question you can use these eight boxes for almost every system.¦Design sawal mein yeh aath boxes taqreeban har system ke liye chalte hain.']],
    ['Rule or AI?', 'choose a rule or an AI model¦Rule ya AI model chuno', ['Not every decision needs AI. If you can write the decision in one sentence with “if”, a rule is better: it is cheaper and always does the same.¦Har faisle ko AI nahi chahiye. Agar faisla “if” wale ek jumle mein likh sakte ho to rule behtar hai: yeh sasta hai aur hamesha wahi karta hai.']],
    [null, 'stop fast switching with two limits¦Do limits se bar bar on-off roko', ['A fan that turns on and off every second breaks soon. The solution has the name <b>hysteresis</b>: one limit to turn on, and a lower limit to turn off.¦Har second on-off hone wala fan jaldi kharab hota hai. Hal ka naam <b>hysteresis</b> hai: on karne ki ek limit, aur off karne ki us se kam limit.'], '', ['tool:hyst', 'ai-hyst'], ['Proof: why two limits stop the fast switching']]]);

  R('ai-fusion', [
    ['Sensor fusion¦Sensor fusion', 'Using two or more sensors together for one decision.¦Ek faisle ke liye do ya zyada sensors ek saath use karna.'],
    ['Feature¦Feature', 'A useful number that you calculate from the raw values, for example the average of the last minute.¦Kaam ka number jo raw values se nikalte ho, jaise pichhle minute ka average.'],
    ['Timestamp¦Timestamp', 'The exact time that is saved together with a value.¦Exact waqt jo value ke saath save hota hai.'],
    ['Window¦Window', 'A short piece of time, for example one second. You put all values of this second together.¦Waqt ka chhota tukra, jaise ek second. Us second ki saari values ek saath rakhte ho.'],
    ['False alarm¦False alarm', 'The system says “fire”, but there is no fire.¦System “aag” kehta hai, lekin aag nahi.']], [
    ['', 'see why one sensor is not enough¦Dekho ek sensor kyun kaafi nahi', ['Every sensor can be wrong in its own way. A smoke sensor also reacts to steam. A heat sensor also reacts to the sun. But both are rarely wrong at the same moment.¦Har sensor apne tareeqe se ghalat ho sakta hai. Smoke sensor bhaap par bhi chalta hai. Heat sensor dhoop par bhi. Lekin dono ek hi lamhe mein kam hi ghalat hote hain.']],
    ['Three places to join', 'decide where you join the sensors¦Tay karo sensors kahan milane hain', ['Imagine a line from the sensor to the answer. You can join the sensors at the start of the line, in the middle or at the end.¦Sensor se jawab tak ek line socho. Sensors ko line ke shuru, beech ya aakhir mein mila sakte ho.'], '', ['ai-weight']],
    ['First, line up the time', 'line up the time first¦Pehle waqt barabar karo', ['Before you join two values, make sure that they belong to the same moment. There are four ways to do it.¦Do values milane se pehle dekho ke dono ek hi lamhe ki hain. Is ke chaar tareeqe hain.']],
    ['Features', 'make useful numbers¦Kaam ke numbers banao', ['One single value says little. 35 °C can be a hot day. But if the temperature was 25 °C one minute ago, it can be a fire. So we calculate features.¦Akeli value kam batati hai. 35 °C garam din ho sakta hai. Lekin ek minute pehle 25 °C tha to aag ho sakti hai. Is liye features nikalte hain.'], '', ['tool:fuse'], ['Proof: why asking for both sensors reduces false alarms']],
    ['Is it good?', 'measure how good it is¦Naapo kitna achha hai', ['For yes or no answers you count four things: real alarms, false alarms, missed events and correct silence. From these four numbers come accuracy, precision, recall and F1.¦Haan ya nahi wale jawab ke liye chaar cheezein ginte ho: asli alarms, jhoote alarms, chhoote hue waqiat aur sahi khamoshi. In chaar numbers se accuracy, precision, recall aur F1 bante hain.'], '', ['ai-metrics']]],
    { drop: ['Sums in tiny steps'] });

  R('ai-ui', [
    ['User interface (UI)¦User interface (UI)', 'The part of a program that a person sees and uses: boxes, buttons, pictures.¦Program ka woh hissa jo insaan dekhta aur use karta hai: boxes, buttons, tasveerein.'],
    ['Gradio¦Gradio', 'A Python package that builds a web page around your function.¦Python package jo tumhare function ke gird web page banata hai.'],
    ['Component¦Component', 'One building block of the page, for example a text box or a picture box.¦Page ka ek tukra, jaise text box ya picture box.'],
    ['Launch¦Launch', 'To start the page. Then you open it in the browser.¦Page shuru karna. Phir isay browser mein kholte ho.'],
    ['Confidence¦Confidence', 'How sure the model is, as a number, for example 72%.¦Model kitna sure hai, number mein, jaise 72%.']], [
    ['', 'see how the parts are connected¦Dekho parts kaise jure hain', ['A Gradio app has three parts: input boxes, one Python function and output boxes. The function gets what is in the input boxes. What it returns goes into the output boxes.¦Gradio app ke teen hisse hain: input boxes, ek Python function aur output boxes. Function ko input boxes ka data milta hai. Jo return karta hai woh output boxes mein jata hai.']],
    ['Step by step: the first app', 'write the first app¦Pehli app likho', ['This is the smallest app that works. Type it from memory, because Lab 5 and the exam use the same shape.¦Yeh sab se chhoti chalne wali app hai. Yaad se type karo, kyunke lab aur exam mein yehi shakal hai.']],
    ['Boxes that you need', 'choose the boxes¦Boxes chuno', ['For each kind of data there is a ready box. The last column is important: it tells you what your function receives or must return.¦Har qism ke data ka tayyar box hai. Aakhri column ahem hai: yeh batati hai function ko kya milta hai ya kya return karna hai.']],
    ['What a good AI page shows', 'make the page good for people¦Page logon ke liye achha banao', ['A page can work and still be bad. Imagine a nurse who opens it for the first time. These five things help this person.¦Page chal kar bhi bura ho sakta hai. Ek nurse socho jo pehli baar kholti hai. Yeh paanch cheezein us ki madad karti hain.']],
    ['When a person must decide', 'let a person decide¦Insaan ko faisla karne do', ['Some mistakes are expensive or dangerous. Then the AI may only suggest, and a person decides. This is called <b>human in the loop</b>.¦Kuch ghaltiyan mehngi ya khatarnak hoti hain. Tab AI sirf mashwara deta hai aur faisla insaan karta hai. Isay <b>human in the loop</b> kehte hain.']],
    ['Gradio or Streamlit?', 'choose the right tool¦Sahi tool chuno', ['Streamlit is another Python package for web pages. The exam can ask which one fits a story.¦Streamlit web pages ka doosra Python package hai. Exam poochh sakta hai ke kahani mein kaun sa fit hai.']]]);

  R('ai-hci', [
    ['HCI¦HCI', 'Human–computer interaction. How people and computers work together.¦Human–computer interaction. Insaan aur computer mil kar kaise kaam karte hain.'],
    ['eHCI¦eHCI', 'Explicit. The person gives a command on purpose.¦Explicit. Insaan jaan boojh kar command deta hai.'],
    ['iHCI¦iHCI', 'Implicit. The system understands from the normal behaviour of the person.¦Implicit. System insaan ke aam bartao se samajh jata hai.'],
    ['PIR¦PIR', 'A sensor that notices the movement of warm bodies.¦Aisa sensor jo garam jismon ki harkat dekhta hai.'],
    ['RFID¦RFID', 'A card that can be read from a short distance without a cable.¦Aisa card jo thore faasle se cable ke baghair parha jata hai.']], [
    ['', 'separate the two kinds¦Do qismein alag karo', ['Ask one question about the action: would the person also do it if there were no computer? If yes, it is implicit. If no, it is explicit.¦Kaam ke baare mein ek sawal poochho: kya insaan yeh computer ke baghair bhi karta? Haan to implicit. Nahi to explicit.']],
    ['Four examples from the class', 'learn from four examples¦Chaar misaalon se seekho', ['Read each row in this order: this is how it works today, this is how it could work without extra actions, and these parts are needed for it.¦Har row is tarteeb se parho: aaj yeh aise chalta hai, extra kaam ke baghair aise chal sakta hai, aur is ke liye yeh parts chahiye.']],
    ['Turn an explicit system into an implicit one', 'change an explicit system into an implicit one¦Explicit system ko implicit banao', ['This is the usual exam question. Do these five moves in order and you have a full answer.¦Yehi aam exam sawal hai. Yeh paanch kaam tarteeb se karo to poora jawab ban jata hai.']]]);

  R('ai-req', [
    ['Requirement¦Requirement', 'A sentence that says what the finished system must do or how good it must be.¦Aisa jumla jo batata hai ke tayyar system kya kare ya kitna achha ho.'],
    ['FR¦FR', 'Functional requirement. It names an action of the system.¦Functional requirement. System ka ek kaam batata hai.'],
    ['NFR¦NFR', 'Non-functional requirement. It sets a limit with a number.¦Non-functional requirement. Number ke saath had lagata hai.'],
    ['Latency¦Latency', 'The time from the input to the answer.¦Input se jawab tak ka waqt.'],
    ['Recall, precision¦Recall, precision', 'Recall asks how many of the real cases were found. Precision asks how many of the alarms were real.¦Recall poochhta hai asli cases mein se kitne mile. Precision poochhta hai alarms mein se kitne asli the.']], [
    ['', 'sort a requirement¦Requirement ko sort karo', ['Take the sentence and look for two things: a verb that the system does, or a limit with a number.¦Jumla lo aur do cheezein dhoondo: system ka koi kaam, ya number wali had.']],
    ['Words for the numbers', 'learn the words for the numbers¦Numbers ke lafz seekho', ['These six words appear in almost every NFR. You need them to write a limit that somebody can test.¦Yeh chhe lafz taqreeban har NFR mein aate hain. Inhi se aisi had likhte ho jo test ho sake.']],
    ['How to find FRs: follow the data', 'find the FRs¦FRs dhoondo', ['Do not wait for ideas. Follow the data through the system and write one sentence for each box.¦Ideas ka intezar mat karo. Data ko system mein dekho aur har box ke liye ek jumla likho.']],
    ['How to find NFRs: seven words', 'find the NFRs¦NFRs dhoondo', ['Go through these seven words. For each one ask whether it matters in this story. Then write a number.¦In saat lafzon ko dekho. Har ek ke liye poochho kya yeh is kahani mein ahem hai. Phir number likho.']],
    ['Worked examples from the slides', 'read four finished examples¦Chaar tayyar misaalein parho', ['These systems are from your slides. Cover the two right columns and try to write your own requirements first.¦Yeh systems tumhari slides se hain. Right wali do columns chhupao aur pehle apne requirements likho.']],
    ['Why 99% accuracy can be useless', 'do not trust accuracy alone¦Akeli accuracy par bharosa mat karo', ['<b>Accuracy</b> is the part of all answers that is right. It sounds like the best number, but for rare events it lies.¦<b>Accuracy</b> saare jawabon mein sahi ka hissa hai. Yeh sab se achha number lagta hai, lekin kam hone wale waqiat mein dhoka deta hai.']]]);

  R('ai-arch', [
    ['Architecture¦Architecture', 'The plan of a system. It shows the parts and what goes from one part to the next.¦System ka plan. Yeh parts dikhata hai aur kya ek se doosre ko jata hai.'],
    ['Edge¦Edge', 'The AI runs on the device itself or very near to it.¦AI device par hi ya us ke bohat qareeb chalta hai.'],
    ['Cloud¦Cloud', 'The AI runs on a large computer far away. You reach it over the Internet.¦AI door bare computer par chalta hai. Internet se us tak pohanchte ho.'],
    ['Hybrid¦Hybrid', 'Some parts run on the edge and some in the cloud.¦Kuch hisse edge par aur kuch cloud mein chalte hain.'],
    ['Queue¦Queue', 'A waiting line. The work is done one after another.¦Intezar ki line. Kaam ek ke baad ek hota hai.'],
    ['Drift¦Drift', 'The world changes after the training, so the model becomes worse.¦Training ke baad duniya badal jati hai, is liye model kharab hota jata hai.']], [
    ['1. Where does the AI run?', 'decide where the AI runs¦Tay karo AI kahan chalega', ['Three words in the question decide this. If you read “urgent”, “private” or “no Internet”, choose the edge.¦Sawal ke teen lafz yeh tay karte hain. “Urgent”, “private” ya “no Internet” parho to edge chuno.']],
    ['2. How do the parts talk?', 'choose how the parts talk¦Chuno parts kaise baat karein', ['Every arrow in your drawing needs a name. Choose it from this table. JSON is a text format for data, and a <b>broker</b> is a server that passes messages on.¦Tumhari drawing ke har arrow ko naam chahiye. Is table se chuno. JSON data ka text format hai, aur <b>broker</b> aisa server hai jo messages aage deta hai.']],
    ['3. What if 40 requests come at once?', 'survive many requests¦Bohat si requests sambhalo', []],
    ['4. The four layers', 'draw the four layers¦Chaar layers banao', ['Around the model you need three helpers. One checks the input, one stores the versions and one watches the results.¦Model ke gird teen madadgar chahiye. Ek input check karta hai, ek versions rakhta hai aur ek results dekhta hai.']],
    ['5. Drift: the world changes', 'watch for drift¦Drift par nazar rakho', ['A model learns from old data and never notices by itself that the world is different now. There are two kinds of change.¦Model purane data se seekhta hai aur khud kabhi nahi dekhta ke duniya badal gayi. Tabdeeli ki do qismein hain.']],
    ['6. Make a model small enough for the edge', 'make the model small¦Model chhota karo', ['A small device has little memory. There are three ways to make a model smaller.¦Chhote device mein memory kam hai. Model chhota karne ke teen tareeqe hain.']]]);

  R('ai-models', [
    ['Model¦Model', 'A program that has learned from examples and gives an answer for new input.¦Aisa program jo misaalon se seekha hai aur naye input par jawab deta hai.'],
    ['Pipeline¦Pipeline', 'Several models or steps in a row. The output of one is the input of the next.¦Qataar mein kai models ya steps. Ek ka output agle ka input hai.'],
    ['Detection, box¦Detection, box', 'The model finds a thing in a picture and draws a rectangle around it.¦Model tasveer mein cheez dhoondta hai aur us ke gird rectangle banata hai.'],
    ['Tracking¦Tracking', 'The same thing keeps the same number in every picture of a video.¦Video ki har tasveer mein wahi cheez wahi number rakhti hai.'],
    ['LLM¦LLM', 'Large language model. A model that reads and writes text.¦Large language model. Aisa model jo text parhta aur likhta hai.']], [
    ['', 'ask three questions¦Teen sawal poochho', ['Choose what comes in and what must come out. The tool below then shows which model fits.¦Chuno kya andar aata hai aur kya bahar aana hai. Neeche tool dikhata hai kaun sa model fit hai.']],
    ['Small or large?', 'choose small or large¦Chhota ya bara chuno', ['ms means millisecond, one thousandth of a second. A video has about 30 pictures per second, so for live video a model has only about 33 ms for each picture.¦ms matlab millisecond, second ka hazarwan hissa. Video mein taqreeban 30 tasveerein per second hain, is liye live video mein model ke paas ek tasveer ke liye sirf 33 ms hain.']],
    ['Pipeline: several models in a row', 'put models in a row¦Models ko qataar mein lagao', []],
    ['Three pipelines to remember', 'remember three pipelines¦Teen pipelines yaad rakho', ['These three cover pictures, sound and text. Change the names a little and they fit many exam stories.¦Yeh teen tasveer, awaaz aur text cover karti hain. Naam thore badlo to bohat si exam kahaniyon mein fit hoti hain.']],
    ['How to write the reason', 'write the reason¦Wajah likho', ['The name of the model gives few marks. The reason gives most of them. Learn this sentence and fill the brackets.¦Model ke naam ke kam marks hain. Zyada marks wajah ke hain. Yeh jumla yaad karo aur brackets bharo.']]]);

  R('ai-store', [
    ['Database¦Database', 'A program or file that stores records so that you can search them.¦Aisa program ya file jo records rakhti hai taake search ho sakein.'],
    ['Record, row¦Record, row', 'One entry, for example one alarm with its time and place.¦Ek entry, jaise ek alarm apne waqt aur jagah ke saath.'],
    ['Column¦Column', 'All values of one kind, for example all temperatures.¦Ek qism ki saari values, jaise saare temperatures.'],
    ['Vector¦Vector', 'A long list of numbers that describes a face, a picture or a text.¦Numbers ki lambi list jo chehre, tasveer ya text ko bayan karti hai.'],
    ['Index¦Index', 'A structure that makes searching fast, like the index of a book.¦Aisi cheez jo search tez karti hai, jaise kitab ka index.']], [
    ['', 'choose the store¦Store chuno', ['Ask two questions about the data. How often does a new value come? And what do you want to ask later?¦Data ke baare mein do sawal poochho. Nayi value kitni baar aati hai? Aur baad mein kya poochhna hai?']],
    ['Why a vector cannot use “=”', 'search for similar things¦Milti julti cheezein dhoondo', ['Normal search asks: is this equal? For faces and texts this question is useless.¦Aam search poochhti hai: kya yeh barabar hai? Chehron aur texts ke liye yeh sawal bekaar hai.']],
    ['A dashboard for one month', 'show a month of data¦Ek maheene ka data dikhao', ['A dashboard is a page with charts. How many points should it draw? Calculate it.¦Dashboard charts wala page hai. Isay kitne points draw karne chahiye? Hisaab karo.']]]);

  R('ai-fail', [
    ['Symptom¦Symptom', 'What people see from outside, for example “it misses parcels at night”.¦Jo log bahar se dekhte hain, jaise “raat ko parcels nahi pakarta”.'],
    ['Cause¦Cause', 'The real reason behind it.¦Us ke peeche asli wajah.'],
    ['Stage¦Stage', 'One of the four parts of a project: design, data, development, deployment.¦Project ke chaar hisson mein se ek: design, data, development, deployment.'],
    ['Bias¦Bias', 'The model treats one group worse than another, because the data or the plan was unfair.¦Model ek group ke saath doosre se bura karta hai, kyunke data ya plan insaaf wala nahi tha.'],
    ['Recall¦Recall', 'How many of the real cases the model finds.¦Asli cases mein se model kitne dhoondta hai.']], [
    ['', 'study five failures¦Paanch nakaamiyan dekho', ['Read one row and stop. Ask yourself: in which stage was the mistake made? Then look at the third column.¦Ek row parho aur ruko. Khud se poochho: ghalti kis stage mein hui? Phir teesri column dekho.']],
    ['How to answer such a question', 'answer such a question¦Aise sawal ka jawab do', ['The question gives you a symptom. Your answer goes through five moves. The example on the right side is the door camera.¦Sawal symptom deta hai. Tumhara jawab paanch kaamon se guzarta hai. Misaal door camera ki hai.']]]);

  R('ai-design', [
    ['Scenario¦Scenario', 'The short story in the exam question.¦Exam sawal ki chhoti kahani.'],
    ['Link¦Link', 'The connection between the AI and the Arduino, for example a USB cable or Wi-Fi.¦AI aur Arduino ka connection, jaise USB cable ya Wi-Fi.'],
    ['Safe state¦Safe state', 'What the machine does when something fails. For a pump it is OFF.¦Kuch kharab ho to machine kya kare. Pump ke liye OFF.'],
    ['Feedback¦Feedback', 'A sensor that shows whether the action worked.¦Aisa sensor jo dikhaye ke kaam hua ya nahi.'],
    ['Manual override¦Manual override', 'A normal switch with which a person can always stop or start the machine.¦Aam switch jis se insaan machine ko hamesha rok ya chala sakta hai.']], [
    ['The four questions', 'ask the four questions¦Chaar sawal poochho', ['Your teacher gives these four questions. The first one is the most important, because the place of the AI decides the board and the link.¦Tumhare teacher yeh chaar sawal dete hain. Pehla sab se ahem hai, kyunke AI ki jagah se board aur link tay hote hain.']],
    ['The four class scenarios, solved by your teacher', 'study the four designs of your teacher¦Teacher ke chaar designs dekho', ['In each design the AI lives in another place. Look at the last column: every design has one safety point that the teacher expects.¦Har design mein AI alag jagah hai. Aakhri column dekho: har design mein ek safety point hai jo teacher chahte hain.']],
    ['Fill the boxes: three finished examples', 'fill the seven boxes¦Saat boxes bharo', ['This is the shape of a full answer. Draw these seven rows on your page and fill them for the story in the question.¦Yeh poore jawab ki shakal hai. Yeh saat rows apne page par banao aur sawal ki kahani ke liye bharo.']],
    ['Practice designs for the other five scenarios', 'practise five more¦Paanch aur practice karo', []]]);

  R('ai-scen', [
    ['FR, NFR¦FR, NFR', 'FR says what the system does. NFR says how well, with a number.¦FR batata hai system kya karta hai. NFR batata hai kitna achha, number ke saath.'],
    ['Score¦Score', 'How sure the model is, from 0 to 1. A score of 0.9 means 90%.¦Model kitna sure hai, 0 se 1 tak. Score 0.9 matlab 90%.'],
    ['Trade-off¦Trade-off', 'You win one thing and lose another. A good answer names both.¦Ek cheez milti hai aur doosri jati hai. Achha jawab dono batata hai.'],
    ['Edge¦Edge', 'The AI runs near the device and not on a far server.¦AI device ke qareeb chalta hai, door ke server par nahi.']], [
    ['Step 1: the goal in one line', 'write the goal in one line¦Maqsad ek line mein likho', ['The examiner must understand in ten seconds what you are building.¦Examiner ko das second mein samajh aana chahiye ke tum kya bana rahe ho.']],
    ['Step 2: functional requirements', 'write the functional requirements¦Functional requirements likho', ['Follow the data: a car comes, the plate is read, it is compared, the gate acts, the result is saved. Write one sentence for each.¦Data ko dekho: car aati hai, plate parhi jati hai, compare hoti hai, gate kaam karta hai, result save hota hai. Har ek ke liye ek jumla likho.']],
    ['Step 3: non-functional requirements', 'write limits with numbers¦Numbers wali hadein likho', ['You may choose the numbers yourself. They only have to make sense for the story.¦Numbers tum khud chun sakte ho. Bas kahani ke hisaab se theek hone chahiye.']],
    ['Step 4: where does the AI run?', 'decide where the AI runs¦Tay karo AI kahan chalega', ['Look for the word in the story that decides it. Here it is: “The Internet is sometimes off.”¦Kahani mein woh baat dhoondo jo tay karti hai. Yahan yeh hai: “Internet kabhi kabhi band hota hai.”']],
    ['Step 5: which models?', 'choose the models¦Models chuno', ['Two jobs need two models. The first one finds the plate in the picture. The second one reads the letters on it.¦Do kaamon ke liye do models. Pehla tasveer mein plate dhoondta hai. Doosra us par letters parhta hai.']],
    ['Step 6: the drawing', 'draw the system¦System banao', ['Every box needs a name, and every arrow needs a direction and a label.¦Har box ko naam chahiye, aur har arrow ko direction aur label.']],
    ['Step 7: the page for the guard', 'plan the page for the guard¦Guard ka page plan karo', ['The guard is not a programmer. The page must show the picture, the answer and how sure the AI is.¦Guard programmer nahi. Page par tasveer, jawab aur AI ka yaqeen nazar aana chahiye.']],
    ['Step 8: what if something fails?', 'say what happens when something fails¦Batao kuch kharab ho to kya hoga', ['Many students stop before this step. It is easy to write and gives sure marks.¦Bohat students is se pehle ruk jate hain. Yeh likhna aasan hai aur pakke marks deta hai.']],
    ['Trade-offs: what did you give up?', 'name the trade-offs¦Trade-offs batao', ['No design is perfect. Write for each decision what the other choice was and why you did not take it.¦Koi design perfect nahi. Har faisle ke liye likho doosra raasta kya tha aur kyun nahi liya.']]]);

  R('ai-api', [
    ['API¦API', 'Application programming interface. A fixed way in which one program asks another program for something.¦Application programming interface. Woh tay tareeqa jis se ek program doosre se kuch maangta hai.'],
    ['Client, server¦Client, server', 'The client asks. The server waits and answers.¦Client poochhta hai. Server intezar karta hai aur jawab deta hai.'],
    ['Endpoint¦Endpoint', 'An address of the server for one job, for example <code>/predict</code>.¦Ek kaam ke liye server ka address, jaise <code>/predict</code>.'],
    ['GET, POST¦GET, POST', 'GET asks for information. POST sends data to the server so that it does some work.¦GET maloomat maangta hai. POST server ko data bhejta hai taake woh kaam kare.'],
    ['JSON¦JSON', 'A text format for data. Example: <code>{"temperature": 31.5}</code>.¦Data ka text format. Misaal: <code>{"temperature": 31.5}</code>.'],
    ['Status code¦Status code', 'A number in every answer that says how it went. 200 means success.¦Har jawab mein number jo batata hai kaisa raha. 200 matlab kamyabi.'],
    ['Port¦Port', 'A number that belongs to one running program, for example 8000.¦Aisa number jo ek chalte program ka hai, jaise 8000.']], [
    ['', 'follow one request¦Ek request ko dekho', ['The client sends a request. The server checks the data, asks the model and sends the answer back. The client does not need to know anything about the model.¦Client request bhejta hai. Server data check karta hai, model se poochhta hai aur jawab wapas bhejta hai. Client ko model ke baare mein kuch jaanne ki zaroorat nahi.']],
    ['Where can people reach it?', 'decide who can reach the server¦Tay karo server tak kaun pohanch sakta hai', ['The word <b>host</b> means the address on which the server listens. You choose it when you start the server.¦Lafz <b>host</b> ka matlab woh address jis par server sunta hai. Server chalate waqt tum isay chunte ho.']],
    ['Good rules for a model endpoint', 'follow the rules for a good endpoint¦Achhe endpoint ke rules follow karo', ['An endpoint can give an answer and still be badly built. These rules make it fast, correct and safe.¦Endpoint jawab de kar bhi bura bana ho sakta hai. Yeh rules isay tez, sahi aur mehfooz banate hain.']]], { noWords: 1 });

  R('ai-pack', [
    ['Script¦Script', 'Your Python file, for example <code>main.py</code>.¦Tumhari Python file, jaise <code>main.py</code>.'],
    ['Library¦Library', 'Ready code that you import, for example numpy.¦Tayyar code jo import karte ho, jaise numpy.'],
    ['.exe¦.exe', 'A program file of Windows. A double-click starts it.¦Windows ki program file. Double-click se chalti hai.'],
    ['PyInstaller¦PyInstaller', 'The tool that packs your script, Python and the libraries together.¦Woh tool jo script, Python aur libraries ko ek saath pack karta hai.'],
    ['venv¦venv', 'A private Python for one project with its own packages.¦Ek project ka private Python apne packages ke saath.']], [
    ['', 'choose one folder or one file¦Ek folder ya ek file chuno', ['PyInstaller can give you two results: a folder with many files, or one single file. Start with the folder, because there you can see what is missing.¦PyInstaller do nateeje de sakta hai: bohat files wala folder, ya ek hi file. Folder se shuru karo, kyunke wahan nazar aata hai kya kam hai.']],
    [null, 'type the commands¦Commands type karo', ['These are the commands for a real project with a model file.¦Yeh model file wale asli project ki commands hain.'], '', ['ai-packcmd']],
    ['What is inside and what is not?', 'know what is missing¦Jaano kya nahi hota', ['PyInstaller reads your import lines and packs what it finds there. It does not know which files your program opens later.¦PyInstaller import lines parhta hai aur jo wahan mile woh pack karta hai. Usay nahi pata program baad mein kaun si files kholta hai.']],
    ['Checklist before you share it', 'check it before you share it¦Dene se pehle check karo', ['The program always runs on your own computer, because everything is installed there. So the real test is another computer.¦Program tumhare computer par hamesha chalta hai, kyunke wahan sab installed hai. Is liye asli test doosra computer hai.']],
    ['Common problems', 'repair common problems¦Aam masle theek karo', ['When you see one of these messages, look here first.¦In mein se koi message dekho to pehle yahan dekho.']],
    ['Development or real use?', 'know the difference to real use¦Asli use ka farq jaano', []]]);
})();
