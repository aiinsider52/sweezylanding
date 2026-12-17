import { ImageResponse } from "next/og";
import { getSocialFonts } from "../social-fonts";

export const OG_SIZE = { width: 1200, height: 630 };

/** Light social card: kicker, heavy title with the lime marker on the last line, brand footer. */
export async function renderOg({ kicker, title, marker }: { kicker: string; title: string; marker?: string }) {
  const fonts = await getSocialFonts();
  const long = title.length + (marker?.length ?? 0) > 60;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "56px 64px", background: "#f7f7f5", color: "#0a0a0a", fontFamily: "Noto Sans" }}>
        <div style={{ display: "flex", alignItems: "center", fontSize: 40, fontWeight: 700, letterSpacing: -1.5 }}>
          Sweezy
          <div style={{ display: "flex", marginLeft: 4, padding: "0 6px 4px", borderRadius: 8, background: "#c7ff05" }}>.</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", marginBottom: 22, fontSize: 22, fontWeight: 700, letterSpacing: 3, textTransform: "uppercase", color: "#303030" }}>{kicker}</div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: long ? 58 : 76, fontWeight: 700, lineHeight: 1.02, letterSpacing: -2, textTransform: "uppercase", maxWidth: 1060 }}>
            <div style={{ display: "flex" }}>{title}</div>
            {marker ? (
              <div style={{ display: "flex", marginTop: 6 }}>
                <div style={{ display: "flex", background: "#c7ff05", padding: "0 10px" }}>{marker}</div>
              </div>
            ) : null}
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", paddingTop: 18, borderTop: "2px solid #0a0a0a", fontSize: 22, color: "#303030" }}>
          <span>sweezy.world</span>
          <span>Швейцарія · Німеччина · Австрія</span>
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts },
  );
}
