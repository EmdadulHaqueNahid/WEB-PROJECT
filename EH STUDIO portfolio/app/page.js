import Link from "next/link";
import { Smartphone, Youtube, Film, Megaphone, Palette, Sparkles, Heart, AudioLines, Check, Crown, Gem, Rocket } from "lucide-react";
import Scene from "../components/Scene";
import { site } from "../site";

const services = [
  [Smartphone, "Reels and Shorts", "Hooks, captions and pacing for vertical video."],
  [Youtube, "YouTube editing", "Long-form cuts that keep viewers watching."],
  [Megaphone, "Commercial ads", "Product and brand spots made to sell."],
  [Film, "Short films and documentary", "Story structure from raw footage to final cut."],
  [Heart, "Wedding and events", "Cinematic highlights and full films."],
  [Palette, "Color grading", "Consistent, film-style color."],
  [Sparkles, "Motion graphics and VFX", "Titles, tracking and compositing."],
  [AudioLines, "Sound design", "Clean dialogue, music and effects."],
];
// Sample prices: change to your own
const plans = [
  [Rocket, "Starter", "৳3,000", "per short video", ["Up to 60 seconds", "Captions and music", "2 revisions", "3-day delivery"]],
  [Gem, "Professional", "৳12,000", "per video", ["Up to 10 minutes", "Color grade and sound mix", "Motion titles", "3 revisions"]],
  [Crown, "Cinematic", "৳35,000", "per project", ["Commercial or short film", "Advanced VFX", "Priority delivery", "5 revisions"]],
  [Sparkles, "Monthly retainer", "৳50,000", "per month", ["Up to 20 reels", "4 long videos", "Thumbnails", "Priority support"]],
];

export default function Home() {
  return (
    <main>
      <header className="hero">
        <div className="intro">
          <h1>Every frame, cut to be felt</h1>
          <p>{site.name} edits films, ads and social videos that hold attention from the first second.</p>
          <Link href="#pricing" className="btn">See pricing</Link>
          <Link href="/work" className="btn ghost">View work</Link>
        </div>
        <Scene />
        <div className="timeline" aria-hidden="true"><i /></div>
      </header>

      <section id="services">
        <h2>Services</h2>
        <div className="services">
          {services.map(([Icon, title, text]) => (
            <article key={title}>
              <Icon size={30} strokeWidth={1.4} />
              <div><h3>{title}</h3><p>{text}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section id="pricing">
        <h2>Pricing</h2>
        <div className="plans">
          {plans.map(([Icon, name, price, unit, items]) => (
            <article key={name} className={name === "Professional" ? "best" : ""}>
              <Icon size={36} strokeWidth={1.3} />
              <h3>{name}</h3>
              <strong>{price}</strong>
              <small>{unit}</small>
              <ul>{items.map((x) => <li key={x}><Check size={16} />{x}</li>)}</ul>
              <a className="btn" href={`mailto:${site.email}?subject=${name} plan`}>Book {name}</a>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
