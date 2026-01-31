import { Timeline } from "./Timeline/Timeline";

export default function App() {
  return (
    <>
      <Timeline />
      <Timeline /> {/* проверка независимости */}
    </>
  );
}
