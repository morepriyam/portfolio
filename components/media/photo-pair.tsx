import portrait from "@/media/priyam-portrait.jpg";
import graduation from "@/media/priyam-graduation.jpg";
import { imageAttrs } from "@/lib/media";

export function PhotoPair() {
  const left = imageAttrs(portrait, "Priyam More in a suit, smiling", "(min-width: 1024px) 260px, 45vw");
  const right = imageAttrs(
    graduation,
    "Priyam More at his M.S. graduation, holding up his cap",
    "(min-width: 1024px) 180px, 45vw",
  );
  return (
    <figure className="photos">
      <img {...left} alt={left.alt} className="photo photo-portrait" />
      <img {...right} alt={right.alt} className="photo photo-grad" />
      <figcaption>
        Both photos are from May 12, 2026, my M.S. graduation day at Purdue Fort Wayne. The stole is
        the Indian flag. I came to Fort Wayne from Mumbai.
      </figcaption>
    </figure>
  );
}
