import { ViewTransition } from "react";

/**
 * Gives a post's cover image the same view-transition name on the blog list
 * and on the article page, so the browser morphs one into the other during
 * navigation. Browsers without View Transitions simply skip the animation.
 *
 * Each slug's cover must appear at most once per page.
 */
export function CoverTransition({
  slug,
  children,
}: {
  slug: string;
  children: React.ReactNode;
}) {
  return (
    <ViewTransition name={`cover-${slug}`} share="cover-morph">
      {children}
    </ViewTransition>
  );
}
