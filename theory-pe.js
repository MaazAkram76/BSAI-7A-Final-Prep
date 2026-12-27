// Prompt Engineering theory: the words, the steps and the full sentences of all lessons.
(function () {
  const { redo: R, ps } = K;

  R('pe-trans', [
    ['Token¦Token', 'A small piece of text. It can be a word or a part of a word. The model reads and writes tokens, not letters.¦Text ka chhota tukra. Yeh lafz ya lafz ka hissa ho sakta hai. Model letters nahi, tokens parhta aur likhta hai.'],
    ['Vector¦Vector', 'A list of numbers. Inside the model every token is a vector.¦Numbers ki list. Model ke andar har token ek vector hai.'],
    ['RNN, LSTM¦RNN, LSTM', 'The older models. They read a sentence one word after another and keep one small memory. LSTM is a better kind of RNN.¦Purane models. Yeh jumla ek ek lafz kar ke parhte hain aur ek chhoti memory rakhte hain. LSTM behtar qism ka RNN hai.'],
    ['Attention¦Attention', 'The method with which each word decides which other words matter to it, and how much.¦Woh tareeqa jis se har lafz tay karta hai ke kaun se doosre lafz us ke liye ahem hain, aur kitne.'],
    ['Encoder¦Encoder', 'The part of the Transformer that reads the input.¦Transformer ka woh hissa jo input parhta hai.'],
    ['Decoder¦Decoder', 'The part that writes the output, one token after another.¦Woh hissa jo output likhta hai, ek ek token.'],
    ['Context vector¦Context vector', 'The last memory of an RNN. One list of fixed size that must hold the whole input.¦RNN ki aakhri memory. Fixed size ki ek list jis mein poora input samana hota hai.'],
    ['Softmax¦Softmax', 'A calculation that turns any numbers into chances that add up to 1.¦Aisa hisaab jo numbers ko chances banata hai jin ka jama 1 hota hai.']], [
    ['What was wrong with RNN and LSTM?', 'understand the problem of the old models¦Purane models ka masla samjho', ['The Transformer was made to repair the RNN. So first look at the four things that were wrong. Translation is a good example: one text goes in, and another text comes out. This is called <b>sequence-to-sequence</b>.¦Transformer RNN ko theek karne ke liye bana. Is liye pehle chaar kharabiyan dekho. Translation achhi misaal hai: ek text andar jata hai, doosra bahar aata hai. Isay <b>sequence-to-sequence</b> kehte hain.']],
    ['The architecture', 'follow the text through the model¦Text ko model mein dekho', ['The drawing looks hard, but it has only two halves. The left half reads. The right half writes. Read the list below and put your finger on each box.¦Drawing mushkil lagti hai, lekin sirf do hisse hain. Left wala parhta hai. Right wala likhta hai. Neeche ki list parho aur har box par ungli rakho.']],
    ['The small parts', 'know the small parts¦Chhote parts jaano', ['In the drawing you see “Add &amp; Norm” and “Feed Forward” again and again. The exam asks what they are good for.¦Drawing mein “Add &amp; Norm” aur “Feed Forward” bar bar aate hain. Exam poochhta hai yeh kis kaam ke hain.']],
    ['Why position is needed', 'understand why the position is added¦Samjho position kyun jori jati hai', ['An RNN reads one word after another, so it knows the order. A Transformer reads all words at once, so it does not know which word came first.¦RNN ek ek lafz parhta hai, is liye tarteeb jaanta hai. Transformer saare lafz ek saath parhta hai, is liye nahi jaanta kaun sa pehle aaya.']],
    ['Example: “I love cats” to Urdu', 'translate one sentence¦Ek jumla translate karo', ['Now watch the decoder. It writes one word, looks at the input again, and writes the next word.¦Ab decoder dekho. Yeh ek lafz likhta hai, input ko dobara dekhta hai, aur agla lafz likhta hai.']],
    ['RNN against Transformer', 'compare both models¦Dono models ka muqabla karo', ['“Compare RNN and Transformer” is a usual exam question. These four rows are the answer.¦“RNN aur Transformer ka muqabla karo” aam exam sawal hai. Yeh chaar rows jawab hain.']],
    ['What is still hard for a Transformer', 'know the limits¦Hadein jaano', ['Every word looks at every other word. If the text is two times as long, the work is four times as much. The sum shows it.¦Har lafz har doosre lafz ko dekhta hai. Text do guna lamba ho to kaam chaar guna. Sum yeh dikhata hai.']]], { drop: ['Words you need'] });

  R('pe-attn', [
    ['Score¦Score', 'A number that says how well two words fit together.¦Aisa number jo batata hai do lafz aapas mein kitne fit hain.'],
    ['Weight¦Weight', 'The score after softmax. It says which part of the attention a word gets, for example 0.7 or 70%.¦Softmax ke baad ka score. Yeh batata hai lafz ko attention ka kitna hissa milta hai, jaise 0.7 yani 70%.'],
    ['Dot product¦Dot product', 'Multiply two lists place by place and add. (1, 2) · (3, 4) = 1 × 3 + 2 × 4 = 11.¦Do lists ko jagah jagah multiply karo aur jama karo. (1, 2) · (3, 4) = 1 × 3 + 2 × 4 = 11.'],
    ['d¦d', 'How many numbers are in one key. √d is its square root. If d = 64, then √d = 8.¦Ek key mein kitne numbers hain. √d us ka square root hai. d = 64 ho to √d = 8.'],
    ['Head¦Head', 'One complete set of Q, K and V. A model uses many heads at the same time.¦Q, K aur V ka ek poora set. Model ek saath bohat heads use karta hai.'],
    ['Mask¦Mask', 'A rule that hides later words.¦Aisa rule jo baad wale lafz chhupata hai.']], [
    ['', 'meet Q, K and V¦Q, K aur V se milo', ['Each word gets three lists of numbers. With the first it asks, with the second it can be found, and with the third it gives its information.¦Har lafz ko numbers ki teen lists milti hain. Pehli se poochhta hai, doosri se mil sakta hai, aur teesri se maloomat deta hai.']],
    ['The four steps', 'calculate attention in four moves¦Chaar kaamon mein attention nikalo', ['First understand the four moves in words. Then read the formula: it says the same. QK<sup>T</sup> means that every query is compared with every key.¦Pehle chaar kaam lafzon mein samjho. Phir formula parho: yeh wahi kehta hai. QK<sup>T</sup> ka matlab har query har key se compare hoti hai.']],
    ['Three kinds of attention', 'separate the three kinds¦Teen qismein alag karo', ['The calculation is always the same. Only two things change: where Q comes from, and where K and V come from.¦Hisaab hamesha wahi hai. Sirf do cheezein badalti hain: Q kahan se aata hai, aur K aur V kahan se.']],
    ['The mask', 'hide the later words¦Baad wale lafz chhupao', ['The decoder writes from left to right. So it must not see words that are not written yet.¦Decoder left se right likhta hai. Is liye usay woh lafz nahi dikhne chahiye jo abhi likhe nahi gaye.']],
    ['Multi-head attention', 'use several heads¦Kai heads use karo', []]]);

  R('pe-arch', [
    ['LLM¦LLM', 'Large language model. A very large model that is trained on huge amounts of text.¦Large language model. Bohat bara model jo bohat zyada text par train hota hai.'],
    ['Parameter¦Parameter', 'One learned number inside the model. GPT-3 has 175 billion of them.¦Model ke andar ek seekha hua number. GPT-3 mein 175 arab hain.'],
    ['Encoder only¦Encoder only', 'A model that only reads. Each word can look at the whole sentence.¦Aisa model jo sirf parhta hai. Har lafz poora jumla dekh sakta hai.'],
    ['Decoder only¦Decoder only', 'A model that writes the next word. Each word can look only at the words before it.¦Aisa model jo agla lafz likhta hai. Har lafz sirf apne se pehle wale dekh sakta hai.'],
    ['Inference¦Inference', 'Using a finished model. The weights do not change any more.¦Tayyar model ko use karna. Weights ab nahi badalte.'],
    ['Open weight¦Open weight', 'You may download the numbers of the model and run it on your own computer.¦Model ke numbers download kar ke apne computer par chala sakte ho.']], [
    ['The three families', 'separate the three families¦Teen families alag karo', ['The original Transformer has an encoder and a decoder. Later people asked: do we always need both? So three families were born. The pictures show what each word can see.¦Asal Transformer mein encoder aur decoder dono hain. Baad mein logon ne poochha: kya hamesha dono chahiye? Is tarah teen families bani. Tasveerein dikhati hain har lafz kya dekh sakta hai.']],
    ['How we got from the Transformer to chatbots', 'follow the history¦History dekho', ['Learn the order of the names. The years help you to explain why the models became larger and larger.¦Naamon ki tarteeb yaad karo. Saal yeh samjhane mein madad karte hain ke models kyun bare hote gaye.']],
    ['What makes it “large”?', 'explain the word “large”¦Lafz “large” samjhao', ['The word “large” has three meanings here, and a full answer names all three: many parameters, much data and much computing power.¦Yahan “large” ke teen matlab hain, aur poora jawab teeno batata hai: bohat parameters, bohat data aur bohat computing power.']],
    ['From a trained model to a real app', 'bring the model to the users¦Model ko users tak pohanchao', ['A trained model is only a huge file with numbers. Several more moves are needed before somebody can chat with it.¦Trained model sirf numbers ki bohat bari file hai. Kisi ke chat karne se pehle kuch aur kaam chahiye.']],
    ['Context window', 'calculate the context window¦Context window ka hisaab karo', []]]);

  R('pe-decode', [
    ['Chance (probability)¦Chance (probability)', 'A number from 0 to 1. A chance of 0.5 means 50 of 100 times.¦0 se 1 tak ka number. Chance 0.5 matlab 100 mein se 50 baar.'],
    ['Decoding¦Decoding', 'The rule that picks the next token from the list of chances.¦Woh rule jo chances ki list se agla token chunta hai.'],
    ['Autoregressive¦Autoregressive', 'The model writes one token, adds it to the text and reads the whole text again for the next one.¦Model ek token likhta hai, usay text mein jorta hai aur agle ke liye poora text dobara parhta hai.'],
    ['Deterministic¦Deterministic', 'The same input always gives the same output.¦Wahi input hamesha wahi output deta hai.'],
    ['Sampling¦Sampling', 'Picking by chance. A token with 0.5 wins about half of the time.¦Chance se chunna. 0.5 wala token taqreeban aadhi baar jeetta hai.']], [
    ['One token at a time', 'see the loop¦Loop dekho', ['The model never plans a whole sentence. It answers one small question again and again: which token comes next?¦Model kabhi poora jumla plan nahi karta. Yeh ek chhota sawal bar bar hal karta hai: agla token kaun sa hai?']],
    ['The strategies', 'learn the five strategies¦Paanch strategies seekho', ['All five start from the same list of chances. They only differ in how they pick from it.¦Paanchon ek hi chances ki list se shuru hoti hain. Farq sirf chunne ka hai.']],
    ['Greedy against beam search', 'compare greedy and beam search¦Greedy aur beam search ka muqabla karo', ['Greedy always takes the best word now. But the best first word does not always lead to the best sentence. The table gives the chances after “The exam was”.¦Greedy hamesha abhi ka sab se achha lafz leta hai. Lekin sab se achha pehla lafz hamesha sab se achhe jumle tak nahi le jata. Table “The exam was” ke baad ke chances deti hai.']],
    ['Sampling with a random number', 'pick with a random number¦Random number se chuno', ['How does a computer pick by chance? It puts the chances next to each other on a line from 0 to 1. Then it draws a random number r and looks where r falls.¦Computer chance se kaise chunta hai? Yeh chances ko 0 se 1 tak ek line par saath saath rakhta hai. Phir random number r leta hai aur dekhta hai r kahan girta hai.']],
    ['Temperature', 'change the chances with temperature¦Temperature se chances badlo', ['The formula looks hard. It says only two things: take each chance to the power 1/T, and then divide by the new total, so that the sum is 1 again.¦Formula mushkil lagta hai. Yeh sirf do baatein kehta hai: har chance ki power 1/T lo, phir naye total se divide karo taake jama dobara 1 ho.']],
    ['Top-k and top-p', 'cut the list¦List kaato', ['Sampling can pick a very strange token once in a while. Top-k and top-p remove the bad tokens before the pick.¦Sampling kabhi kabhi bohat ajeeb token chun sakti hai. Top-k aur top-p chunne se pehle bure tokens hata dete hain.']],
    ['Which one for which job?', 'choose the strategy for the job¦Kaam ke liye strategy chuno', ['First ask: is there one right answer, or are many answers fine? One right answer needs a safe strategy. A story may use a creative one.¦Pehle poochho: ek sahi jawab hai, ya bohat theek hain? Ek sahi jawab ko safe strategy chahiye. Kahani creative wali use kar sakti hai.']]]);

  R('pe-prompt', [
    ['Prompt¦Prompt', 'The text that you give to the model.¦Woh text jo tum model ko dete ho.'],
    ['Prompt engineering¦Prompt engineering', 'Writing and improving prompts until the answers are good every time.¦Prompts likhna aur behtar karna jab tak jawab har baar achhe na hon.'],
    ['Constraint¦Constraint', 'A limit or a rule, for example “maximum 80 words”.¦Had ya rule, jaise “maximum 80 words”.'],
    ['Delimiter¦Delimiter', 'A marker that shows where your data starts and where it ends.¦Aisa nishan jo dikhaye data kahan shuru aur kahan khatam hota hai.'],
    ['Shot¦Shot', 'A solved example inside the prompt. Zero-shot means no example.¦Prompt ke andar hal ki hui misaal. Zero-shot matlab koi misaal nahi.'],
    ['Template¦Template', 'A prompt with empty places that you fill again and again.¦Khaali jagahon wala prompt jo bar bar bharte ho.']], [
    ['The seven parts', 'learn the seven parts¦Saat hisse seekho', ['A good prompt answers the questions that a new worker would ask. Who am I? What is this about? What must I do? What must I avoid? What should the result look like?¦Achha prompt woh sawal hal karta hai jo naya worker poochhta. Main kaun hoon? Yeh kis baare mein hai? Kya karna hai? Kis se bachna hai? Result kaisa ho?']],
    ['Weak and strong', 'make a weak prompt strong¦Kamzor prompt ko mazboot banao', ['The exam often gives a weak prompt and asks you to improve it. Look what was added in each row.¦Exam aksar kamzor prompt deta hai aur behtar karne ko kehta hai. Dekho har row mein kya joda gaya.']],
    ['Delimiters', 'separate orders from data¦Hukum aur data alag karo', []],
    ['Basic techniques', 'choose a technique¦Technique chuno', ['The first three differ only in the number of examples: none, one, or several.¦Pehli teen mein farq sirf misaalon ki tadad ka hai: koi nahi, ek, ya kai.']],
    ['Test and improve', 'test the prompt¦Prompt test karo', ['One good answer can be luck. So test the prompt on several inputs, and change only one thing at a time.¦Ek achha jawab qismat ho sakta hai. Is liye prompt ko kai inputs par test karo, aur ek waqt mein ek hi cheez badlo.']],
    ['Settings and risks', 'know the settings and the risks¦Settings aur khatre jaano', ['Besides the text of the prompt you can change some settings. And there are three risks that you must know by name.¦Prompt ke text ke ilawa kuch settings badal sakte ho. Aur teen khatre hain jin ke naam yaad hone chahiye.']]]);

  R('pe-cot', [
    ['Reasoning¦Reasoning', 'Finding an answer through several steps of thinking.¦Sochne ke kai steps se jawab nikalna.'],
    ['Chain of thought (CoT)¦Chain of thought (CoT)', 'The model writes its steps before the answer.¦Model jawab se pehle apne steps likhta hai.'],
    ['Run¦Run', 'To send the prompt to the model one time.¦Prompt ko model ko ek baar bhejna.'],
    ['Majority vote¦Majority vote', 'You take the answer that comes most often.¦Woh jawab lete ho jo sab se zyada baar aaye.']], [
    ['Chain of thought (CoT)', 'let the model write its steps¦Model ko steps likhne do', ['You add one short sentence to the prompt: “Think step by step.” Look at the difference in the answer.¦Prompt mein ek chhota jumla jorte ho: “Think step by step.” Jawab mein farq dekho.']],
    ['All methods in one table', 'see all six methods¦Saare chhe tareeqe dekho', ['Do not learn all of them at once. Read the table one time now. The next steps explain them one by one. Then come back.¦Sab ek saath yaad mat karo. Abhi table ek baar parho. Agle steps ek ek kar ke samjhate hain. Phir wapas aao.']],
    ['Self-consistency', 'ask several times and vote¦Kai baar poochho aur vote karo', ['One chain can contain a mistake. If you make five chains, most of them usually reach the right answer.¦Ek chain mein ghalti ho sakti hai. Paanch chains banao to aksar zyada tar sahi jawab tak pohanchti hain.']],
    ['Least-to-most', 'go from the easy part to the hard part¦Aasan hisse se mushkil tak jao', ['The model first writes a list of smaller questions. Then it solves them in order. Each answer is used in the next question.¦Model pehle chhote sawalon ki list likhta hai. Phir tarteeb se hal karta hai. Har jawab agle sawal mein use hota hai.']],
    ['Step-back', 'ask for the rule first¦Pehle rule poochho', ['Sometimes a question has many details, and the model gets lost in them. Then first ask which general rule belongs to the question.¦Kabhi sawal mein bohat tafseel hoti hai aur model us mein kho jata hai. Tab pehle poochho kaun sa aam rule is sawal ka hai.']],
    ['Prompt chaining', 'join several prompts¦Kai prompts joro', ['Here you do not send one large prompt. You send several small ones, and your program carries the result from one to the next.¦Yahan ek bara prompt nahi bhejte. Kai chhote bhejte ho, aur program ek ka result agle ko deta hai.']],
    ['Pairs that students mix up', 'separate the pairs that students mix¦Milte julte jore alag karo', ['These methods sound alike. The exam likes to ask for the difference.¦Yeh tareeqe milte julte lagte hain. Exam ko farq poochhna pasand hai.']]],
    { swap: { 'One run with steps / many runs and a vote': 'CoT is one run with written steps. Self-consistency is many runs and then a vote¦CoT likhe hue steps wala ek run hai. Self-consistency bohat runs aur phir vote hai', 'Parts depend on each other / parts can be separate': 'In least-to-most the parts depend on each other. In decomposition the parts can be separate¦Least-to-most mein hisse ek doosre par depend karte hain. Decomposition mein alag ho sakte hain', 'Vote on final answers / score and continue half-finished ideas': 'Self-consistency votes on finished answers. Tree of Thought gives points to unfinished ideas and continues the best ones¦Self-consistency tayyar jawabon par vote karti hai. Tree of Thought adhoore ideas ko points deta hai aur behtareen ko aage le jata hai', 'Only thinking / thinking and using tools': 'CoT only thinks. ReAct thinks and also uses tools¦CoT sirf sochta hai. ReAct sochta bhi hai aur tools bhi use karta hai' } });

  R('pe-react', [
    ['Tool¦Tool', 'A function that your program can run for the model, for example a web search or a calculator.¦Aisa function jo program model ke liye chala sakta hai, jaise web search ya calculator.'],
    ['Thought¦Thought', 'The model writes what it needs next.¦Model likhta hai ke aage kya chahiye.'],
    ['Action¦Action', 'The model writes which tool to use and with which input.¦Model likhta hai kaun sa tool aur kis input ke saath.'],
    ['Observation¦Observation', 'The result of the tool. Your program gives it back to the model.¦Tool ka result. Program yeh model ko wapas deta hai.'],
    ['Branch¦Branch', 'One of several possible ways to go on.¦Aage jane ke kai raaston mein se ek.']], [
    ['', 'choose by the problem¦Masle ke hisaab se chuno', ['Each method repairs another weakness. So do not ask which method is the best. Ask what goes wrong with a simple prompt.¦Har tareeqa alag kamzori theek karta hai. Is liye yeh mat poochho kaun sa sab se achha hai. Poochho saade prompt mein kya kharab hota hai.']],
    ['ReAct = Reason + Act', 'think and use a tool with ReAct¦ReAct se socho aur tool use karo', ['An LLM alone does not know the weather of today, and it often makes mistakes in long sums. With ReAct it can ask for help.¦Akela LLM aaj ka mausam nahi jaanta, aur lambe sums mein aksar ghalti karta hai. ReAct se woh madad maang sakta hai.']],
    ['Tree of Thought', 'compare several ideas with Tree of Thought¦Tree of Thought se kai ideas dekho', ['Chain of thought follows one path. If the first step is bad, everything after it is bad. Tree of Thought tries several first steps and goes on only with the best ones.¦Chain of thought ek raaste par chalta hai. Pehla step kharab ho to baad ka sab kharab. Tree of Thought kai pehle steps try karta hai aur sirf behtareen ke saath aage barhta hai.']],
    ['Self-reflection and critique-and-revise', 'let the model repair its own text¦Model ko apna text theek karne do', ['The first draft is often average. You send three prompts, one after another.¦Pehla draft aksar darmiyana hota hai. Teen prompts ek ke baad ek bhejte ho.']],
    ['Multi-prompt workflow', 'plan several prompts¦Kai prompts plan karo', ['A large job is easier in several small prompts. The result of each prompt goes into the next one, and you can check it in between.¦Bara kaam kai chhote prompts mein aasan hai. Har prompt ka result agle mein jata hai, aur beech mein check kar sakte ho.']],
    ['Which technique fits?', 'find the technique from the clue¦Ishare se technique pehchano', ['The exam gives a situation and asks for the technique. Every situation has a clue. Cover the right column and practise.¦Exam situation deta hai aur technique poochhta hai. Har situation mein ishara hota hai. Right column chhupao aur practice karo.']]]);

  R('pe-struct', [
    ['Structured output¦Structured output', 'An answer in a fixed form that a program can read.¦Fixed shakal ka jawab jo program parh sake.'],
    ['JSON¦JSON', 'A text format with names and values: <code>{"size": "large"}</code>.¦Naam aur values wala text format: <code>{"size": "large"}</code>.'],
    ['Key, value¦Key, value', 'In <code>"size": "large"</code> the key is size and the value is large.¦<code>"size": "large"</code> mein key size hai aur value large.'],
    ['Schema¦Schema', 'The rules for the form: which keys must be there and what kind of value fits.¦Form ke rules: kaun si keys zaroori hain aur kis qism ki value fit hai.'],
    ['Function calling¦Function calling', 'The model writes which function should run and with which values. Your code runs it.¦Model likhta hai kaun sa function kin values ke saath chale. Chalata tumhara code hai.']], [
    ['One fact, three forms', 'see the same fact in three forms¦Wahi baat teen shaklon mein dekho', ['All three texts below say the same: Ali has an A in the course AI 232. Look at the signs around the words.¦Neeche teeno texts wahi kehte hain: Ali ka course AI 232 mein A hai. Lafzon ke gird nishan dekho.']],
    ['', 'get JSON from a model¦Model se JSON lo', ['There are three ways to get a fixed form from a model. They go from weak to strong.¦Model se fixed shakal lene ke teen tareeqe hain. Kamzor se mazboot ki taraf.']],
    ['A schema', 'write the rules¦Rules likho', []],
    ['How constrained generation works', 'force the right form¦Sahi shakal par majboor karo', []],
    ['Function calling', 'let the model ask for a function¦Model ko function maangne do', ['Two sides take part here: the model and your code. In each line, ask yourself who does this move.¦Yahan do sides hain: model aur tumhara code. Har line mein khud se poochho yeh kaam kaun karta hai.']]]);

  R('pe-embed', [
    ['Embedding¦Embedding', 'A list of numbers that stands for the meaning of a text.¦Numbers ki list jo text ke matlab ko dikhati hai.'],
    ['Vector¦Vector', 'Another word for such a list of numbers.¦Numbers ki aisi list ka doosra naam.'],
    ['Dimension¦Dimension', 'How many numbers the list has, for example 384.¦List mein kitne numbers hain, jaise 384.'],
    ['Semantic¦Semantic', 'About the meaning, not about the letters.¦Matlab ke baare mein, letters ke baare mein nahi.'],
    ['Cosine similarity¦Cosine similarity', 'A number from −1 to 1. It says how much two vectors point in the same direction.¦−1 se 1 tak ka number. Yeh batata hai do vectors kitna ek hi taraf hain.']], [
    ['', 'measure how similar two texts are¦Naapo do texts kitne milte hain', ['A computer cannot feel that “refund” and “money back” are similar. But it can compare numbers. So first the texts become vectors, and then we compare the vectors.¦Computer mehsoos nahi kar sakta ke “refund” aur “money back” milte julte hain. Lekin numbers compare kar sakta hai. Is liye pehle texts vectors bante hain, phir vectors ka muqabla hota hai.']],
    [null, 'calculate it by hand and in Python¦Haath se aur Python mein nikalo', ['Do the sum on paper first. Then type the program. It does the same three moves: dot product, lengths, division.¦Pehle sum kaghaz par karo. Phir program type karo. Yeh wahi teen kaam karta hai: dot product, lengths, division.'], '', ['pe-cos', 'pe-coscode']],
    ['Vector database', 'store many vectors¦Bohat se vectors rakho', ['With thousands of texts you need a special store that finds the nearest vectors quickly. This store is called a <b>vector database</b>.¦Hazaron texts ke saath khaas store chahiye jo sab se qareeb vectors jaldi dhoonde. Is store ko <b>vector database</b> kehte hain.']]]);

  R('pe-rag', [
    ['RAG¦RAG', 'Retrieval-augmented generation. The system finds the right text first, and the model answers from it.¦Retrieval-augmented generation. System pehle sahi text dhoondta hai, phir model us se jawab deta hai.'],
    ['Retrieve¦Retrieve', 'To find the texts that fit the question.¦Sawal se milte texts dhoondna.'],
    ['Chunk¦Chunk', 'A small piece of a document.¦Document ka chhota tukra.'],
    ['Overlap¦Overlap', 'The part that two neighbour chunks share, so that no sentence is cut in two.¦Do saath wale chunks ka mushtarka hissa, taake jumla beech se na kate.'],
    ['Context¦Context', 'The texts that you put into the prompt together with the question.¦Woh texts jo sawal ke saath prompt mein daalte ho.'],
    ['k¦k', 'How many chunks the search gives back, for example 3.¦Search kitne chunks wapas deti hai, jaise 3.']], [
    ['Why it is needed', 'follow the seven moves of RAG¦RAG ke saat kaam dekho', ['Look at the picture in two parts. The top row prepares the documents and runs only one time. The bottom row runs for every question.¦Tasveer ko do hisson mein dekho. Upar wali row documents tayyar karti hai aur sirf ek baar chalti hai. Neeche wali har sawal par chalti hai.']],
    ['The most important prompt', 'write the prompt of a RAG system¦RAG system ka prompt likho', ['The words “Answer ONLY from the context” are the heart of RAG. Without them the model mixes in things that it remembers.¦“Answer ONLY from the context” RAG ka dil hai. Is ke baghair model apni yaad ki cheezein mila deta hai.']],
    ['Chunk size and overlap', 'cut the text¦Text kaato', ['How many chunks does a text give? You find the formula with a small example.¦Ek text se kitne chunks bante hain? Formula chhoti misaal se nikalta hai.'], '', ['pe-chunks']],
    ['Wrong answer? Find the part that failed', 'find the part that failed¦Woh hissa dhoondo jo nakaam hua', ['A RAG system has two halves: the search and the writing. When an answer is wrong, find out which half made the mistake.¦RAG system ke do hisse hain: search aur likhna. Jawab ghalat ho to pata karo ghalti kis hisse ki hai.']],
    ['RAG or fine-tuning?', 'choose RAG or fine-tuning¦RAG ya fine-tuning chuno', ['<b>Fine-tuning</b> means training the model a little more with your own examples. It changes the model. RAG changes only the prompt.¦<b>Fine-tuning</b> matlab model ko apni misaalon se thora aur train karna. Yeh model ko badalta hai. RAG sirf prompt badalta hai.']]]);

  R('pe-advrag', [
    ['Keyword search¦Keyword search', 'Finds texts that contain the same words.¦Woh texts dhoondti hai jin mein wahi lafz hon.'],
    ['Semantic search¦Semantic search', 'Finds texts with a similar meaning.¦Milte julte matlab wale texts dhoondti hai.'],
    ['Hybrid¦Hybrid', 'Both together.¦Dono ek saath.'],
    ['Rank¦Rank', 'The place in a result list: 1 is the best.¦Result list mein jagah: 1 sab se achha.'],
    ['Reranker¦Reranker', 'A slower and more exact model that sorts the best results again.¦Zyada exact magar aahista model jo behtareen results ko dobara sort karta hai.'],
    ['Metadata¦Metadata', 'Information about a text, for example its date or its page.¦Text ke baare mein maloomat, jaise tareekh ya page.']], [
    ['', 'see the whole way¦Poora raasta dekho', ['Simple RAG makes one search and takes the first results. Here every box repairs one weak point of that. The next steps go through the boxes one by one.¦Simple RAG ek search karta hai aur pehle results le leta hai. Yahan har box us ki ek kamzori theek karta hai. Agle steps har box ko dekhte hain.']],
    ['Better chunks', 'cut the documents better¦Documents behtar kaato', ['If a chunk ends in the middle of a sentence, its meaning is lost. So choose the cut carefully.¦Chunk jumle ke beech khatam ho to matlab khatam. Is liye kaatne ki jagah soch kar chuno.']],
    ['Metadata', 'filter before you search¦Search se pehle filter karo', []],
    ['Hybrid search', 'join two searches¦Do searches joro', ['Now you have two result lists. How do you make one list from them? The usual method is RRF.¦Ab do result lists hain. In se ek list kaise bane? Aam tareeqa RRF hai.'], '', ['pe-rrf']],
    ['Reranking', 'sort the best results again¦Behtareen results dobara sort karo', ['The first search is fast but not very exact. A reranker is exact but slow. So the fast one looks at all texts, and the slow one looks only at the best.¦Pehli search tez hai lekin zyada exact nahi. Reranker exact hai lekin slow. Is liye tez wali saare texts dekhti hai, aur slow wala sirf behtareen.']],
    ['Better questions', 'improve the question¦Sawal behtar karo', ['Users write short and unclear questions. The system can improve the question before it searches.¦Users chhote aur ghair wazeh sawal likhte hain. System search se pehle sawal behtar kar sakta hai.']],
    ['Measure it', 'measure the search¦Search ko naapo', ['<b>Precision@k</b> asks: how many of the k found chunks are useful? <b>Recall@k</b> asks: how many of all useful chunks were found? <b>MRR</b> asks: how high in the list is the first useful chunk?¦<b>Precision@k</b> poochhta hai: mile hue k chunks mein kitne kaam ke hain? <b>Recall@k</b>: saare kaam ke chunks mein kitne mile? <b>MRR</b>: pehla kaam ka chunk list mein kitna upar hai?'], '', ['pe-prec']]]);

  R('pe-pretrain', [
    ['Pretraining¦Pretraining', 'The first and longest training of a model.¦Model ki pehli aur sab se lambi training.'],
    ['Weights¦Weights', 'The learned numbers of the model. Training changes them.¦Model ke seekhe hue numbers. Training inhein badalti hai.'],
    ['Loss¦Loss', 'A number that says how wrong the model was. 0 is perfect.¦Aisa number jo batata hai model kitna ghalat tha. 0 perfect hai.'],
    ['Label¦Label', 'The right answer for a training example.¦Training misaal ka sahi jawab.'],
    ['Base model¦Base model', 'The model after pretraining. It continues text, but it does not follow orders well.¦Pretraining ke baad ka model. Yeh text aage barhata hai, lekin hukum achhe se nahi maanta.'],
    ['ln¦ln', 'The natural logarithm. Use the ln key of your calculator.¦Natural logarithm. Calculator ki ln key use karo.']], [
    ['', ''],
    ['Where it belongs', 'see where it belongs¦Dekho yeh kahan aata hai', ['A chat model is made in several stages. Pretraining is the first one.¦Chat model kai stages mein banta hai. Pretraining pehli hai.']],
    ['Step by step', 'follow the training¦Training dekho', ['The model reads a text, guesses the next token, sees the real one and learns from the difference. This happens billions of times.¦Model text parhta hai, agla token guess karta hai, asli dekhta hai aur farq se seekhta hai. Yeh arbon baar hota hai.']],
    ['Why no human labels are needed', 'understand why nobody must write answers¦Samjho kisi ko jawab kyun nahi likhne parte', []],
    ['Two pretraining tasks', 'compare the two tasks¦Do tasks ka muqabla karo', ['GPT and BERT learn with different exercises. GPT guesses the next word. BERT fills a gap in the middle.¦GPT aur BERT alag mashqon se seekhte hain. GPT agla lafz guess karta hai. BERT beech ki khaali jagah bharta hai.']],
    ['The loss with numbers', 'calculate the loss¦Loss nikalo', ['Suppose the right word is “tea”. If the model gave “tea” a high chance, the loss is small. If it gave “tea” a low chance, the loss is large.¦Maan lo sahi lafz “tea” hai. Model ne “tea” ko zyada chance diya to loss chhota. Kam chance diya to loss bara.']],
    ['How much text?', 'calculate how much text is needed¦Nikalo kitna text chahiye', ['Researchers found a simple rule: a good model needs about 20 tokens of text for each parameter. With this rule you can calculate.¦Researchers ne aasan rule dhoonda: achhe model ko har parameter ke liye taqreeban 20 tokens chahiye. Is rule se hisaab ho sakta hai.']],
    ['The result is a base model', 'see what the model can do now¦Dekho model ab kya kar sakta hai', ['After pretraining the model knows language, but it is not an assistant yet. Look what it does with a question.¦Pretraining ke baad model zabaan jaanta hai, lekin abhi assistant nahi. Dekho sawal ke saath kya karta hai.']],
    ['Good and bad sides', 'name the good and the bad sides¦Achhi aur buri baatein batao', ['For a “discuss” question you need both columns.¦“Discuss” wale sawal ke liye dono columns chahiye.']]]);

  R('pe-sft', [
    ['SFT¦SFT', 'Supervised fine-tuning. The model trains on questions together with good answers.¦Supervised fine-tuning. Model sawalon aur achhe jawabon par train hota hai.'],
    ['Supervised¦Supervised', 'The right answer is given for every example.¦Har misaal ka sahi jawab diya hota hai.'],
    ['Instruction¦Instruction', 'An order or a question from a person.¦Insaan ka hukum ya sawal.'],
    ['Epoch¦Epoch', 'The model has seen all training examples one time.¦Model ne saari training misaalein ek baar dekh li.'],
    ['Batch¦Batch', 'A small group of examples that is trained together.¦Misaalon ka chhota group jo ek saath train hota hai.'],
    ['Overfitting¦Overfitting', 'The model remembers the examples but fails on new ones.¦Model misaalein yaad kar leta hai lekin nayi par fail hota hai.']], [
    ['', ''],
    ['Step by step', 'follow the way from base model to assistant¦Base model se assistant tak dekho', ['After pretraining the model only continues text. SFT teaches it to answer.¦Pretraining ke baad model sirf text aage barhata hai. SFT usay jawab dena sikhata hai.']],
    ['What the data looks like', 'look at the training data¦Training data dekho', ['Each example has two parts: what the user says, and the answer that a good assistant would give.¦Har misaal ke do hisse hain: user kya kehta hai, aur achha assistant kya jawab deta.']],
    ['Only the answer counts', 'calculate the loss and the steps¦Loss aur steps nikalo', []],
    ['Pretraining against SFT', 'compare pretraining and SFT¦Pretraining aur SFT ka muqabla karo', ['This table is a complete answer for a 6-mark question.¦Yeh table 6 marks ke sawal ka poora jawab hai.']],
    ['Full SFT or LoRA?', 'separate SFT and LoRA¦SFT aur LoRA ko alag karo', []],
    ['Prompt, RAG or SFT?', 'choose prompt, RAG or SFT¦Prompt, RAG ya SFT chuno', ['SFT costs money and time. So first ask what is really wrong.¦SFT mein paisa aur waqt lagta hai. Is liye pehle poochho asal mein kya kharab hai.']],
    ['What can go wrong', 'know what can go wrong¦Jaano kya kharab ho sakta hai', ['Fine-tuning can also make a model worse. Learn each problem together with its remedy.¦Fine-tuning model ko kharab bhi kar sakti hai. Har masla us ke hal ke saath yaad karo.']]]);

  R('pe-tune', [
    ['Fine-tuning¦Fine-tuning', 'Training a finished model a little more on your own examples.¦Tayyar model ko apni misaalon par thora aur train karna.'],
    ['Frozen¦Frozen', 'These numbers do not change during the training.¦Yeh numbers training mein nahi badalte.'],
    ['Matrix¦Matrix', 'A table of numbers.¦Numbers ki table.'],
    ['LoRA¦LoRA', 'Low-rank adaptation. You train two small tables and leave the big one frozen.¦Low-rank adaptation. Do chhoti tables train karte ho aur bari ko frozen rakhte ho.'],
    ['Quantization¦Quantization', 'Storing each number with fewer bits, so that the model needs less memory.¦Har number ko kam bits mein rakhna, taake model kam memory le.'],
    ['Bit, byte¦Bit, byte', '8 bits are 1 byte. A 16-bit number needs 2 bytes. A 4-bit number needs half a byte.¦8 bits ka 1 byte. 16-bit number ko 2 bytes chahiye. 4-bit number ko aadha byte.']], [
    ['', 'see the three stages¦Teen stages dekho', ['A chat model is trained in three stages. Each stage begins with the model from the stage before.¦Chat model teen stages mein train hota hai. Har stage pichhli stage ke model se shuru hoti hai.']],
    ['How a chat model is made', 'learn the names of the stages¦Stages ke naam seekho', ['The exam likes these short names. Learn for each one what the model learns from.¦Exam ko yeh chhote naam pasand hain. Har ek ke liye yaad karo model kis cheez se seekhta hai.']],
    ['LoRA', 'make fine-tuning cheap with LoRA¦LoRA se fine-tuning sasti karo', ['A large model has billions of weights. To train all of them you need several expensive GPUs. LoRA trains less than one percent of them.¦Bare model mein arbon weights hain. Sab train karne ke liye kai mehnge GPUs chahiye. LoRA ek percent se bhi kam train karta hai.'], '', ['pe-lora']],
    ['Quantization', 'make the model small with quantization¦Quantization se model chhota karo', [], '', ['pe-mem']]]);

  R('pe-rlhf', [
    ['Human in the loop¦Human in the loop', 'A person checks, corrects or decides at some point of the work.¦Kaam ke kisi hisse mein insaan check, theek ya faisla karta hai.'],
    ['Feedback¦Feedback', 'An opinion about an answer, for example “A is better than B”.¦Jawab ke baare mein raaye, jaise “A, B se behtar hai”.'],
    ['Reward model¦Reward model', 'A second model that gives points to answers, like a person would.¦Doosra model jo jawabon ko insaan ki tarah points deta hai.'],
    ['RLHF¦RLHF', 'Reinforcement learning from human feedback. The LLM learns to write answers that get many points.¦Reinforcement learning from human feedback. LLM aise jawab likhna seekhta hai jinhein zyada points milein.'],
    ['DPO¦DPO', 'Direct preference optimization. The LLM learns directly from the choices of people, without a reward model.¦Direct preference optimization. LLM logon ki pasand se seedha seekhta hai, reward model ke baghair.'],
    ['PPO¦PPO', 'The usual algorithm for the last part of RLHF.¦RLHF ke aakhri hisse ka aam algorithm.']], [
    ['', ''],
    ['Where do people help?', 'see where people help¦Dekho insaan kahan madad karte hain', ['“Human in the loop” does not mean only one thing. People can help at three places in the life of a model.¦“Human in the loop” ka sirf ek matlab nahi. Insaan model ki zindagi mein teen jagah madad kar sakte hain.']],
    ['RLHF step by step', 'follow RLHF¦RLHF dekho', ['SFT showed the model one good answer. But for most questions there are many possible answers, and some are nicer than others. RLHF teaches this difference.¦SFT ne model ko ek achha jawab dikhaya. Lekin zyada tar sawalon ke kai jawab hote hain, aur kuch doosron se behtar. RLHF yeh farq sikhata hai.']],
    ['The reward model with numbers', 'calculate with the reward model¦Reward model ke saath hisaab karo', ['r<sub>A</sub> and r<sub>B</sub> are the points of answer A and answer B. The formula turns the difference of the points into a chance.¦r<sub>A</sub> aur r<sub>B</sub> jawab A aur jawab B ke points hain. Formula points ke farq ko chance banata hai.']],
    ['DPO: the shorter way', 'take the shorter way with DPO¦DPO se chhota raasta lo', []],
    ['Problems of human feedback', 'know the problems of human feedback¦Human feedback ke masle jaano', ['People are not perfect judges. A full answer also names these problems.¦Insaan perfect judge nahi. Poora jawab yeh masle bhi batata hai.']],
    ['Human in the loop in a real app', 'use people in a finished app¦Tayyar app mein insaan ko rakho', ['The training is over, but people are still needed. The question is only when.¦Training khatam, lekin insaan ab bhi chahiye. Sawal sirf yeh hai ke kab.']]]);

  R('pe-eval', [
    ['Evaluation¦Evaluation', 'Measuring how good a model is with fixed questions and clear rules.¦Fixed sawalon aur saaf rules se naapna ke model kitna achha hai.'],
    ['Metric¦Metric', 'A number that measures one quality, for example accuracy.¦Aisa number jo ek khoobi naapta hai, jaise accuracy.'],
    ['Test set¦Test set', 'Questions with known answers that the model has never seen in training.¦Aise sawal jin ke jawab pata hain aur jo model ne training mein nahi dekhe.'],
    ['Reference¦Reference', 'The correct text that we compare with.¦Woh sahi text jis se muqabla karte hain.'],
    ['Hallucination¦Hallucination', 'The model writes something false in a very sure voice.¦Model poore yaqeen se ghalat baat likhta hai.'],
    ['Benchmark¦Benchmark', 'A public test that many models take.¦Aam test jo bohat models dete hain.'],
    ['LLM as judge¦LLM as judge', 'Another model gives points to the answers.¦Doosra model jawabon ko points deta hai.']], [
    ['', 'choose the right measure¦Sahi measure chuno', ['There is no single number for “good”. The measure depends on the kind of answer: a label, a translation, a summary or a free text.¦“Achha” ke liye koi ek number nahi. Measure jawab ki qism par hai: label, translation, summary ya khula text.']],
    ['What do we measure?', 'say what “good” means¦Batao “achha” ka kya matlab hai', ['Before you measure, decide which quality you want to measure. An answer can be true and still miss the question.¦Naapne se pehle tay karo kaun si khoobi naapni hai. Jawab sach ho kar bhi sawal se hat sakta hai.']],
    ['Three ways to score', 'choose who gives the marks¦Chuno marks kaun de', ['A program, another model or a person can give the marks. Good teams use all three.¦Marks program, doosra model ya insaan de sakta hai. Achhi teams teeno use karti hain.']],
    ['A fair test', 'make a fair test¦Insaaf wala test banao', ['A test is fair when the model has never seen the questions and when the rules are fixed before the test.¦Test tab insaaf wala hai jab model ne sawal kabhi na dekhe hon aur rules test se pehle tay hon.']],
    ['A full evaluation plan', 'write a full evaluation plan¦Poora evaluation plan likho', ['If the exam asks “How would you evaluate this model?”, use these six boxes as your answer.¦Exam poochhe “Is model ko kaise evaluate karoge?” to yeh chhe boxes jawab hain.']],
    ['Accuracy, precision, recall and F1', 'calculate precision, recall and F1¦Precision, recall aur F1 nikalo', ['Use these for models that answer with a label, for example spam or not spam.¦Yeh un models ke liye hain jo label dete hain, jaise spam ya not spam.']],
    ['Perplexity', 'calculate perplexity¦Perplexity nikalo', ['Perplexity measures how surprised a model is by a text. If it expected the words, the number is small.¦Perplexity naapti hai ke text se model kitna hairaan hai. Lafz tawaqqo ke mutabiq hon to number chhota.'], '', ['pe-perp']],
    [null, 'compare a text with the correct text¦Text ko sahi text se milao', ['BLEU and ROUGE count common words. BLEU looks from the output, ROUGE looks from the correct text.¦BLEU aur ROUGE common lafz ginte hain. BLEU output ki taraf se dekhta hai, ROUGE sahi text ki taraf se.'], '', ['pe-rouge']],
    ['Hallucination', 'find and reduce hallucination¦Hallucination dhoondo aur kam karo', []],
    ['Benchmarks', 'know the benchmarks¦Benchmarks jaano', []],
    ['LLM as judge: problems and repair', 'use a model as judge¦Model ko judge banao', ['It is fast and cheap, but a judge can be unfair. For each problem there is a simple repair.¦Yeh tez aur sasta hai, lekin judge na-insaafi kar sakta hai. Har masle ka aasan hal hai.']],
    ['Test a RAG system in two parts', 'test a RAG system¦RAG system test karo', ['A RAG system has two parts: the search and the answer. Test them separately, or you do not know which one made the mistake.¦RAG system ke do hisse hain: search aur jawab. Alag alag test karo, warna pata nahi chalega ghalti kis ki hai.']]]);

  R('pe-llmapi', [
    ['API¦API', 'The way in which your program asks another program for something.¦Woh tareeqa jis se tumhara program doosre program se kuch maangta hai.'],
    ['API key¦API key', 'A secret text that shows who you are. The company sends you the bill for every use.¦Khufia text jo batata hai tum kaun ho. Har use ka bill company tumhein bhejti hai.'],
    ['Request, response¦Request, response', 'The request is what you send. The response is what comes back.¦Request jo tum bhejte ho. Response jo wapas aata hai.'],
    ['Role¦Role', 'It says who wrote a message: system, user or assistant.¦Yeh batata hai message kis ne likha: system, user ya assistant.'],
    ['History¦History', 'The list of all messages of this chat until now.¦Is chat ke ab tak ke saare messages ki list.'],
    ['Context window¦Context window', 'The largest number of tokens that the model can use at once.¦Sab se zyada tokens jo model ek saath use kar sakta hai.']], [
    ['What is in one request?', 'look inside one request¦Ek request ke andar dekho', ['Your program sends a small package. It has five important fields.¦Program chhota package bhejta hai. Is mein paanch ahem fields hain.']],
    ['Three roles', 'use the three roles¦Teen roles use karo', ['Every message has a label that says who is speaking. There are three labels.¦Har message par label hota hai jo batata hai kaun bol raha hai. Teen labels hain.']],
    ['The model has no memory', 'give the model a memory¦Model ko memory do', ['This small loop is the heart of every chatbot. Type it from memory. The important word is <code>append</code>: it adds one more message to the end of the list.¦Yeh chhota loop har chatbot ka dil hai. Yaad se type karo. Ahem lafz <code>append</code> hai: yeh list ke aakhir mein ek aur message jorta hai.'], '', ['pe-histcost']],
    ['Context window', 'save space¦Jagah bachao', ['The history grows with every turn. One day it does not fit into the context window any more. There are three ways out.¦History har baari barhti hai. Ek din context window mein nahi aati. Is ke teen hal hain.']],
    ['Temperature, top-k, top-p', 'control the answer¦Jawab ko control karo', ['With these settings you decide how free the model is when it picks the next word. Move the temperature and watch the chances.¦In settings se tay hota hai agla lafz chunne mein model kitna azaad hai. Temperature badlo aur chances dekho.'], '', ['pe-temp']],
    ['Other API words', 'learn four more words¦Chaar aur lafz seekho', ['You meet these words as soon as you use an API in a real project.¦Asli project mein API use karte hi yeh lafz milte hain.']],
    ['Two API styles from Lab 12', 'compare the two styles from Lab 12¦Lab 12 ke do styles dekho', ['Different companies use slightly different names for the same thing. These three differences matter when you type the code.¦Alag companies wahi cheez ke thore alag naam use karti hain. Code type karte waqt yeh teen farq ahem hain.']]]);

  R('pe-agents', [
    ['Agent¦Agent', 'An LLM that works in a loop, uses tools and continues until the goal is reached.¦Aisa LLM jo loop mein kaam karta hai, tools use karta hai aur maqsad tak chalta rehta hai.'],
    ['Tool¦Tool', 'A function that the agent may ask for, for example a web search.¦Aisa function jo agent maang sakta hai, jaise web search.'],
    ['Loop¦Loop', 'The same moves again and again.¦Wahi kaam bar bar.'],
    ['Stop condition¦Stop condition', 'The rule that ends the loop, for example “after 10 steps”.¦Woh rule jo loop khatam karta hai, jaise “10 steps ke baad”.'],
    ['Guardrail¦Guardrail', 'A rule that keeps the agent away from dangerous actions.¦Aisa rule jo agent ko khatarnak kaamon se door rakhta hai.']], [
    ['', 'follow the agent loop¦Agent loop dekho', ['A chatbot gives one answer and is finished. An agent goes around the loop until it has reached the goal. The small program shows the same loop in Python.¦Chatbot ek jawab de kar khatam. Agent loop mein chalta hai jab tak maqsad na mil jaye. Chhota program Python mein wahi loop dikhata hai.']],
    ['What goes into the agent prompt?', 'write the prompt of an agent¦Agent ka prompt likho', ['An agent works alone, so its prompt must say more than a normal prompt. Five parts belong into it.¦Agent akela kaam karta hai, is liye us ka prompt aam prompt se zyada kehta hai. Is ke paanch hisse hain.']],
    ['Two kinds of memory', 'give it memory¦Isay memory do', ['An agent must remember what it has already done. There are two kinds of memory.¦Agent ko yaad rehna chahiye ke kya kar chuka hai. Memory ki do qismein hain.']],
    ['Planning', 'let it plan¦Isay plan karne do', []],
    ['One agent or many?', 'choose one agent or several¦Ek ya kai agents chuno', ['A large job can be shared by several agents. That sounds good, but it also brings new problems.¦Bara kaam kai agents mein bant sakta hai. Achha lagta hai, lekin naye masle bhi aate hain.']],
    ['The weak point', 'calculate how often it fails¦Nikalo kitni baar fail hota hai', ['One wrong step can spoil the whole task. So a long task fails more often than you would think.¦Ek ghalat step poora kaam kharab kar sakta hai. Is liye lamba kaam tumhari soch se zyada fail hota hai.'], '', ['pe-relia']],
    ['Limits of agents', 'know the limits¦Hadein jaano', ['Agents are useful, but they fail in typical ways. For each problem, the list also says what to do.¦Agents kaam ke hain, lekin khaas tareeqon se fail hote hain. List har masle ka hal bhi batati hai.']]]);

  R('pe-safe', [
    ['Prompt injection¦Prompt injection', 'Somebody hides orders inside the text that the model reads.¦Koi us text mein hukum chhupata hai jo model parhta hai.'],
    ['Jailbreaking¦Jailbreaking', 'A user tricks the model into breaking its safety rules.¦User model ko dhoka de kar safety rules tudwata hai.'],
    ['Bias¦Bias', 'The model treats some people worse than others without a good reason.¦Model kisi achhi wajah ke baghair kuch logon se bura karta hai.'],
    ['Fairness¦Fairness', 'People from different groups get equally good results.¦Alag groups ke logon ko ek jaise achhe results milte hain.'],
    ['Responsible AI¦Responsible AI', 'Building and using AI so that it is safe, fair and honest.¦AI ko mehfooz, insaaf wala aur sachha bana kar use karna.']], [
    ['', 'see four protections¦Chaar hifazatein dekho', ['Follow one dangerous email through the system. Each box can stop the attack, even if the box before it failed.¦Ek khatarnak email ko system mein dekho. Har box attack rok sakta hai, chahe pichhla nakaam ho.']],
    ['Two attacks', 'separate two attacks¦Do attacks alag karo', ['Students mix these two names. Ask: who writes the bad text? In an injection it is often a stranger. In a jailbreak it is usually the user.¦Students yeh do naam mila dete hain. Poochho: bura text kaun likhta hai? Injection mein aksar ajnabi. Jailbreak mein aam taur par user.']],
    ['Bias and fairness', 'find unfair results¦Na-insaafi wale results dhoondo', [], '', ['pe-fair']],
    ['Responsible use', 'use AI in a responsible way¦AI zimmedari se use karo', ['These six principles are a ready answer for a question about responsible AI. Write each one with its action.¦Yeh chhe usool responsible AI ke sawal ka tayyar jawab hain. Har ek ko us ke kaam ke saath likho.']]]);
})();
