import { useEffect } from 'react';
import { gsap } from 'gsap';

const ANIMATION_CONFIG = {
  transitionScribble: {
    durationIn: 0.8,
    durationOut: 1.5,
    scale: 1,
    strokeWidthStart: '0%',
    strokeWidthMax: '400px'
  }
};

export default function TransitionScribble() {
    useEffect(() => {
        // Wait for the DOM to settle so the navbar logo is available
        const initAnimation = () => {
            const logoClickable = document.querySelector('.logo-prolotus');
            const transitionScribblePath = document.querySelector('.transition-scribble path');
            const transitionScribbleSvg = document.querySelector('.transition-scribble');

            if (!logoClickable || !transitionScribblePath || !transitionScribbleSvg) return;

            // Prolotus brand colors for the scribble
            const transitionColors = [
                '#C5A059', // Gold
                '#D4B87A', // Light Gold
                '#A8863A', // Dark Gold
                '#121212', // Dark bg
                '#1E1E1E', // Card dark
                '#E8E8E8', // Light bg
            ];

            const runScribbleAnimation = (e) => {
                if (e) e.preventDefault();
                if (gsap.isTweening(transitionScribblePath) || gsap.isTweening(transitionScribbleSvg) || document.body.classList.contains('is-transitioning')) return;

                const config = ANIMATION_CONFIG.transitionScribble;
                const durIn = config.durationIn || 0.8;
                const durOut = config.durationOut || 1.5;

                gsap.set(transitionScribbleSvg, { scale: config.scale });

                const pathLength = transitionScribblePath.getTotalLength();
                const l = pathLength + 5;

                // Pick a random brand color for the scribble
                const randomColor = transitionColors[Math.floor(Math.random() * transitionColors.length)];
                transitionScribbleSvg.style.color = randomColor;

                // Determine contrast color for the logo overlay
                const darkColors = ['#121212', '#1E1E1E'];
                const logoColor = darkColors.includes(randomColor) ? '#C5A059' : '#121212';

                let transitionLogo = document.querySelector('.transition-logo');
                if (!transitionLogo) {
                    transitionLogo = document.createElement('div');
                    transitionLogo.className = 'transition-logo';
                    transitionLogo.style.cssText = 'position:fixed; top:50%; left:50%; transform:translate(-50%, -50%); z-index:10000; pointer-events:none; opacity:0; display:flex; justify-content:center; align-items:center; transition: color 0.1s;';
                    
                    // Create text logo matching the Prolotus brand
                    const textNode = document.createElement('span');
                    textNode.innerText = 'Prolotus';
                    textNode.style.fontFamily = '"Noto Serif", serif';
                    textNode.style.fontWeight = '600';
                    textNode.style.fontSize = 'clamp(3rem, 8vw, 6rem)';
                    
                    transitionLogo.appendChild(textNode);
                    document.body.appendChild(transitionLogo);
                }

                transitionLogo.style.color = logoColor;

                gsap.set(transitionScribblePath, { strokeDasharray: l, strokeDashoffset: l, strokeWidth: config.strokeWidthStart, opacity: 1 });
                gsap.set(transitionScribbleSvg, { opacity: 1, x: 0, y: 0, rotation: 0 });
                gsap.set(transitionLogo, { opacity: 0, scale: 1 });

                document.body.classList.add('is-transitioning');
                
                // Hide custom cursors during transition
                const cursorRing = document.querySelector('#custom-cursor-ring');
                const cursorDot = document.querySelector('#custom-cursor-dot');
                if (cursorRing) gsap.to(cursorRing, { opacity: 0, duration: 0.2 });
                if (cursorDot) gsap.to(cursorDot, { opacity: 0, duration: 0.2 });

                const drawTl = gsap.timeline({
                    onComplete: () => {
                        document.body.classList.remove('is-transitioning');
                        gsap.set(transitionScribblePath, { strokeWidth: '0%' });
                        gsap.set(transitionLogo, { opacity: 0 });
                        
                        // Restore custom cursors
                        if (cursorRing) gsap.to(cursorRing, { opacity: 1, duration: 0.2 });
                        if (cursorDot) gsap.to(cursorDot, { opacity: 1, duration: 0.2 });
                    }
                });

                drawTl.to(transitionScribblePath, { strokeDashoffset: 0, duration: durIn, ease: 'power1.inOut' }, 0);
                drawTl.to(transitionScribblePath, { strokeWidth: config.strokeWidthMax, duration: durIn, ease: 'power2.inOut' }, 0);

                drawTl.call(() => {
                    // Scroll to top using lenis if available, fallback to window.scrollTo
                    const lenis = window.__lenis;
                    if (lenis) lenis.scrollTo(0, { immediate: true });
                    else window.scrollTo({ top: 0, behavior: 'instant' });
                }, null, durIn);

                drawTl.to(transitionScribblePath, { strokeDashoffset: -l, duration: durOut, ease: 'power2.inOut' }, durIn);
                drawTl.to(transitionScribblePath, { strokeWidth: config.strokeWidthStart, duration: durOut, ease: 'power2.inOut' }, durIn);

                drawTl.set(transitionLogo, { autoAlpha: 0 }, 0);
                drawTl.to(transitionLogo, {
                    autoAlpha: 1, duration: durIn * 0.5, ease: 'power2.out',
                    onStart: () => {
                        // Wobble the text slightly
                        gsap.to(transitionLogo.querySelector('span'), { rotation: 5, duration: 0.15, repeat: -1, yoyo: true, ease: 'steps(1)', overwrite: 'auto' });
                    }
                }, durIn * 0.5);

                drawTl.set(transitionLogo, {
                    autoAlpha: 0,
                    onComplete: () => {
                        gsap.killTweensOf(transitionLogo.querySelector('span'));
                        gsap.set(transitionLogo.querySelector('span'), { rotation: 0 });
                    }
                }, durIn + (durOut * 0.48));
            };

            logoClickable.addEventListener('click', runScribbleAnimation);

            return () => {
                logoClickable.removeEventListener('click', runScribbleAnimation);
            };
        };

        // Delay slightly to ensure elements are rendered
        const timer = setTimeout(initAnimation, 200);
        return () => clearTimeout(timer);
    }, []);

    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="100%"
            viewBox="0 0 3222 3114"
            fill="none"
            preserveAspectRatio="none"
            className="transition-scribble fixed inset-0 w-full h-full pointer-events-none z-[9999]"
        >
            <path
                d="M299.654 453.865C505.574 319.225 711.494 184.585 836.054 109.945C960.614 35.3048 997.574 24.7448 944.014 110.385C890.454 196.025 745.254 378.185 571.454 634.385C397.654 890.585 199.654 1215.3 110.854 1382.58C22.0544 1549.86 48.4544 1549.86 77.8944 1540.62C107.334 1531.38 139.014 1512.9 367.854 1319.9C596.694 1126.9 1021.73 759.945 1255.21 555.065C1488.69 350.185 1517.73 318.505 1527.41 306.145C1537.09 293.785 1526.53 301.705 1346.85 618.625C1167.17 935.545 818.694 1561.22 635.214 1896.74C451.734 2232.26 443.814 2258.66 447.654 2268.3C451.494 2277.94 467.334 2270.02 511.134 2236.9C554.934 2203.78 626.214 2145.7 966.534 1817.46C1306.85 1489.22 1914.05 892.585 2263.81 557.505C2613.57 222.425 2687.49 166.985 2741.41 129.185C2795.33 91.3848 2827.01 72.9048 2843.33 67.3448C2859.65 61.7848 2859.65 69.7048 2849.09 96.2248C2838.53 122.745 2817.41 167.625 2584.77 544.505C2352.13 921.385 1370.37 2165.43 1139.25 2537.83C908.134 2910.23 902.854 2926.07 902.774 2939.51C902.694 2952.95 907.974 2963.51 1255.21 2613.87C1602.45 2264.23 2829.73 1017.54 2903.53 1071.46C2977.33 1125.38 2176.12 2817.04 2128 3037C2079.88 3256.96 2911.24 2018.56 3172 1793"
                stroke="currentColor"
                strokeLinecap="round"
                style={{ strokeWidth: '0%', strokeDashoffset: '0.001', strokeDasharray: '0px, 999999px' }}
            />
        </svg>
    );
}
