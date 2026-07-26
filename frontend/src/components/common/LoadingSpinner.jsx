import React from "react";

export default function LoadingSpinner({ size = 64, color = "#ffffff" }) {

    const barCount = 18;
    const bars = Array.from({ length: barCount });

    return (
        <div
            style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: size,
                height: size,
                position: "relative",
            }}
        >
            <style>{`
        @keyframes spinner-fade {
          0% { opacity: 1; }
          100% { opacity: 0.15; }
        }
      `}</style>
            {bars.map((_, i) => {
                const rotation = i * (360 / barCount);
                const delay = -(1.1 - i * (1.1 / barCount));
                return (
                    <div
                        key={i}
                        style={{
                            position: "absolute",
                            width: size * 0.06,
                            height: size * 0.22,
                            backgroundColor: color,
                            borderRadius: size * 0.04,
                            top: size * 0.05,
                            left: "50%",
                            marginLeft: -(size * 0.03),
                            transformOrigin: `${size * 0.03}px ${size * 0.45}px`,
                            transform: `rotate(${rotation}deg)`,
                            animation: "spinner-fade 1.1s linear infinite",
                            animationDelay: `${delay}s`,
                        }}
                    />
                );
            })}
        </div>
    );
}