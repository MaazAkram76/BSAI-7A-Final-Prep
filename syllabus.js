// The syllabus messages, word for word. Do not change or translate this text.
{
  const SYL = {
    ai: { from: 'AI PROJECT DESIGN AND DEV THEORY', text: `Assalam-o-Alaikum everyone,

First of all, thank you all for bearing with me throughout this AI Project Design and Development course! I really appreciate your efforts, active participation, and contributions in class (at times very less as well :D)

Before the final exam, I just wanted to share a few quick pointers to help you prepare:

Exam Format: 4 questions, 100 marks total. It will follow the same pattern and lines as your midterm exam.

No Rote Memorization: You don’t need to memorize definitions or details, focus on understanding and applying the concepts.

Post-Mid Weightage (50–60%): Most of the paper will come from what we covered after the midterms, including Arduino and hardware related contents, our in-class activities, and quizzes.

Arduino Concepts: Don’t worry about memorizing specific pin numbers. Instead, understand the big picture, how Arduino works, how to interface components with it, how it takes inputs from the environment and executes actions, and how to connect it with an AI system.

UI Design for AI: Focus on user interface design and development for an AI system (similar to the UI perspective activities we did in class, Gradio, etc.).

Scenario-Based / Design Question: Mostly conceptual question where you’ll be given a scenario and asked to make design choices, such as selecting the right architecture, pipelines, or models, and identifying functional and non-functional requirements.

Diagrams Matter: Make sure you practice drawing clear, neat diagrams, especially when illustrating Arduino setups and how different components connect.

Best of luck with your preparations! Feel free to drop a message if you have any questions.

Thank you!` },
    pe: { from: 'syllabus for prompt engineering', text: 'Syllabus is from transformers, deployed transformers to LLMs, prompt engineering and RAG , Pretraining and SFT, human in loop and LLM evaluation' },
    pak: { from: '', text: `Walaikum Salam..!!
No mids say pehly wala included nahi hay.
There will be 4 questions
25 marks each
Topics:
Foreign Policy
War on Terror
CPEC
Economy of Pakistan and institutions

Also geostrategic significance of pak (pol &Eco)` },
    is: { from: 'INFO SEC', text: 'EVERYTHING IS INCLUDED, BEFORE AND AFTER MIDS' }
  };
  for (const [id, o] of Object.entries(SYL)) PREP.subjects.find(s => s.id === id).syllabus = o;
}
