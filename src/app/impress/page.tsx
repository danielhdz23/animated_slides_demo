"use client";

import { useEffect } from "react";
import "impress.js";
import "impress.js/css/impress-demo.css";

export default function ImpressDemo() {
  useEffect(() => {
    // @ts-ignore
    window.impress && window.impress().init();
  }, []);

  return (
    <div id="impress">
      <div id="slide1" className="step" data-x="0" data-y="0">
        Slide 1
      </div>
      <div id="slide2" className="step" data-x="1000" data-y="0">
        Slide 2
      </div>
    </div>
  );
}
