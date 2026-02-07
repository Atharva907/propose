"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import LottiePlayer from "./components/LottiePlayer";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => router.push("/question"), 5000);
    return () => clearTimeout(timer);
  }, [router]);

  return (
    <main className="centered">
      <div className="hero-card">
        <LottiePlayer
          className="lottie"
          src="/love-hearts.lottie"
          autoplay
          loop
        />
        <p className="subtitle">This is for you, Pachuuu.</p>
        <p className="small">Opening your surprise...</p>
      </div>
    </main>
  );
}
