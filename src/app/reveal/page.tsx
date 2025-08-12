"use client";
import { useEffect, useState } from "react";
import Reveal from "reveal.js";
import "reveal.js/dist/reveal.css";
import "reveal.js/dist/theme/black.css";

export default function RevealDemo() {
  const [html, setHtml] = useState("");

  useEffect(() => {
    fetch("/slides/reveal.html")
      .then((res) => res.text())
      .then(setHtml)
      .then(() => {
        const deck = new Reveal();
        deck.initialize();
      });
  }, []);

  return (
    <div className="reveal">
      <div className="slides" dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  );
}
