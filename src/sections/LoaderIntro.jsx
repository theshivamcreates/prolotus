import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import useAppStore from '../store/useAppStore';

export default function LoaderIntro() {
  const { setLoaderDone } = useAppStore();
  const overlayRef = useRef(null);
  const pathRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setLoaderDone();
      if (overlayRef.current) overlayRef.current.style.display = 'none';
      return;
    }

    const path = pathRef.current;
    const text = textRef.current;
    const overlay = overlayRef.current;

    if (!path || !text || !overlay) return;

    const l = path.getTotalLength() + 5;

    // Initial state: path is invisible
    gsap.set(path, {
      strokeDasharray: l,
      strokeDashoffset: l,
      strokeWidth: '0px',
      opacity: 1
    });

    gsap.set(text, { opacity: 0, scale: 1 });

    // Overlay starts dark so the scribble draws over a black screen
    gsap.set(overlay, { backgroundColor: '#121212' });
    // Set initial state for the app content
    const appContent = document.querySelector('main');
    if (appContent) {
      gsap.set(appContent, { opacity: 0, scale: 1.03 });
    }

    const tl = gsap.timeline({
      onComplete: () => {
        setLoaderDone();
        gsap.set(overlay, { display: 'none', pointerEvents: 'none' });
      }
    });

    // 1. Scribble draws IN and fills screen (0s to 1s)
    tl.to(path, {
      strokeDashoffset: 0,
      duration: 0.7,
      ease: 'power2.inOut'
    }, 0);

    tl.to(path, {
      strokeWidth: '5000px', // Increased width
      duration: 0.7,
      ease: 'power2.inOut'
    }, 0);

    // 2. Text fades in and shakes for 2 seconds
    tl.to(text, {
      opacity: 1,
      duration: 0.3,
      ease: 'power2.out',
      onStart: () => {
        gsap.to(text, { rotation: 5, duration: 0.15, repeat: -1, yoyo: true, ease: 'steps(1)' });
      }
    }, 0.7);

    // 3. Text fades out
    tl.to(text, {
      opacity: 0,
      duration: 0.5,
      onComplete: () => {
        gsap.killTweensOf(text);
      }
    }, 2.5);

    // 4. Remove dark background instantly right before un-drawing
    tl.set(overlay, { backgroundColor: 'transparent' }, 3.0);

    // 5. Scribble un-draws OUT to reveal app (3.0s to 4.0s)
    tl.to(path, {
      strokeDashoffset: -l, // Undraws from top-left towards bottom/right
      duration: 1,
      ease: 'power2.inOut'
    }, 3.0);

    tl.to(path, {
      strokeWidth: '0%',
      duration: 1,
      ease: 'power2.inOut'
    }, 3.0);

    // App opacity fades in 0 to 1 during the un-draw
    if (appContent) {
      tl.to(appContent, {
        opacity: 1,
        duration: 1,
        ease: 'power2.inOut'
      }, 3.0);

      // App slightly scales down for 0.3s AFTER the animation
      tl.to(appContent, {
        scale: 1,
        duration: 0.1,
        ease: 'power2.out'
      }, 4.0);
    }

    return () => tl.kill();
  }, [setLoaderDone]);

  return (
    <div ref={overlayRef} className="fixed inset-0 z-[10000] flex items-center justify-center pointer-events-auto bg-[#121212]">
      <div ref={textRef} className="absolute z-10 text-[#121212] font-serif font-semibold text-[clamp(3rem,8vw,6rem)]">
        Prolotus
      </div>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="100%"
        viewBox="0 0 3222 3114"
        fill="none"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full text-[#C5A059]"
      >
        <path
          ref={pathRef}
          d="M299.654 453.865C505.574 319.225 711.494 184.585 836.054 109.945C960.614 35.3048 997.574 24.7448 944.014 110.385C890.454 196.025 745.254 378.185 571.454 634.385C397.654 890.585 199.654 1215.3 110.854 1382.58C22.0544 1549.86 48.4544 1549.86 77.8944 1540.62C107.334 1531.38 139.014 1512.9 367.854 1319.9C596.694 1126.9 1021.73 759.945 1255.21 555.065C1488.69 350.185 1517.73 318.505 1527.41 306.145C1537.09 293.785 1526.53 301.705 1346.85 618.625C1167.17 935.545 818.694 1561.22 635.214 1896.74C451.734 2232.26 443.814 2258.66 447.654 2268.3C451.494 2277.94 467.334 2270.02 511.134 2236.9C554.934 2203.78 626.214 2145.7 966.534 1817.46C1306.85 1489.22 1914.05 892.585 2263.81 557.505C2613.57 222.425 2687.49 166.985 2741.41 129.185C2795.33 91.3848 2827.01 72.9048 2843.33 67.3448C2859.65 61.7848 2859.65 69.7048 2849.09 96.2248C2838.53 122.745 2817.41 167.625 2584.77 544.505C2352.13 921.385 1370.37 2165.43 1139.25 2537.83C908.134 2910.23 902.854 2926.07 902.774 2939.51C902.694 2952.95 907.974 2963.51 1255.21 2613.87C1602.45 2264.23 2829.73 1017.54 2903.53 1071.46C2977.33 1125.38 2176.12 2817.04 2128 3037C2079.88 3256.96 2911.24 2018.56 3172 1793"
          stroke="currentColor"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
