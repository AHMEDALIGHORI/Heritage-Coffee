import { useEffect } from 'react';
import LocomotiveScroll from 'locomotive-scroll';
import 'locomotive-scroll/dist/locomotive-scroll.css';

export default function SmoothScroll() {
    useEffect(() => {
        const scroll = new LocomotiveScroll({
            el: document.querySelector('[data-scroll-container]') || document.body,
            smooth: true,
            multiplier: 1,
            class: 'is-reveal',
        });

        return () => {
            if (scroll) scroll.destroy();
        };
    }, []);

    return null;
}
