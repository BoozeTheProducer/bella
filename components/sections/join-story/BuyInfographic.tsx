import { JOIN_STORY_STEPS } from "@/lib/constants";
import { bebasNeue } from "@/lib/fonts";

export function BuyInfographic() {
  return (
    <div className="buy-infographic">
      <div className="buy-infographic__media">
        <video
          className="buy-infographic__video"
          src="/how-to-buy.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-label="How to buy BELLA in four steps"
        />
        <div className="buy-infographic__grain" aria-hidden="true" />
      </div>

      <ol className="buy-infographic__steps">
        {JOIN_STORY_STEPS.map((step, index) => (
          <li key={step.id} className="buy-infographic__step">
            <h3 className={`buy-infographic__title ${bebasNeue.className}`}>
              <span className="buy-infographic__number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="buy-infographic__divider" aria-hidden="true">
                —
              </span>
              {step.headline}
            </h3>
            <p className="buy-infographic__subtitle">{step.subtitle}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
