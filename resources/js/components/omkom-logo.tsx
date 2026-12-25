import { useEffect, useRef, useState } from 'react';

// The symbol from the brand logo files (viewBox "9 7 171 45"), split into
// its five bars so they can draw in one after another, as the OMKOM logo
// does in the Botswana Civics footer.
const BARS = [
    { x: 19, y: 0, w: 8, h: 100, fill: '#00A7CB' },
    { x: 46, y: 0, w: 8, h: 100, fill: '#C85302' },
    { x: 73, y: 0, w: 8, h: 100, fill: '#00A7CB' },
    { x: 0, y: 30, w: 100, h: 8, fill: '#00A7CB' },
    { x: 0, y: 62, w: 100, h: 8, fill: '#00A7CB' },
];

/**
 * The brand logo image with its symbol drawn over it as animated bars. The
 * image's own symbol is masked out, so at rest it looks exactly like the
 * logo file. `drawOn="load"` draws on mount; `"view"` waits until the logo
 * scrolls into view.
 */
export function OmkomLogo({
    src,
    drawOn,
}: {
    src: string;
    drawOn: 'load' | 'view';
}) {
    const ref = useRef<HTMLSpanElement>(null);
    const [drawn, setDrawn] = useState(drawOn === 'load');

    useEffect(() => {
        if (drawn || !ref.current) return;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setDrawn(true);
                    observer.disconnect();
                }
            },
            { rootMargin: '0px 0px -40px 0px' },
        );
        observer.observe(ref.current);
        return () => observer.disconnect();
    }, [drawn]);

    return (
        <span
            ref={ref}
            className={`omkom-logo ${drawn ? 'is-drawing' : 'is-waiting'}`}
        >
            <img src={src} alt="OMKOM" width="171" height="45" />
            <svg viewBox="9 7 171 45" aria-hidden="true">
                <g transform="translate(14 11) scale(.37)">
                    {BARS.map((bar, index) => (
                        <rect
                            key={index}
                            className={bar.w > bar.h ? 'bar-h' : 'bar-v'}
                            x={bar.x}
                            y={bar.y}
                            width={bar.w}
                            height={bar.h}
                            fill={bar.fill}
                            style={{ animationDelay: `${index * 0.12}s` }}
                        />
                    ))}
                </g>
            </svg>
        </span>
    );
}
