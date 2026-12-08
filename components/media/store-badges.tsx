import appStore from "@/media/badge-app-store.svg";
import googlePlay from "@/media/badge-google-play.png";
import { ExtLink } from "@/components/chrome/ext-link";
import { imageAttrs } from "@/lib/media";
import { site } from "@/lib/site";

export function StoreBadges() {
  const play = imageAttrs(googlePlay, "Get Pulse on Google Play", "134px");
  return (
    <p className="stores">
      <ExtLink href={site.appStore}>
        <img
          src={appStore.src}
          alt="Download Pulse on the App Store"
          width={120}
          height={40}
          loading="lazy"
          decoding="async"
        />
      </ExtLink>
      <ExtLink href={site.googlePlay}>
        <img {...play} alt={play.alt} width={134} height={40} />
      </ExtLink>
    </p>
  );
}
