import { ImageResponse } from "next/og";

export const alt = "Sachin Dada, independent developer and product builder from Odisha, India";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    padding: 72,
                    background: "#F4F3EE",
                    color: "#111111",
                }}
            >
                <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 24, color: "#5A5A55" }}>
                    <div style={{ width: 14, height: 14, background: "#FF5B1F" }} />
                    AVAILABLE FOR PROJECTS
                </div>
                <div style={{ display: "flex", flexDirection: "column", fontSize: 88, lineHeight: 0.96, fontWeight: 800 }}>
                    <span>I build fast websites,</span>
                    <span>online stores and web apps.</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, color: "#5A5A55" }}>
                    <span style={{ color: "#111111", fontWeight: 700 }}>Sachin Dada</span>
                    <span>Independent developer and product builder / Odisha, India</span>
                </div>
            </div>
        ),
        size
    );
}
