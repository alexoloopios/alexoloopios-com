import type { Metadata } from "next";
import { demos } from "@/content/demos";

export const metadata: Metadata = {
  title: "Demos and Tutorials",
  description: "Audio demos and tutorials of software and tools I am working on.",
};

export default function DemosPage() {
  return (
    <div className="inner-page page-shell">
      <p className="eyebrow">04 / Listen</p>
      <h1 tabIndex={-1}>Demos and Tutorials<span className="heading-dot">.</span></h1>
      <p className="page-lead">Audio demos and tutorials of software and tools I am working on.</p>
      <div className="project-grid">
        {demos.map((demo) => (
          <article className="project-card" key={demo.audioUrl}>
            <h2>{demo.title}</h2>
            <p>{demo.description}</p>
            <p className="release-version">
              Audio demo, {demo.duration}, recorded{" "}
              <time dateTime={demo.date}>30 December 2026</time>
            </p>
            <audio controls preload="metadata" src={demo.audioUrl} aria-label={demo.title}>
              Your browser does not support the audio player.{" "}
              <a href={demo.audioUrl}>Download the demo audio</a>
            </audio>
            <p>
              <a className="text-link" href={demo.audioUrl} download>
                Download this demo as MP3
              </a>
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
