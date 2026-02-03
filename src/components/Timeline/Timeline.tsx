
import { TimelineCircle, TimelineControls, TimelineHeader, TimelineSlider, TimelineYears } from './ui'
import './Timeline.scss'

export const Timeline = () => {
  return (
    <section className='timeline'>
      <section className='timeline__wrap'>
        <div className='timeline__top'>
          <TimelineHeader />
        </div>
        <div className='timeline__center'>
          <TimelineYears />
          <TimelineCircle />
        </div>
        <div className='timeline__bottom'>
          <TimelineControls />
          <TimelineSlider />
        </div>
      </section>
    </section>
  )
}
