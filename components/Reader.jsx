"use client";
import { useEffect, useMemo } from "react";
import { KB } from "@/lib/knowledge";
import { README } from "@/lib/readmes";
import { renderMd } from "@/lib/md";

/* README reader: the repository README shown as written on GitHub.
   renderMd escapes everything first, so only its own markup reaches the page. */
export default function Reader({ projectId, onClose }) {
  const p = KB.find((k) => k.id === projectId);
  const repo = p?.links?.code;
  const html = useMemo(() => (p && README[p.id] ? renderMd(README[p.id], repo) : ""), [p, repo]);

  useEffect(() => {
    if (!p) return;
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [p, onClose]);

  if (!p) return null;
  return (
    <>
      <div id="veil" onClick={onClose} />
      <div id="reader" onClick={(e) => { if (e.target.id === "reader") onClose(); }}>
        <div className="sheet" role="dialog" aria-label="Project README">
          <div className="r-head">
            <div className="rt">
              <b>{p.name} · README</b>
              <small>{repo ? repo.replace("https://github.com/", "") : "No public repository"}</small>
            </div>
            {repo && <a className="mini-link" href={repo} target="_blank" rel="noopener noreferrer">Open on GitHub ↗</a>}
            <button className="x" onClick={onClose} aria-label="Close">×</button>
          </div>
          <div className="r-note">Shown as written in the repository. Any numbers here are the author's own notes, not portfolio-verified measurements; the card and the assistant only count what was measured.</div>
          <div className="r-body">
            {html ? (
              <div className="md" dangerouslySetInnerHTML={{ __html: html }} />
            ) : repo ? (
              <p className="r-empty">This repository has no README yet. The card holds what is on record, and the code is on <a href={repo} target="_blank" rel="noopener noreferrer">GitHub</a>.</p>
            ) : (
              <p className="r-empty">No public repository for {p.name} yet, so there is no README to show. What is on the card is what is on record.</p>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
