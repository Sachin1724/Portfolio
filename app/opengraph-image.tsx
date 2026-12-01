import { ImageResponse } from "next/og";

export const alt = "Sachin Dada: video editor and web developer from Odisha";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
    return new ImageResponse(
        (
            <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#111111", color: "#F1EFEA" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 28, color: "#CCFF33" }}>
                    <div style={{ width: 16, height: 16, borderRadius: 16, background: "#FF3B2F" }} />
                    OPEN FOR FREELANCE WORK
                </div>
                <div style={{ display: "flex", flexDirection: "column", fontSize: 112, lineHeight: 1, fontWeight: 700 }}>
                    <span>I cut films and</span>
                    <span style={{ color: "#CCFF33" }}>build the web.</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 30, color: "#8A8780" }}>
                    <span>Sachin Dada</span>
                    <span>Video editor / Web developer / Odisha</span>
                </div>
            </div>
        ),
        size
    );
}
