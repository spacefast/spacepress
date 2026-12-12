import stars from "../art/night-stars.png";
import mountains from "../art/night-range.png";
import trees from "../art/night-pines.png";
import camp from "../art/night-camp.png";
import dome from "../art/night-dome.png";
import shop from "../art/night-store.png";
import pad from "../art/night-pad.png";
import rocket from "../art/night-rocket.png";
import satellite from "../art/night-orbiter.png";
import earth from "../art/night-earth.png";
import moon from "../art/moon.png";
import wapuu from "../art/spacepress-wapuu.webp";

const chapters = [
  {
    id: "blogging", label: "Blog", time: "2003", art: camp,
    title: "It started with a blog.",
    copy: "WordPress began as an open-source blogging tool. Imagine posting about a meteor shower from your campsite. A reader asks, “Can I come next time?”",
  },
  {
    id: "publishing", label: "CMS", time: "2005", art: dome,
    title: "A club needs a home.",
    copy: "WordPress added Pages. Your new astronomy club could keep directions and telescope guides alongside the blog. WordPress was becoming a content management system, or CMS.",
  },
  {
    id: "commerce", label: "Store", time: "2011", art: shop,
    title: "Prints fund a telescope.",
    copy: "With WooCommerce, the club could open a store on WordPress. Members sold prints of the night sky and tracked orders in the same dashboard.",
  },
  {
    id: "apps", label: "App", time: "Today", art: pad,
    title: "“Is there still room tonight?”",
    copy: "The club has outgrown signups in the comments. SpacePress turns WordPress into an app platform, so you can build a booking system with the accounts you already have.",
  },
  {
    id: "agent", label: "Agent", time: "One prompt", art: satellite,
    title: "Give your agent the job.",
    copy: "“Let members book a spot and remind them before sunset.” Your agent writes the React form, booking logic and reminder job. The SpacePress checker flags errors as it works.",
  },
  {
    id: "wapuu", label: "Studio", time: "WordPress Studio", art: wapuu,
    title: "Try the first RSVP.",
    copy: "SpacePress builds WordPress plugins and SQL migrations. Your agent starts a local site in Studio. Sign in as a member and book the last spot for tonight’s meteor shower.",
  },
];

export function Journey() {
  return (
    <sp-journey id="story" role="region" aria-labelledby="journey-title">
      <div className="journey-stage">
        <div className="journey-sky" aria-hidden="true">
          <img className="journey-stars" src={stars} alt="" />
          <img className="journey-moon" src={moon} alt="" />
          <img className="journey-earth" src={earth} alt="" />
          <img className="journey-range" src={mountains} alt="" />
          <img className="journey-trees" src={trees} alt="" />
        </div>
        <div className="journey-top">
          <h2 id="journey-title">From blogs to apps</h2>
          <a href="#cli">Skip to code ↓</a>
        </div>
        {chapters.map((chapter) => (
          <article className="journey-chapter" id={chapter.id} key={chapter.id}>
            <div className="journey-copy">
              <span>{chapter.time}</span>
              <h3>{chapter.title}</h3>
              <p>{chapter.copy}</p>
            </div>
            <div className="journey-art">
              <div className="journey-scene">
                <img src={chapter.art} alt={chapter.id === "wapuu" ? "Wapuu in a SpacePress astronaut suit hugging the WordPress globe" : ""} />
                {chapter.id === "apps" ? <img className="journey-rocket" src={rocket} alt="" /> : null}
              </div>
            </div>
          </article>
        ))}
        <nav className="journey-route" aria-label="Story chapters">
          {chapters.map((chapter) => (
            <a key={chapter.id} href={"#" + chapter.id}>{chapter.label}</a>
          ))}
        </nav>
      </div>
    </sp-journey>
  );
}
