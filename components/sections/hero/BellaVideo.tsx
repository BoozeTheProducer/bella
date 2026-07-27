import { TALE_OF_THE_TAPE } from "@/lib/constants";
import { BellaVideoContainer } from "./BellaVideoContainer";

interface BellaVideoProps {
  videoSrc?: string;
}

export function BellaVideo({ videoSrc }: BellaVideoProps) {
  return (
    <BellaVideoContainer
      videoSrc={videoSrc}
      posterSrc={TALE_OF_THE_TAPE.bellaVideo}
    />
  );
}
