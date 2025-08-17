import Navbar from "@/components/navbar";
import Summarizer from "@/components/summarize-transcript";
import Image from "next/image";

export default function Home() {
  return (
     <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-3xl mx-auto w-full p-6">
        <Summarizer />
      </main>
    </div>
  );
}
