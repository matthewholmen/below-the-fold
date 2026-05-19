import Dispatch from "@/components/Dispatch";
import { getLatestDispatch } from "@/lib/dispatches";

export default function HomePage() {
  const dispatch = getLatestDispatch();
  return <Dispatch dispatch={dispatch} />;
}
