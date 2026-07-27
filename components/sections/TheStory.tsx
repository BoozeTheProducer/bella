import { AnimateIn } from "@/components/ui/AnimateIn";
import { STORY_MILESTONES } from "@/lib/constants";
import { bebasNeue } from "@/lib/fonts";

export function TheStory() {
  return (
    <section id="story" className="story-section">
      <div className="story-section__inner">
        <AnimateIn className="story-section__header">
          <h2 className={`story-section__title ${bebasNeue.className}`}>
            Three beats.
          </h2>
          <p className="story-section__lede">
            You already saw the standoff. Here&apos;s what the world watched next.
          </p>
        </AnimateIn>

        <div className="story-milestones">
          {STORY_MILESTONES.map((item, index) => (
            <AnimateIn key={item.title} delay={index * 0.05}>
              <article className="story-milestone">
                <p
                  className={`story-milestone__index ${bebasNeue.className}`}
                  aria-hidden="true"
                >
                  {String(index + 1).padStart(2, "0")}
                </p>
                <div className="story-milestone__body">
                  <h3 className="story-milestone__title">{item.title}</h3>
                  <p className="story-milestone__copy">{item.description}</p>
                </div>
              </article>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}
