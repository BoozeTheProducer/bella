import { TALE_OF_THE_TAPE } from "@/lib/constants";
import { BearVideoContainer } from "./BearVideoContainer";

interface BearVideoProps {
  videoSrc?: string;
}

export function BearVideo({ videoSrc }: BearVideoProps) {
  return (
    <BearVideoContainer
      videoSrc={videoSrc}
      posterSrc={TALE_OF_THE_TAPE.bearVideo}
    />
  );
}
