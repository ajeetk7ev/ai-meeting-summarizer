"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from "@/components/ui/dialog";
import { UploadIcon } from "lucide-react";
import ReactMarkdown from "react-markdown";

export default function Summarizer() {
    const [transcript, setTranscript] = useState<string>("");
    const [prompt, setPrompt] = useState<string>(
        "Summarize in bullet points with action items"
    );
    const [summary, setSummary] = useState<string>("");
    const [loading, setLoading] = useState<boolean>(false);
    const [dialogOpen, setDialogOpen] = useState<boolean>(false);
    const [mode, setMode] = useState<"edit" | "preview">("preview");
    const [fromEmail, setFromEmail] = useState<string>("");
    const [toEmail, setToEmail] = useState<string>("");
    const [emailLoading, setEmailLoading] = useState<boolean>(false);

    // Automatically open dialog when a new summary is generated
    useEffect(() => {
        if (summary) {
            setDialogOpen(true);
            setMode("preview");
        }
    }, [summary]);

    async function handleFile(file: File) {
        try {
            if (file.type === "text/plain") {
                const text = await file.text();
                setTranscript(text);
            }
            else if (file.type === "application/pdf") {
                const formData = new FormData();
                formData.append("file", file);

                const res = await fetch("/api/upload-pdf", { method: "POST", body: formData });
                const data = await res.json();

                if (res.ok) {
                    setTranscript(data.text);
                } else {
                    alert(data.error || "Failed to extract PDF text");
                }
            } else {
                alert("Please upload only .pdf files");
            }
        } catch (err) {
            console.error("[UPLOAD_ERROR]", err);
            alert("Something went wrong while uploading the file.");
        }
    }

    async function generateSummary() {
        try {
            setLoading(true);
            const res = await fetch("/api/summarize", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ transcript, prompt }),
            });
            const data = await res.json();

            if (res.ok) {
                setSummary(data.summary);
            } else {
                alert(data.error || "Failed to summarize");
            }
        } catch (err) {
            console.error("[SUMMARY_ERROR]", err);
            alert("Something went wrong while generating the summary.");
        } finally {
            setLoading(false);
        }
    }

    async function sendEmail() {
        setEmailLoading(true);
        try {
            const res = await fetch("/api/send-email", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    summary,
                    toEmail,
                    senderEmail: fromEmail
                }),
            });

            const data = await res.json();

            if (res.ok) {
                alert("Email sent successfully!");
                setDialogOpen(false);
                setToEmail("");
                setFromEmail("");
                setTranscript("");
                setPrompt("");

            } else {
                alert(data.message || "Failed to send email");
            }
        } catch (err) {
            console.error("[EMAIL_ERROR]", err);
            alert("Something went wrong while sending the email.");
        }finally{
            setEmailLoading(false);
        }
    }


    return (
        <div className="space-y-8 mt-12">
            {/* Step 1: Transcript Input */}
            <div className="space-y-4">
                <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-200">
                    Step 1: Add Transcript
                </h2>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                        Paste Transcript
                    </label>
                    <Textarea
                        placeholder="Paste transcript here..."
                        value={transcript}
                        onChange={(e) => setTranscript(e.target.value)}
                        rows={6}
                        className="bg-slate-50 dark:bg-slate-900 border-slate-300 dark:border-slate-700"
                    />
                </div>

                <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                    <div className="flex-1 border-t border-slate-300 dark:border-slate-700"></div>
                    <span className="text-xs font-medium">OR</span>
                    <div className="flex-1 border-t border-slate-300 dark:border-slate-700"></div>
                </div>

                <div>
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                        Upload Transcript (.pdf | .text)
                    </label>
                    <div
                        className="mt-2 flex flex-col items-center justify-center w-full p-6 border-2 border-dashed border-slate-400 dark:border-slate-600 rounded-lg cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                        onClick={() => document.getElementById("fileInput")?.click()}
                    >
                        <UploadIcon className="w-6 h-6 mb-2 text-slate-600 dark:text-slate-300" />
                        <p className="text-sm text-slate-600 dark:text-slate-400">
                            Click to upload a .pdf or .text file
                        </p>
                        <input
                            id="fileInput"
                            type="file"
                            className="hidden"
                            onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
                        />
                    </div>
                </div>
            </div>

            {/* Step 2: Prompt */}
            <div className="space-y-2">
                <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-200">
                    Step 2: Add Custom Instruction
                </h2>
                <Textarea
                    placeholder="e.g. Summarize in bullet points for executives"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    rows={3}
                    className="bg-slate-50 dark:bg-slate-900 border-slate-300 dark:border-slate-700"
                />
            </div>

            <Button className="bg-slate-950 dark:bg-slate-800 text-white" onClick={generateSummary} disabled={loading}>
                {loading ? "Generating…" : "Generate Summary"}
            </Button>

            {/* Summary Editor Dialog */}
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                <DialogContent className="max-w-3xl bg-slate-50 dark:bg-slate-900">
                    <DialogHeader>
                        <DialogTitle>Edit / Preview Summary</DialogTitle>
                    </DialogHeader>

                    {/* Mode Switch Buttons */}
                    <div className="flex gap-2 mb-4">
                        <Button
                            variant={mode === "edit" ? "default" : "outline"}
                            onClick={() => setMode("edit")}
                        >
                            Edit
                        </Button>
                        <Button
                            variant={mode === "preview" ? "default" : "outline"}
                            onClick={() => setMode("preview")}
                        >
                            Preview
                        </Button>
                    </div>

                    {/* Mode Content */}
                    {mode === "edit" ? (
                        <Textarea
                            value={summary}
                            onChange={(e) => setSummary(e.target.value)}
                            rows={14}
                            className="w-full bg-slate-50 dark:bg-slate-900 border"
                        />
                    ) : (
                        <div className="prose dark:prose-invert max-w-none bg-slate-50 dark:bg-slate-900 p-4 rounded-lg border overflow-y-auto max-h-[400px]">
                            <ReactMarkdown>{summary}</ReactMarkdown>
                        </div>
                    )}

                    <DialogFooter className="flex justify-between mt-4">
                        <Input
                            placeholder="From email (optional)"
                            value={fromEmail}
                            onChange={(e) => setFromEmail(e.target.value)}
                            className="bg-slate-50 dark:bg-slate-900 border-slate-300 dark:border-slate-700"
                        />
                        <Input
                            placeholder="To email(s), comma separated"
                            value={toEmail}
                            onChange={(e) => setToEmail(e.target.value)}
                            className="bg-slate-50 dark:bg-slate-900 border-slate-300 dark:border-slate-700"
                        />
                        <Button onClick={sendEmail} disabled={emailLoading}>
                            {emailLoading ? "Sending..." : "Send via Email"}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
