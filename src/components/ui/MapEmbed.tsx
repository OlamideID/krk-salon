import { salon, fullAddress } from "@/lib/content";
import s from "./MapEmbed.module.css";

/** The salon's live Google Map (interactive: pan, zoom, directions). Loads lazily. */
export default function MapEmbed({ className }: { className?: string }) {
  return (
    <div className={className ? `${s.map} ${className}` : s.map}>
      <iframe
        src={salon.mapEmbed}
        title={`Map: Krk Threading Salon and Spa, ${fullAddress}`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </div>
  );
}
