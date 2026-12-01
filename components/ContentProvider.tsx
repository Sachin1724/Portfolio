"use client";

import { createContext, useContext } from "react";
import { DEFAULTS, type Content } from "@/lib/content-defaults";

const ContentContext = createContext<Content>(DEFAULTS);

/** Edited site content from the admin board (server-read in app/page.tsx), defaulting to lib/constants. */
export function ContentProvider({ value, children }: { value: Content; children: React.ReactNode }) {
    return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
}

export const useContent = () => useContext(ContentContext);
