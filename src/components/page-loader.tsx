import { useEffect, useState } from "react";
import logo from "@/assets/logo.jpg";

export function PageLoader() {
  const [loading, setLoading] = useState(true);
  const [fade, setFade] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);

  useEffect(() => {
    // Only start the fade out timer once the image is actually fully loaded
    if (!imgLoaded) return;
    
    // Keep loader for 1s after image loads to look cool, then fade out
    const timer1 = setTimeout(() => setFade(true), 1000);
    // Remove from DOM after fade completes
    const timer2 = setTimeout(() => setLoading(false), 1500);
    
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [imgLoaded]);

  if (!loading) return null;

  return (
    <div 
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background transition-opacity duration-500 ease-in-out ${
        fade ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="relative flex flex-col items-center">
        {/* Glow effect behind logo */}
        <div className={`absolute inset-0 -m-8 rounded-full bg-primary/20 blur-3xl transition-opacity duration-500 ${
          imgLoaded ? "opacity-100 animate-pulse" : "opacity-0"
        }`} />
        
        {/* Logo Container with skeleton placeholder */}
        <div className="relative z-10 h-24 w-24 rounded-full border-2 border-primary shadow-2xl bg-muted overflow-hidden flex items-center justify-center">
          {/* Skeleton Text */}
          <span className={`font-serif italic text-primary text-xl font-bold transition-opacity duration-300 ${
            imgLoaded ? "opacity-0" : "opacity-100 animate-pulse"
          }`}>
            kF
          </span>
          
          {/* Actual Logo Image */}
          <img 
            src={logo} 
            alt="KitchenFit" 
            onLoad={() => setImgLoaded(true)}
            className={`absolute inset-0 h-full w-full object-cover transition-all duration-500 ${
              imgLoaded ? "opacity-100 scale-100 animate-bounce" : "opacity-0 scale-95"
            }`}
            style={{ animationDuration: '2s' }}
          />
        </div>
        
        {/* Loading bar */}
        <div className="mt-8 h-1 w-48 overflow-hidden rounded-full bg-muted">
          <div className="h-full bg-primary animate-[loading_1s_ease-in-out_infinite]" />
        </div>
      </div>
    </div>
  );
}
