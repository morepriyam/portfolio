import { Segmented } from "@/components/controls/segmented";
import { PhotoPair } from "@/components/media/photo-pair";
import { bioLong, bioShort } from "@/lib/home";

const lengths = [
  { value: "short", label: "Short" },
  { value: "long", label: "Long" },
] as const;

export function About() {
  return (
    <section className="section about" aria-labelledby="about-h">
      <h2 id="about-h">About me</h2>
      <PhotoPair />
      <div className="about-text">
        <Segmented name="bio" legend="About me length" options={lengths} defaultValue="short" />
        <div className="bio bio-short">{bioShort}</div>
        <div className="bio bio-long">{bioLong}</div>
      </div>
    </section>
  );
}
