# HireNudge Demo (MMP)

This is a Minimum Marketable Product (MMP) build of [HireNudge](https://hirenudge.ai), developed as part of an AI Generalist take-home assignment.

## Project Scope
This project deliberately focuses **only** on the core loop of the HireNudge application:
1. **Resume Input**: Users upload/paste their resume.
2. **AI Matching**: The system scores the resume against a database of open roles.
3. **AI Cover Letter Draft**: Generates a tailored cover letter based on specific resume highlights and gaps.
4. **Job Tracking**: Users can save/bookmark roles to their personal tracker.

Per the assignment brief, this demo intentionally omits sign-in/auth, billing, and landing pages to focus entirely on demonstrating AI integration within the core product workflow. It runs on manufactured JSON data but integrates with a live LLM for the core matching logic.

## Tech Stack
- **Framework**: Next.js (App Router)
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **AI Integration**: Groq API (`llama-3.3-70b-versatile`)
- **Data**: Local manufactured JSON (simulating a database)

## Running Locally

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Create a `.env.local` file in the root directory and add your Groq API key:
```env
GROQ_API_KEY=gsk_your_api_key_here
```

### 3. Start the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Notes on the Data
The jobs and sample resumes are hardcoded in `src/data/jobs.json` and `src/data/resume-sample.json` to create a deterministic, fast, and reliable environment for a live demo, satisfying the prompt's requirement for manufactured data.
