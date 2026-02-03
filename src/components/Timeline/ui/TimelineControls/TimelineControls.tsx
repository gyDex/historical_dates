import { useCallback, useMemo, useState } from 'react';
import { useTimeline } from '../../../../context/TimelineContext'
import styles from './TimelineControls.module.scss'
import { padTwoDigits } from '../../../../utils/padTwoDigits';

export const TimelineControls = () => {

    const { items, selectedIndex, setSelectedIndex } = useTimeline();

    const [isLoading, setLoading] = useState(false)

    const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

    const currentIndex = useCallback(() => padTwoDigits((selectedIndex + 1).toString()), [selectedIndex])

    const countItems = useCallback(() => padTwoDigits((items.length).toString()), [items.length])

    const next = async () => {
        if (selectedIndex < items.length - 1 && !isLoading) {
            setLoading(true);
            setSelectedIndex(selectedIndex + 1);
            await delay(1000);
            setLoading(false);
        }
    }

    const prev = async () => {
        if (selectedIndex > 0 && !isLoading) {
            setLoading(true);
            setSelectedIndex(selectedIndex - 1);
            await delay(1000);
            setLoading(false);
        }
    }

    return (
        <section className={styles["timeline-controls"]}>
            <div className={styles["timeline-right"]}>
                <span className={styles["timeline-controls__title"]}>{currentIndex()}/{countItems()}</span>
                
                <div className={styles['timeline-controls__btn-container']}>
                    <button onClick={prev} className={`${styles["timeline-controls__btn"]} ${selectedIndex  === 0 && styles["timeline-controls__btn_disabled"]}`}>
                        <svg className={`${styles["timeline-controls__btn-svg_desktop"]}`} width="9" height="14" viewBox="0 0 9 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M7.66418 0.707108L1.41419 6.95711L7.66418 13.2071" stroke="#42567A" strokeWidth="2"/>
                        </svg>

                        <svg className={`${styles["timeline-controls__btn-svg_mobile"]}`} width="6" height="8" viewBox="0 0 6 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M4.53918 0.707093L1.41418 3.83209L4.53918 6.95709" stroke="#42567A" stroke-width="2"/>
                        </svg>
                    </button>

                    <button  onClick={next} className={`${styles["timeline-controls__btn"]}  ${selectedIndex + 1 === items.length && styles["timeline-controls__btn_disabled"]}`}>
                        <svg className={`${styles["timeline-controls__btn-svg_desktop"]}`} width="9" height="14" viewBox="0 0 9 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M0.707092 0.707108L6.95709 6.95711L0.707093 13.2071" stroke="#42567A" strokeWidth="2"/>
                        </svg>

                        <svg className={`${styles["timeline-controls__btn-svg_mobile"]}`} width="6" height="8" viewBox="0 0 6 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M0.707154 0.707093L3.83215 3.83209L0.707155 6.95709" stroke="#42567A" stroke-width="2"/>
                        </svg>
                    </button>
                </div>
            </div>

            <div className={styles["timeline-controls__pagination"]}>
                {Array.from({ length: items.length }).map((_, i) => (
                    <div onClick={() => {setSelectedIndex(i)}} className={`${styles["timeline-controls__pagination-item"]} ${selectedIndex === i && styles["timeline-controls__pagination-item_active"]}`} key={i} />
                ))}
            </div>
        </section>
    )
}
