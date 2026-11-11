import { ViewTransition } from "react";

/**
 * Re-mounts on every navigation. The <ViewTransition> gives each page a soft
 * crossfade, and lets named elements inside (blog covers) morph between pages.
 * Animation styles live in globals.css under "View transitions".
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return <ViewTransition enter="page-in" exit="page-out" default="none">{children}</ViewTransition>;
}
