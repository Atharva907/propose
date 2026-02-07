"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import LottiePlayer from "../components/LottiePlayer";

export default function QuestionPage() {
  const containerRef = useRef(null);
  const noRef = useRef(null);
  const [noPos, setNoPos] = useState({ left: "60%", top: "70%" });
  const [accepted, setAccepted] = useState(false);

  const moveNo = () => {
    const container = containerRef.current;
    const button = noRef.current;

    if (!container || !button) {
      setNoPos({
        left: `${10 + Math.random() * 70}%`,
        top: `${40 + Math.random() * 40}%`
      });
      return;
    }

    const rect = container.getBoundingClientRect();
    const btn = button.getBoundingClientRect();
    const maxLeft = Math.max(8, rect.width - btn.width - 8);
    const maxTop = Math.max(8, rect.height - btn.height - 8);
    const left = Math.floor(8 + Math.random() * (maxLeft - 8));
    const top = Math.floor(8 + Math.random() * (maxTop - 8));

    setNoPos({ left: `${left}px`, top: `${top}px` });
  };

  return (
    <main className="question-page" ref={containerRef}>
      <div className="question-title">Will you be my valentine?</div>
      <div className="question-content">
        <LottiePlayer
          className="lottie-large"
          src="/cat-love.lottie"
          autoplay
          loop
        />

        {!accepted && (
          <div className="button-row">
            <button className="btn yes" onClick={() => setAccepted(true)}>
              Yes
            </button>
          </div>
        )}

        {accepted && (
          <div className="image-wrap">
            <Image
              src="/proposal.jpeg"
              alt="Special moment"
              width={520}
              height={520}
              className="proposal-img"
              priority
            />
            <p className="subtitle">I love you, Pachuuu.</p>
          </div>
        )}
      </div>

      {!accepted && (
        <button
          ref={noRef}
          className="btn no"
          style={{ left: noPos.left, top: noPos.top }}
          onClick={moveNo}
        >
          No
        </button>
      )}
    </main>
  );
}
