import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Github, Instagram, Linkedin, Mail, Link as LinkIcon, Moon, SunMedium, Filter, Search } from "lucide-react";

// ————————————
// Editable content
// Update your info, social links & projects here only
// ————————————
const me = {
  name: "Sohaila Salah",
  role: "Graphic Designer • Social Media & Branding",
  bio: "مصممة جرافيك متخصصة في السوشيال ميديا، براندينج ومحتوى بصري جذاب. بحول الأفكار لبوستات وإعلانات بتشد الانتباه وتبيع.",
  email: "hello@sohaila.design",
  location: "Cairo, Egypt",
  socials: [
    { label: "Instagram", href: "https://instagram.com/your.handle", icon: Instagram },
    { label: "LinkedIn", href: "https://linkedin.com/in/your.handle", icon: Linkedin },
    { label: "GitHub", href: "https://github.com/your.handle", icon: Github },
    { label: "Email", href: "mailto:hello@sohaila.design", icon: Mail },
  ],
};

// Projects — ضع صورك وروابطك
// image يمكن يكون لينك خارجي (درَيف/دروبكس/بيهانس) أو داخل المشروع لاحقًا
const PROJECTS = [
  {
    title: "Hyundai AC — Social Post",
    category: "Social",
    tags: ["Art Direction", "Compositing"],
    image: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?q=80&w=1200&auto=format&fit=crop",
    link: "https://www.behance.net/",
  },
  {
    title: "Ghibli Raceway — Carousel",
    category: "Social",
    tags: ["Typography", "Layout"],
    image: "https://images.unsplash.com/photo-1519337265831-281ec6cc8514?q=80&w=1200&auto=format&fit=crop",
    link: "https://www.behance.net/",
  },
  {
    title: "Brand Identity — Café Noor",
    category: "Branding",
    tags: ["Logo", "Guidelines"],
    image: "https://images.unsplash.com/photo-1520975922203-b39b72b1e867?q=80&w=1200&auto=format&fit=crop",
    link: "https://www.behance.net/",
  },
  {
    title: "3D Product Shot",
    category: "3D",
    tags: ["Lighting", "Texturing"],
    image: "https://images.unsplash.com/photo-1545235617-9465d2a55698?q=80&w=1200&auto=format&fit=crop",
    link: "https://www.behance.net/",
  },
  {
    title: "UI Landing Page",
    category: "UI/UX",
    tags: ["Web Design"],
    image: "https://images.unsplash.com/photo-1551817958-20204d6ab8f3?q=80&w=1200&auto=format&fit=crop",
    link: "https://www.behance.net/",
  },
];

const CATEGORIES = ["All", ...Array.from(new Set(PROJECTS.map(p => p.category)))];

export default function Portfolio() {
  const [theme, setTheme] = useState("light");
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("All");

  const filtered = useMemo(() => {
    return PROJECTS.filter(p => (cat === "All" || p.category === cat) && (
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.tags.join(" ").toLowerCase().includes(query.toLowerCase())
    ));
  }, [query, cat]);

  return (
    <div className={theme === "dark" ? "dark" : ""}>
      <div className="min-h-screen bg-gradient-to-b from-white to-slate-50 dark:from-slate-950 dark:to-slate-900 text-slate-900 dark:text-slate-50">
        <header className="sticky top-0 z-30 backdrop-blur bg-white/60 dark:bg-slate-900/60 border-b border-slate-200/40 dark:border-slate-800">
          <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="size-9 rounded-2xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 grid place-items-center font-semibold">S</div>
              <div>
                <h1 className="text-lg font-semibold">{me.name}</h1>
                <p className="text-xs text-slate-500 dark:text-slate-400">{me.role}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="hidden md:flex items-center gap-2">
                {me.socials.map((s, i) => (
                  <a key={i} href={s.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm px-3 py-1.5 rounded-2xl border border-slate-200 dark:border-slate-800 hover:shadow-sm">
                    {React.createElement(s.icon, { size: 16 })}
                    <span className="hidden sm:block">{s.label}</span>
                  </a>
                ))}
              </div>
              <Button variant="outline" className="rounded-2xl" onClick={() => setTheme(t => t === "light" ? "dark" : "light")}>{theme === "light" ? <Moon size={18}/> : <SunMedium size={18}/>} </Button>
            </div>
          </div>
        </header>

        <main className="max-w-6xl mx-auto px-4">
          {/* Hero */}
          <section className="py-12 md:py-16 grid md:grid-cols-2 gap-10 items-center">
            <div>
              <motion.h2 initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{duration:0.6}} className="text-3xl md:text-5xl font-bold leading-tight">
                أصمم لك <span className="text-sky-600">محتوى بصري</span> يلمع على السوشيال
              </motion.h2>
              <p className="mt-4 text-slate-600 dark:text-slate-300">
                {me.bio}
              </p>
              <div className="mt-6 flex gap-3">
                <a href={`mailto:${me.email}`} className="px-5 py-2.5 rounded-2xl bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow">تواصل معي</a>
                <a href="#projects" className="px-5 py-2.5 rounded-2xl border border-slate-300 dark:border-slate-700">أعمالي</a>
              </div>
            </div>
            <div>
              <div className="aspect-[4/3] rounded-3xl bg-gradient-to-tr from-sky-100 to-indigo-100 dark:from-slate-800 dark:to-slate-700 shadow-inner p-2">
                <div className="w-full h-full rounded-2xl bg-white/50 dark:bg-slate-900/40 grid place-items-center text-center">
                  <p className="px-6 text-sm text-slate-500">ضع هنا صورة غلاف أو مونتاج لأبرز أعمالك</p>
                </div>
              </div>
            </div>
          </section>

          {/* Controls */}
          <section className="py-3 flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
            <div className="flex items-center gap-2 overflow-auto">
              <Badge className={`rounded-2xl px-4 py-2 cursor-pointer ${cat === "All" ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900" : "bg-transparent border border-slate-300 dark:border-slate-700"}`} onClick={() => setCat("All")}>
                <Filter className="mr-2" size={14}/> الكل
              </Badge>
              {CATEGORIES.filter(c => c !== "All").map(c => (
                <Badge key={c} className={`rounded-2xl px-4 py-2 cursor-pointer ${cat === c ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900" : "bg-transparent border border-slate-300 dark:border-slate-700"}`} onClick={() => setCat(c)}>
                  {c}
                </Badge>
              ))}
            </div>
            <div className="relative">
              <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="ابحث بالعنوان أو الوسوم" className="w-full md:w-80 rounded-2xl border border-slate-300 dark:border-slate-700 bg-white/60 dark:bg-slate-900/60 pl-9 pr-3 py-2 outline-none"/>
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"/>
            </div>
          </section>

          {/* Projects */}
          <section id="projects" className="py-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((p, i) => (
              <Card key={i} className="rounded-2xl overflow-hidden border-slate-200 dark:border-slate-800 hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  <a href={p.link} target="_blank" rel="noreferrer" className="block group">
                    <div className="aspect-[4/3] overflow-hidden">
                      <motion.img initial={{scale:1.03}} whileHover={{scale:1.06}} transition={{duration:0.4}} src={p.image} alt={p.title} className="w-full h-full object-cover"/>
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-lg leading-tight group-hover:underline flex items-center gap-2">
                        {p.title} <LinkIcon size={16} className="opacity-60"/>
                      </h3>
                      <div className="mt-2 flex flex-wrap gap-2">
                        <span className="text-xs px-2 py-1 rounded-full bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300">{p.category}</span>
                        {p.tags.map((t, idx) => (
                          <span key={idx} className="text-xs px-2 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">#{t}</span>
                        ))}
                      </div>
                    </div>
                  </a>
                </CardContent>
              </Card>
            ))}
          </section>

          {/* Contact */}
          <section className="my-12 text-center">
            <div className="max-w-2xl mx-auto p-6 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/60 shadow-sm">
              <h3 className="text-2xl font-bold">جاهزة للتعاون في مشروعك القادم؟</h3>
              <p className="mt-3 text-slate-600 dark:text-slate-300">راسلني على الإيميل أو أي منصة مفضلة لديك. هردّ عليك خلال يوم عمل.</p>
              <div className="mt-5 flex justify-center gap-3 flex-wrap">
                <a href={`mailto:${me.email}`} className="px-5 py-2.5 rounded-2xl bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow inline-flex items-center gap-2"><Mail size={16}/> {me.email}</a>
                {me.socials.map((s, i) => (
                  <a key={i} href={s.href} target="_blank" rel="noreferrer" className="px-4 py-2 rounded-2xl border border-slate-300 dark:border-slate-700 inline-flex items-center gap-2">
                    {React.createElement(s.icon, { size: 16 })} {s.label}
                  </a>
                ))}
              </div>
            </div>
          </section>
        </main>

        <footer className="py-8 text-center text-sm text-slate-500 dark:text-slate-400">
          © {new Date().getFullYear()} {me.name}. All rights reserved.
        </footer>
      </div>
    </div>
  );
}
