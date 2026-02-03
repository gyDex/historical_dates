import { Timeline } from "./components/Timeline/Timeline";
import { TimelineProvider } from "./context/TimelineContext";

export default function App() {
  return (
    <>
      <TimelineProvider>
        <Timeline />
      </TimelineProvider>
    </>
  );
}
