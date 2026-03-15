import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";


const sampleProjects = [
  { id: 1, title: "Paya [ GPT2-Medium ]", description: "Locally trained + fine-tuned GPT2-medium instance, linked to a web application using the bun framework.", tags: ["bun", "react", "python3", "transformers"], link: "" },

  { id: 2, title: "About Me", description: "", tags: ["interactive"], link: "https://celiacalc.com/summary" }
];


const COLORS = [
  { bg: "#3C1F1F", text: "white" },   
  { bg: "#5B1A0A", text: "white" },   
  { bg: "#7A2600", text: "white" },   
  { bg: "#1A1A1A", text: "white" },   
  { bg: "#8C3B00", text: "white" },   
];

function Badge({ children }) {
  return (
    <span className="inline-block text-xs font-semibold px-2 py-1 rounded-md bg-[#E65100] text-white shadow">
      {children}
    </span>
  );
}


export default function BauhausGallery() {
  const [query, setQuery] = React.useState("");
  const [projects, setProjects] = React.useState(sampleProjects);

  React.useEffect(() => {
    if (!query) return setProjects(sampleProjects);
    const q = query.toLowerCase();
    setProjects(
      sampleProjects.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.tags.join(" ").toLowerCase().includes(q)
      )
    );
  }, [query]);

  return (
    <div
      className="min-h-screen text-white font-sans antialiased"
      style={{
        background: `
          radial-gradient(circle at 20% 30%, rgba(255,80,0,0.15), transparent 60%),
          radial-gradient(circle at 80% 70%, rgba(180,20,0,0.15), transparent 60%),
          #0A0A0A
        `
      }}
    >
      {/* HEADER */}
      <header className="sticky top-0 z-40 backdrop-blur-sm bg-[#0A0A0A]/70 border-b border-[#442A2A] shadow-lg">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-xl font-extrabold tracking-tight text-orange-300">
            OttoCompiler’s AI projects
          </h1>

          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects..."
            className="px-4 py-2 rounded-full border border-[#5A3A3A] bg-[#1A1414] text-orange-100 placeholder-orange-200/40 w-64 shadow focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>
      </header>

      {/* MAIN */}
      <main className="max-w-6xl mx-auto px-6 py-12">
        <h2 className="text-lg font-bold mb-4 text-orange-300">Projects</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((p, idx) => {
            const color = COLORS[idx % COLORS.length];

            return (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.06 }}
                style={{
                  backgroundColor: color.bg,
                  color: color.text,
                }}
                className="rounded-xl p-6 border border-[#F57C00] shadow-xl shadow-black/40 flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-2xl font-black tracking-tight text-orange-200">
                    {p.title}
                  </h3>
                  <p className="mt-3 text-sm text-orange-100/80 leading-snug">
                    {p.description || "—"}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between">
                  <a
                    href={p.link}
                    className="text-sm font-bold inline-flex items-center gap-2 text-orange-300 hover:text-orange-100 underline"
                  >
                    View Project <ArrowRight size={14} />
                  </a>
                  <span className="text-xs opacity-70 text-orange-300">
                    #{p.id}
                  </span>
                </div>

                <div className="mt-4 flex gap-2 flex-wrap">
                  {p.tags.map((t) => (
                    <Badge key={t}>{t}</Badge>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </main>

      {/* FOOTER */}
      <footer className="mt-16 py-6 text-center text-sm text-orange-300">
        {new Date().getFullYear()} OttoCompiler
      </footer>
    </div>
  );
}

