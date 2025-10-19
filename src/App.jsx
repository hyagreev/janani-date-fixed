import React from "react";

const Butterfly = ({ i }) => {
  // randomized properties for each butterfly instance (based on index to be deterministic)
  const leftStart = (i * 13) % 100; // percent
  const delay = (i * 0.7) % 6; // seconds
  const duration = 8 + (i % 5); // seconds
  const scale = 0.8 + (i % 3) * 0.15;

  const style = {
    left: `${leftStart}%`,
    animationDelay: `${delay}s`,
    animationDuration: `${duration}s`,
    transform: `scale(${scale})`
  };

  return (
    <div className="butterfly" style={style} aria-hidden="true">
      <span className="butterfly-emoji">🦋</span>
    </div>
  );
};

export default function App() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-rainbow relative overflow-hidden text-gray-800">
      {/* Flying butterflies */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 12 }).map((_, i) => (
          <Butterfly key={i} i={i} />
        ))}
      </div>

      <div className="z-10 max-w-2xl mx-6 w-full">
        <div className="backdrop-blur-sm bg-white/60 rounded-3xl p-8 md:p-12 shadow-2xl border border-white/40">
          <h1 className="text-4xl md:text-5xl font-extrabold text-center mb-4 bg-clip-text text-transparent bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600">
            Janani 🌈
          </h1>
          <p className="text-center text-xl md:text-2xl text-gray-800 mb-8">
            Will you go out on a second date with me?
          </p>

          <div className="flex justify-center gap-6">
            <button
              className="px-8 py-3 rounded-2xl font-semibold shadow-lg transform transition hover:scale-105 focus:outline-none focus:ring-4 focus:ring-pink-200"
              aria-label="Yes"
            >
              Yes 💖
            </button>

            <button
              className="px-8 py-3 rounded-2xl font-semibold shadow-lg transform transition hover:scale-105 focus:outline-none focus:ring-4 focus:ring-pink-200"
              aria-label="Yup"
            >
              Yup 😍
            </button>
          </div>

          <p className="text-sm text-center text-gray-600 mt-6">
            (Buttons are decorative and do not perform actions — just enjoy the moment ✨)
          </p>
        </div>

        <p className="text-center text-xs text-white/90 mt-6">
          Made with ♥ — deploy to Vercel by pushing this repo and importing it.
        </p>
      </div>

      {/* Decorative footer rainbow line */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 w-11/12 h-1 rounded-full bg-gradient-to-r from-red-400 via-yellow-300 to-blue-500 opacity-70"></div>

      {/* Styles */}
      <style>{`
        /* Flying butterflies animation: they drift diagonally across the screen and loop */
        .butterfly {
          position: absolute;
          top: calc(10% + 10vh);
          will-change: transform, opacity;
          animation-name: fly-across;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }
        .butterfly-emoji {
          font-size: 28px;
          display: inline-block;
          transform-origin: center;
        }
        @keyframes fly-across {
          0% {
            transform: translate(-20vw, 0) rotate(-10deg);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          50% {
            transform: translate(15vw, -15vh) rotate(10deg);
          }
          90% {
            opacity: 1;
          }
          100% {
            transform: translate(40vw, -30vh) rotate(25deg);
            opacity: 0;
          }
        }

        /* Soft glass card */
        .bg-rainbow {
          background: linear-gradient(135deg, #fff0f6 0%, #f3e8ff 25%, #e0f2fe 50%, #ecfccb 75%, #fff7ed 100%);
        }

        /* Button gradients */
        button:first-of-type {
          background: linear-gradient(90deg, #ff7ab6, #b794f4);
          color: white;
        }
        button:last-of-type {
          background: linear-gradient(90deg, #ffd6a5, #ffb4a2);
          color: #4a1d6e;
        }

        /* Responsive tweaks */
        @media (min-width: 768px) {
          .butterfly-emoji { font-size: 36px; }
          .butterfly { top: calc(5% + 5vh); }
        }
      `}</style>
    </div>
  );
}
