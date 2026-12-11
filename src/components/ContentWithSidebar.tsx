import type { ReactNode } from "react";
import PageSidebar from "@/components/PageSidebar";

/**
 * Two-thirds content column with the standard sidebar on the right, the
 * same grid insight articles use. Agreed with Tejas 11 December 2026.
 *
 * Templates and pages built from full-width bands (a section with a
 * background and a centred max-w container inside) can be wrapped as they
 * are: the .with-sidebar-main rules in globals.css drop the band
 * background and the inner container's width and side padding, so every
 * section starts on the same left edge.
 *
 * Keep dark bands (bg-slate-900, white text) OUTSIDE this wrapper: they
 * rely on their own background.
 */
export default function ContentWithSidebar({ route, children }: { route: string; children: ReactNode }) {
  return (
    <div className="bg-white">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 min-w-0 with-sidebar-main">{children}</div>
          <PageSidebar route={route} />
        </div>
      </div>
    </div>
  );
}
