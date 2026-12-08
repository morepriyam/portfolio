import appStore from "@/media/badge-app-store.svg";
import googlePlay from "@/media/badge-google-play.png";
import { imageAttrs } from "@/lib/media";
import { site } from "@/lib/site";

export function StoreBadges() {
  const play = imageAttrs(googlePlay, "Get Pulse on Google Play (opens in a new tab)", "134px");
  return (
    <p className="stores">
      <a href={site.appStore} target="_blank" rel="noopener noreferrer">
        <img
          src={appStore.src}
          alt="Download Pulse on the App Store (opens in a new tab)"
          width={120}
          height={40}
          loading="lazy"
          decoding="async"
        />
      </a>
      <a href={site.googlePlay} target="_blank" rel="noopener noreferrer">
        <img {...play} alt={play.alt} width={134} height={40} />
      </a>
    </p>
  );
}
