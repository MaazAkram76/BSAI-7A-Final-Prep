# Finals prep

Interactive finals prep for five 7th semester subjects, covering the after-mids topics:

- Information Security
- Parallel and Distributed Computing (MPI, CUDA)
- AI Project Design and Development
- Prompt Engineering and LLMs
- Pakistan Studies

It has theory from zero, small-step numericals, line-by-line lab code, diagrams and quizzes, in English and Roman Urdu.

## How to open

1. Click **Code**, then **Download ZIP**.
2. Extract the ZIP.
3. Open `index.html` in a browser. There is nothing to install.

Without an account, your ticks and scores stay only in your own browser.

## Accounts (optional)

Accounts use Supabase. They stay hidden until `cloud-config.js` has a project URL and a publishable key.

1. Run `supabase-setup.sql` once in the Supabase SQL Editor.
2. Put the project URL and the publishable key in `cloud-config.js`. Never put a secret key there.
3. In Supabase, open Authentication, then URL Configuration, and add the address of the site.
4. To send emails to students, connect an email service such as Resend. Resend needs a domain that you own.

## Lecture files

The files in `slides` were made by the course teachers and are shared here with their permission. They belong to the teachers.

## Please note

- Mark numbers are estimates. Topics that had no teacher slides are marked on their pages.
- The main MPI and CUDA programs were tested with small stand-ins, not on a real cluster or GPU.
- The PyTorch, LangChain, Streamlit, FastAPI, Arduino and Linux network code was not run. Try it before a lab exam.
