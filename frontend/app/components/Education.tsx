"use client";

import { motion } from "framer-motion";
import { Award, ExternalLink, GraduationCap } from "lucide-react";
import SectionTitle from "./SectionTitle";
import { assetUrl } from "../lib/config";
import type { Profile } from "../lib/types";

export default function Education({ data }: { data: Profile | null }) {
  const education = data?.education ?? [];
  const certificates = data?.certificates ?? [];

  if (education.length === 0 && certificates.length === 0) return null; // hide the whole section

  // with 0-1 certificate the education card stretches to the same height; with more it keeps its own size
  const stretch = certificates.length <= 1;

  return (
    <section id="education" className="mx-auto max-w-6xl scroll-mt-24 px-5 pt-28">
      <SectionTitle title="Education & Certificates" subtitle="Where I studied and what I have completed." />

      <div className={`mt-10 grid gap-10 md:grid-cols-2 ${stretch ? "" : "md:items-start"}`}>
        {/* ---------- education ---------- */}
        {education.length > 0 && (
          <div className="flex flex-col">
            <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-indigo-300">
              <GraduationCap size={16} /> Education
            </h3>
            <div className={`flex flex-col gap-4 ${stretch ? "flex-1" : ""}`}>
              {education.map((e, i) => (
                <motion.div
                  key={e.degree + e.school}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.45, delay: i * 0.1 }}
                  className={`flex flex-col rounded-2xl border border-white/15 bg-white/5 p-5 backdrop-blur-xl ${stretch ? "flex-1" : ""}`}
                >
                  <div className="mb-3 flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-300/40 bg-indigo-500/20 text-indigo-200">
                      <GraduationCap size={20} />
                    </div>
                    {e.period && (
                      <span className="rounded-full border border-indigo-300/40 bg-indigo-500/15 px-2.5 py-0.5 text-[11px] text-indigo-200">
                        {e.period}
                      </span>
                    )}
                  </div>
                  <h4 className="font-semibold">{e.degree}</h4>
                  <p className="mt-1 text-sm text-gray-300">{e.school}</p>
                  {e.detail && <p className="mt-auto pt-4 text-sm text-gray-400">{e.detail}</p>}
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* ---------- certificates ---------- */}
        {certificates.length > 0 && (
          <div className={`flex flex-col ${education.length === 0 ? "md:col-span-2" : ""}`}>
            <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-indigo-300">
              <Award size={16} /> Certificates
            </h3>
            <div className={`grid flex-1 gap-4 ${education.length === 0 ? "sm:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"}`}>
              {certificates.map((c, i) => (
                <motion.div
                  key={c.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.45, delay: i * 0.1 }}
                  className="flex flex-col rounded-2xl border border-white/15 bg-white/5 p-5 backdrop-blur-xl"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-300/40 bg-indigo-500/20 text-indigo-200">
                      <Award size={20} />
                    </div>
                    <span className="rounded-full border border-emerald-300/40 bg-emerald-500/15 px-2.5 py-0.5 text-[11px] text-emerald-300">
                      Completed
                    </span>
                  </div>
                  <h4 className="font-semibold">{c.title}</h4>
                  {(c.issuer || c.year) && (
                    <p className="mt-1 text-sm text-gray-300">{[c.issuer, c.year].filter(Boolean).join(" · ")}</p>
                  )}
                  {c.image && (
                    <a
                      href={assetUrl(c.image)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full border border-indigo-300/60 bg-indigo-500/20 px-4 py-1.5 text-sm text-indigo-200 transition hover:bg-indigo-500/40"
                    >
                      <ExternalLink size={14} /> View certificate
                    </a>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}