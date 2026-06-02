   export const TOTAL = 30;
   export const R = 20;
   export const CIRC = 2 * Math.PI * R;

export default function CountdownRing({ seconds }: { seconds: number }) {
    const progress = seconds / TOTAL;
    const dash = CIRC * progress;
    const color = seconds > 15 ? "#8b5cf6" : seconds > 7 ? "#f59e0b" : "#ef4444";

    return (
        <div className="relative inline-flex items-center justify-center">
            <svg width="56" height="56" className="-rotate-90">
                <circle cx="28" cy="28" r={R} fill="none" stroke="#e5e7eb" strokeWidth="3" />
                <circle
                    cx="28" cy="28" r={R}
                    fill="none"
                    stroke={color}
                    strokeWidth="3"
                    strokeDasharray={`${dash} ${CIRC}`}
                    strokeLinecap="round"
                    style={{ transition: "stroke-dasharray 1s linear, stroke 0.5s" }}
                />
            </svg>
            <span className="absolute text-sm font-bold tabular-nums" style={{ color }}>
                {seconds}
            </span>
        </div>
    );
}