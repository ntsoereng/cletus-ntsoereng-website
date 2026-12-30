import Image from "next/image";
import { FiMapPin } from "react-icons/fi";
import portrait from "../../../public/img/cletus-1-cutout.webp";

export default function Portrait({ location }: { location?: string }) {
  return (
    <div className="portrait">
      <div className="portrait-disc">
        <div className="portrait-cutout">
          <Image
            src={portrait}
            alt="Cletus Ntsoereng"
            preload
            sizes="(max-width: 720px) 88vw, (max-width: 1300px) 42vw, 530px"
          />
        </div>
      </div>
      <svg className="sketch sketch-arrow" viewBox="0 0 134 86" aria-hidden="true">
        <path
          pathLength="1"
          d="M4 33C20 7 58 3 70 19S62 54 46 45 59 5 92 25Q112 37 119 72"
        />
        <path pathLength="1" d="M98 59Q109 65 119 76L130 50" />
      </svg>
      <svg className="sketch sketch-rays" viewBox="0 0 79 80" aria-hidden="true">
        <path pathLength="1" d="M6 42Q11 20 19 5M23 54Q44 34 60 22M34 73Q55 67 74 63" />
      </svg>
      {location && (
        <div className="location-sticker">
          <FiMapPin aria-hidden />
          {location}
        </div>
      )}
    </div>
  );
}
