import './../../../../assets/fonts/Bebas_Neue/styles.css'
import styles from './TimelineSlide.module.scss'
import { ITimelineSlide } from '../../types'

export const TimelineSlide: React.FC<ITimelineSlide> = ({title, description}) => {
  return (
    <div className={styles["timeline-slide"]}>
      <span className={styles["timeline-slide__title"]}>{title}</span>
      <span className={styles["timeline-slide__description"]}>{description}</span>
    </div>
  )
}
