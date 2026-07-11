interface WaveDividerProps {
  className?: string;
  color?: string;
  flip?: boolean;
}

export function WaveDivider({ className = '', color = '#FAF7F2', flip = false }: WaveDividerProps) {
  return (
    <div className={`w-full overflow-hidden leading-none ${className}`} style={{ transform: flip ? 'rotate(180deg)' : undefined }}>
      <svg
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        className="w-full h-16 md:h-20"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0,32 C240,80 480,0 720,24 C960,48 1200,80 1440,32 L1440,80 L0,80 Z"
          fill={color}
        />
      </svg>
    </div>
  );
}

export function CurveDivider({ className = '', color = '#FAF7F2', flip = false }: WaveDividerProps) {
  return (
    <div className={`w-full overflow-hidden leading-none ${className}`} style={{ transform: flip ? 'rotate(180deg)' : undefined }}>
      <svg
        viewBox="0 0 1440 60"
        preserveAspectRatio="none"
        className="w-full h-12"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z"
          fill={color}
        />
      </svg>
    </div>
  );
}

export function GradientOrbs({ className = '' }: { className?: string }) {
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      <div
        className="absolute -top-20 -left-20 w-72 h-72 rounded-full opacity-20 animate-float-slow"
        style={{ background: 'radial-gradient(circle, rgba(240,191,77,0.4) 0%, transparent 70%)' }}
      />
      <div
        className="absolute top-1/3 -right-20 w-96 h-96 rounded-full opacity-15 animate-float"
        style={{ background: 'radial-gradient(circle, rgba(18,132,89,0.4) 0%, transparent 70%)' }}
      />
      <div
        className="absolute bottom-0 left-1/4 w-64 h-64 rounded-full opacity-10 animate-float-slow"
        style={{ background: 'radial-gradient(circle, rgba(212,128,116,0.3) 0%, transparent 70%)', animationDelay: '2s' }}
      />
    </div>
  );
}

export function RiceGrainPattern({ className = '', opacity = 0.04 }: { className?: string; opacity?: number }) {
  return (
    <div className={`absolute inset-0 pointer-events-none ${className}`} style={{ opacity }}>
      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="riceGrain" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
            <ellipse cx="30" cy="30" rx="8" ry="3" fill="#C9810A" transform="rotate(30 30 30)" />
            <ellipse cx="0" cy="0" rx="8" ry="3" fill="#C9810A" transform="rotate(30 0 0)" />
            <ellipse cx="60" cy="60" rx="8" ry="3" fill="#C9810A" transform="rotate(30 60 60)" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#riceGrain)" />
      </svg>
    </div>
  );
}

export function AnimatedRicePlant({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Stem */}
      <path d="M50 120 L50 40" stroke="#0E6644" strokeWidth="2.5" strokeLinecap="round" />
      {/* Leaves */}
      <path d="M50 90 Q30 80 20 60" stroke="#128459" strokeWidth="2" fill="none" strokeLinecap="round" className="animate-sway" />
      <path d="M50 80 Q70 70 80 50" stroke="#128459" strokeWidth="2" fill="none" strokeLinecap="round" className="animate-sway" style={{ animationDelay: '0.5s' }} />
      <path d="M50 70 Q35 55 28 40" stroke="#16A34A" strokeWidth="2" fill="none" strokeLinecap="round" className="animate-sway" style={{ animationDelay: '1s' }} />
      <path d="M50 60 Q65 50 72 35" stroke="#16A34A" strokeWidth="2" fill="none" strokeLinecap="round" className="animate-sway" style={{ animationDelay: '1.5s' }} />
      {/* Rice grains at top */}
      <g className="animate-sway" style={{ transformOrigin: '50px 40px' }}>
        <ellipse cx="50" cy="30" rx="3" ry="6" fill="#F0BF4D" transform="rotate(-15 50 30)" />
        <ellipse cx="42" cy="35" rx="3" ry="6" fill="#E0A028" transform="rotate(-25 42 35)" />
        <ellipse cx="58" cy="35" rx="3" ry="6" fill="#E0A028" transform="rotate(15 58 35)" />
        <ellipse cx="46" cy="22" rx="3" ry="6" fill="#F0BF4D" transform="rotate(-10 46 22)" />
        <ellipse cx="54" cy="22" rx="3" ry="6" fill="#F0BF4D" transform="rotate(10 54 22)" />
        <ellipse cx="50" cy="16" rx="3" ry="6" fill="#F0BF4D" />
      </g>
    </svg>
  );
}
