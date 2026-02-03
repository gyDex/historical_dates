import { useEffect, useRef, useState } from 'react';
import styles from './TimelineCircle.module.scss';
import gsap from 'gsap';
import { useTimeline } from '../../../../context/TimelineContext';
import { historical_dates } from '../../../../data/historical_dates';

export const TimelineCircle = () => {

    const { selectedIndex, setSelectedIndex, items } = useTimeline();

    const size = 530;
    const center = size / 2;
    const radius = center;

    const n = items.length;
    const anglePerItem = 360 / n; 

    const [selectedCircle, setSelectedCircle] = useState(0);
    const [rotation, setRotation] = useState(0); 

    const titleRefs = useRef<(HTMLDivElement | null)[]>([]);
    titleRefs.current = items.map((_, i) => titleRefs.current[i] ?? null);
    
    useEffect(() => {
        const currentTitle = titleRefs.current[selectedIndex];

        gsap.to(currentTitle, {
            opacity: 0,
            duration: 0.5,
            ease: "power1.out",
            onComplete: () => {
                setDisplayedIndex(selectedIndex);
                gsap.to(currentTitle, {
                    opacity: 1,
                    duration: 0.8,
                    ease: "power1.out",
                });
            }
        })
    }, [])
    
    useEffect(() => {
        handleSelect(selectedIndex)
    }, [selectedIndex])

    const [displayedIndex, setDisplayedIndex] = useState(selectedIndex);

    useEffect(() => {
        gsap.set(titleRefs.current[displayedIndex], {
            opacity: 0,
        })

        gsap.set(titleRefs.current[selectedIndex], {
            opacity: 0
        })

        if (selectedIndex === displayedIndex) return;

        const currentTitle = titleRefs.current[selectedIndex];
        
        if (!currentTitle) return;
             
        const timeout =  setTimeout(() => gsap.to(currentTitle, {
            opacity: 0,
            duration: 0.5,
            ease: "power1.out",
            onComplete: () => {
                setDisplayedIndex(selectedIndex);
                gsap.to(currentTitle, {
                    opacity: 1,
                    duration: 0.8,
                    ease: "power1.out",
                });
            }
        }), 300);

        return () => clearTimeout(timeout)

    }, [selectedIndex]);

    const handleSelect = (index: number) => {
        if (index === selectedCircle) return;

        setSelectedIndex(index)

        let diff = index - selectedCircle;

        if (diff > n / 2) diff -= n;
        if (diff < -n / 2) diff += n;

        const angleChange = -diff * anglePerItem; 
        const newRotation = rotation + angleChange;

        setSelectedCircle(index);
        setRotation(newRotation);
    };

    return (
        <section
            className={styles['timeline-circle']}
            style={{ width: size, height: size }}
        >
            <div
                className={styles['timeline-circle__rotator']}
                style={{
                    transform: `rotate(${rotation - 60}deg)`,
                    transition: 'transform 1s ease',
                }}
            >
                {items.map((_, i) => {
                    const angle = anglePerItem * i;
                    const x = center + radius * Math.cos((angle * Math.PI) / 180);
                    const y = center + radius * Math.sin((angle * Math.PI) / 180);

                    return (
                        <div
                            key={i}
                            onClick={() => handleSelect(i)}
                            className={`${styles['timeline-circle__item-wrapper']} ${
                                selectedCircle === i &&
                                styles['timeline-circle__item-wrapper_active']
                            }`}
                            style={{ left: x, top: y }}
                        >
                        <div className={styles['timeline-circle__item']}>
                            <div
                                className={styles['timeline-circle__item-content']}
                                style={{
                                    transform: `translate(-50%, -50%) rotate(${-rotation + 60}deg)`,
                                }}
                            >
                                <div className={styles['timeline-circle__item-number']}>
                                    {i + 1}
                                </div>
                                <div
                                    ref={(el: any) => titleRefs.current[i] = el}
                                    className={styles['timeline-circle__title']}
                                >
                                    {historical_dates[displayedIndex].name}
                                </div>
                            </div>
                        </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
};
