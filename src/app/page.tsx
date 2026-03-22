"use client";
import { useState } from "react";

export default function Home() {
  const [form, setForm] = useState({ jobTitle: "", interviewFormat: "Panel Interview", keyCompetencies: "", ratingScale: "", interviewerName: "" });
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const generate = async () => {
    if (!form.jobTitle) { setError("Job title is required."); return; }
    setLoading(true); setError(""); setResult("");
    try {
      const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      const data = await res.json();
      if (!res.ok) { setError(data.error || "Error"); return; }
      setResult(data.result);
    } catch { setError("Failed to generate."); } finally { setLoading(false); }
  };

  const copy = async () => { await navigator.clipboard.writeText(result); setCopied(true); setTimeout(() => setCopied(false), 2000); };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-violet-950 to-slate-900 text-white">
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent mb-3">Interview Scorecard Generator</h1>
          <p className="text-slate-400">Structured scorecards with competency questions and rating guides.</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-slate-900/60 border border-slate-700/50 rounded-2xl p-6 space-y-5">
            <div>
              <label className="block text-sm text-slate-300 mb-1">Job Title *</label>
              <input name="jobTitle" value={form.jobTitle} onChange={handleChange} placeholder="e.g., Senior Software Engineer"
                className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:border-violet-500 focus:outline-none" />
            </div>
            <div>
              <label className="block text-sm text-slate-300 mb-1">Interview Format</label>
              <select name="interviewFormat" value={form.interviewFormat} onChange={handleChange}
                className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2.5 text-white focus:border-violet-500 focus:outline-none">
                <option>Phone Screen</option>
                <option>Technical Interview</option>
                <option>Behavioral Interview</option>
                <option>Panel Interview</option>
                <option>Final Round</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-slate-300 mb-1">Key Competencies</label>
              <input name="keyCompetencies" value={form.keyCompetencies} onChange={handleChange}
                placeholder="e.g., Problem-solving, Communication, Technical skill, Leadership"
                className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:border-violet-500 focus:outline-none" />
            </div>
            <div>
              <label className="block text-sm text-slate-300 mb-1">Rating Scale</label>
              <input name="ratingScale" value={form.ratingScale} onChange={handleChange}
                placeholder="e.g., 1-5 (1=Strong No Hire, 5=Strong Hire)"
                className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:border-violet-500 focus:outline-none" />
            </div>
            <div>
              <label className="block text-sm text-slate-300 mb-1">Interviewer Name</label>
              <input name="interviewerName" value={form.interviewerName} onChange={handleChange} placeholder="e.g., Sarah Chen"
                className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:border-violet-500 focus:outline-none" />
            </div>
            {error && <p className="text-red-400 text-sm">{error}</p>}
            <button onClick={generate} disabled={loading}
              className="w-full bg-violet-600 hover:bg-violet-500 disabled:bg-violet-900 text-white font-semibold py-3 rounded-xl transition-colors">
              {loading ? "Generating..." : "Generate Interview Scorecard"}
            </button>
          </div>
          <div className="bg-slate-900/60 border border-slate-700/50 rounded-2xl p-6 flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-violet-300">Interview Scorecard</h2>
              {result && <button onClick={copy} className="text-sm text-violet-400 hover:text-violet-300 border border-violet-500/40 px-3 py-1 rounded-lg">{copied ? "✓ Copied" : "Copy"}</button>}
            </div>
            <div className="flex-1 bg-slate-800/50 rounded-xl p-5 overflow-y-auto max-h-[600px]">
              {result ? <pre className="whitespace-pre-wrap text-slate-200 text-sm leading-relaxed">{result}</pre> : (
                <div className="flex items-center justify-center h-full text-slate-500"><p>Scorecard will appear here...</p></div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
