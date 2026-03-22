import OpenAI from "openai";
import { NextRequest, NextResponse } from "next/server";

const client = new OpenAI({ baseURL: "https://api.deepseek.com/v1", apiKey: process.env.DEEPSEEK_API_KEY || "" });

export async function POST(req: NextRequest) {
  try {
    const { jobTitle, interviewFormat, keyCompetencies, ratingScale, interviewerName } = await req.json();
    if (!jobTitle) return NextResponse.json({ error: "Job title is required." }, { status: 400 });

    const prompt = `You are an HR professional specializing in structured interviewing. Generate a complete interview scorecard for:

**Job Title:** ${jobTitle}
**Interview Format:** ${interviewFormat || "Phone screen, Panel, Technical, Behavioral"}
**Key Competencies:** ${keyCompetencies || "Communication, Problem-solving, Technical skill, Culture fit"}
**Rating Scale:** ${ratingScale || "1-5 (1=Strong No Hire, 5=Strong Hire)"}
**Interviewer Name:** ${interviewerName || "Interviewer"}

Generate ALL of the following:

### SCORECARD HEADER
Candidate name, date, interviewer name, interview type, job title

### COMPETENCY-BASED QUESTIONS + ANSWER GUIDES
For each key competency:
- 2-3 interview questions
- Ideal answer guide for each (what a 5/4/3/2/1 answer looks like)
- Follow-up probing questions

### RATING SCALE DEFINITIONS
Clear definitions for each rating level for each competency

### NOTES SECTIONS
One notes field per question/competency for capturing observations

### OVERALL RECOMMENDATION
Strong Hire / Hire / No Hire / Strong No Hire
With space for justification (3-5 sentences)

### PANEL COMPARISON TEMPLATE
If this is a panel interview: side-by-side comparison table template

### STRUCTURED INTERVIEW TIPS FOR THE INTERVIEWER
3-4 key do's and don'ts for consistent evaluation`;

    const completion = await client.chat.completions.create({ model: "deepseek-chat", messages: [{ role: "user", content: prompt }], temperature: 0.6 });
    const result = completion.choices[0]?.message?.content || "Failed to generate scorecard.";
    return NextResponse.json({ result });
  } catch (error: unknown) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Unknown error" }, { status: 500 });
  }
}
