import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import gsap from 'gsap';
import styles from './TimelineSlider.module.scss';
import { TimelineSlide } from '../TimelineSlide/TimelineSlide';
import { useTimeline } from '../../../../context/TimelineContext';
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

export const TimelineSlider = () => {

    const { items, selectedIndex } = useTimeline();

    const [pendingIndex, setPendingIndex] = useState<number>(0);
    
    const dates = useMemo(() => items[pendingIndex].dates, [pendingIndex]);
    
    const containerRef = useRef<HTMLDivElement | null>(null);


    useLayoutEffect(() => {
      if (!containerRef.current) return;

      const tl = gsap.timeline();

      tl.to(containerRef.current, {
          opacity: 0,
          duration: 0.8,
          ease: 'power1.out',
          onComplete: () => {
            setPendingIndex(selectedIndex);

            gsap.fromTo(
              containerRef.current,
              { opacity: 0, y: 10 },
              {
                opacity: 1,
                y: 0,
                duration: 0.6,
                ease: 'power1.out',
                clearProps: 'transform',
              }
            );
          },
        });


        return () => {
          tl.kill();
        };
      }, [selectedIndex]);

    return (
        <div ref={containerRef} className={styles["timeline-slider-container"]}>
          <span className={styles["timeline-slider__title"]}>{items[pendingIndex].name}</span>

          <div className={styles["timeline-slider__line"]} />

          <div className={styles["timeline-slider__content"]}>
            <div className={styles["timeline-slider__prev"]}>
              <svg width="8" height="12" viewBox="0 0 8 12" fill="none">
                <path d="M7 0.707L1 6.707L7 11.707" stroke="#3877EE" strokeWidth="2"/>
              </svg>
            </div>
            <div className={styles["timeline-slider__next"]}>
              <svg width="8" height="12" viewBox="0 0 8 12" fill="none">
                <path d="M1 0.707L7 6.707L1 11.707" stroke="#3877EE" strokeWidth="2"/>
              </svg>
            </div>

            <Swiper
              className={styles["timeline-slider"]}
              modules={[Navigation]}
              spaceBetween={80}
              navigation={{
                nextEl: `.${styles["timeline-slider__next"]}`,
                prevEl: `.${styles["timeline-slider__prev"]}`,
              }}
              breakpoints={{
                320: { slidesPerView: 1.6, spaceBetween: 25 },
                1024: { slidesPerView: 3, spaceBetween: 80 },
              }}
            >
              {dates.map((item, i) => (
                <SwiperSlide key={i} className={i !== 1  ? styles['timeline-slider__odd-slide'] : styles['timeline-slider__even-slide']}>
                  <TimelineSlide
                    title={item.year}
                    description={item.description}
                  />
                </SwiperSlide>
              ))}
            </Swiper>

          </div>
        </div>
    );
};
