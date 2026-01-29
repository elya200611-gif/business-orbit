import React, { useEffect, useState, useRef, MouseEvent, ReactNode, FC, ButtonHTMLAttributes } from 'react';

// --- Custom Cursor ---
export const CustomCursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const moveCursor = (e: globalThis.MouseEvent) => {
      if (cursorRef.current && ringRef.current) {
        cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
        // Add a slight delay/lag to the ring for organic feel
        setTimeout(() => {
          if (ringRef.current) {
            ringRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
          }
        }, 80);
      }
    };

    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, []);

  return (
    <div className="custom-cursor fixed top-0 left-0 w-full h-full pointer-events-none z-[9999] overflow-hidden">
      <div 
        ref={cursorRef} 
        className="absolute w-[6px] h-[6px] bg-accent rounded-full -translate-x-1/2 -translate-y-1/2" 
        style={{ willChange: 'transform' }}
      />
      <div 
        ref={ringRef}
        className="absolute w-[32px] h-[32px] border border-accent/30 rounded-full -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ease-out"
        style={{ willChange: 'transform' }}
      />
    </div>
  );
};

// --- Reveal Animation Wrapper ---
interface RevealProps {
  children?: ReactNode;
  delay?: number;
  className?: string;
  width?: "fit-content" | "100%";
}

export const Reveal: FC<RevealProps> = ({ children, width = "100%", delay = 0, className = "" }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -50px 0px" }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  const transitionDelay = `${delay}ms`;

  return (
    <div
      ref={ref}
      style={{ width }}
      className={`transform transition-all duration-1000 cubic-bezier(0.2, 0, 0.2, 1) ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-[40px]"
      } ${className}`}
      data-delay={transitionDelay}
    >
      <div style={{ transitionDelay }}>{children}</div>
    </div>
  );
};

// --- Magnetic Button ---
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost';
  children: ReactNode;
  className?: string;
}

export const Button: FC<ButtonProps> = ({ variant = 'primary', children, className = '', ...props }) => {
  const btnRef = useRef<HTMLButtonElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLButtonElement>) => {
    if (!btnRef.current) return;
    
    const rect = btnRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    // Magnetic intensity
    btnRef.current.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
  };

  const handleMouseLeave = () => {
    if (!btnRef.current) return;
    btnRef.current.style.transform = `translate(0px, 0px)`;
  };

  const baseStyles = "relative inline-flex items-center justify-center px-8 py-4 font-bold tracking-wide uppercase text-sm transition-all duration-300 ease-out active:scale-95 group";
  
  const variants = {
    primary: "bg-accent text-white hover:shadow-[0_0_20px_rgba(16,152,247,0.4)]",
    outline: "bg-transparent border border-white/20 text-white hover:border-accent hover:text-accent",
    ghost: "bg-transparent text-text-secondary hover:text-accent"
  };

  return (
    <button
      ref={btnRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {/* Button Content */}
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </button>
  );
};

// --- Section Wrapper ---
interface SectionProps {
  children?: ReactNode;
  id?: string;
  className?: string;
}

export const Section: FC<SectionProps> = ({ children, id, className = "" }) => (
  <section id={id} className={`relative py-32 lg:py-40 px-4 md:px-8 max-w-[1440px] mx-auto ${className}`}>
    {children}
  </section>
);

// --- Subdued Border Card ---
interface TechCardProps {
  children?: ReactNode;
  className?: string;
  hoverEffect?: boolean;
}

export const TechCard: FC<TechCardProps> = ({ children, className = "", hoverEffect = false }) => (
  <div className={`relative p-8 bg-surface rounded-none overflow-hidden group border border-white/5 ${className}`}>
    {/* Tech Gradient Border Top/Left */}
    <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-accent/50 to-transparent opacity-50" />
    <div className="absolute top-0 left-0 w-[1px] h-full bg-gradient-to-b from-accent/50 to-transparent opacity-50" />
    
    {/* Optional Red Error Glow on Hover */}
    {hoverEffect && (
      <div className="absolute inset-0 border border-transparent group-hover:border-red-500/50 transition-all duration-300 pointer-events-none" />
    )}
    {hoverEffect && (
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 shadow-[0_0_30px_rgba(239,68,68,0.15)] transition-all duration-300 pointer-events-none" />
    )}
    
    <div className="relative z-10 h-full">{children}</div>
  </div>
);