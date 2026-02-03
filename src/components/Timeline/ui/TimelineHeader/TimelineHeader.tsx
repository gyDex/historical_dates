import styles from './TimelineHeader.module.scss';

export const TimelineHeader = () => {
  return (
    <section className={styles?.['timeline-header']}>
        <div className={styles?.['timeline-header__line']} />
        <div className={styles?.['timeline-header__text-wrap']}>
            <h1 className={styles?.['timeline-header__text']}>
                Исторические даты
            </h1>
        </div>
    </section >
  );
}