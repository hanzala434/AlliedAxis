"use client";

/**
 * OpenStreetMap embed (no API key). The previous static PNG service often failed to load,
 * which left only the “Open location in Google Maps” fallback.
 */
const OSM_EMBED =
  "https://www.openstreetmap.org/export/embed.html?bbox=-122.432%2C37.772%2C-122.406%2C37.780&layer=mapnik&marker=37.7749%2C-122.4194";

type Props = {
  title: string;
  height?: number;
};

export default function ContactMapEmbed({ title, height = 400 }: Props) {
  return (
    <div
      style={{
        borderRadius: "var(--_base---bordar-radius--bordar-radius-6x, 16px)",
        overflow: "hidden",
        border: "1px solid rgba(255,255,255,0.12)",
        maxWidth: "100%",
        background: "var(--_color---accent-color--accent-2, #13161f)",
      }}
    >
      <iframe
        title={title}
        src={OSM_EMBED}
        width="100%"
        height={height}
        style={{ border: 0, display: "block" }}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}
