import Image from "next/image";
import { ViewTransition } from "react";

/** The same photo on every page, so it glides into place when you change sides. */
export function HarshPhoto({ sticker = false, className }: { sticker?: boolean; className: string }) {
  return (
    <ViewTransition name="harsh" share="glide" default="none">
      <Image
        src={sticker ? "/art/harsh-color-sticker.webp" : "/art/harsh-color.webp"}
        alt="Harsh Sharma, smiling, with a backpack over one shoulder"
        width={786}
        height={1484}
        sizes="(max-width: 760px) 60vw, 420px"
        preload={!sticker}
        className={className}
      />
    </ViewTransition>
  );
}
