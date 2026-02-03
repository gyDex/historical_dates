import { useEffect, useRef } from 'react';
import { useTimeline } from '../../../../context/TimelineContext';
import styles from './TimelineYears.module.scss'
import gsap from 'gsap';

export const TimelineYears = () => {
  const { selectedIndex, setSelectedIndex, items } = useTimeline();

  const startDateRef = useRef<HTMLDivElement | null>(null);
  const endDateRef = useRef<HTMLDivElement | null>(null);
  const prevStart = useRef(parseInt(items[selectedIndex].startDate));
  const prevEnd = useRef(parseInt(items[selectedIndex].endDate));

  useEffect(() => {
    gsap.fromTo(
      startDateRef.current,
      { innerText: prevStart.current },
      { innerText: parseInt(items[selectedIndex].startDate), duration: 1, snap: { innerText: 1 } }
    );
    prevStart.current = parseInt(items[selectedIndex].startDate);

    gsap.fromTo(
      endDateRef.current,
      { innerText: prevEnd.current },
      { innerText: parseInt(items[selectedIndex].endDate), duration: 1, snap: { innerText: 1 } }
    );
    prevEnd.current = parseInt(items[selectedIndex].endDate);
  }, [selectedIndex, items]);

  return (
    <section className={styles?.['timeline-years']}>
        <div className={styles?.['timeline-years__wrap']}>
            <h1 ref={startDateRef} className={`${styles['timeline-years__title']} ${styles['timeline-years__title_right']}`}>{items[selectedIndex].startDate}</h1>
            <h1 ref={endDateRef} className={`${styles['timeline-years__title']} ${styles['timeline-years__title_left']}`}>{items[selectedIndex].endDate}</h1>
        </div>
    </section>
  )
}