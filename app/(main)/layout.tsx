// app/(main)/layout.tsx
import type { Metadata } from "next";
import "./globals.css";
import Header from "../../components/Header";
import PixelTrail from "../../components/PixelTrail";
import MainFooter from "../../components/MainFooter";
import ClientOnly from "../../components/ClientOnly";

export const metadata: Metadata = {
  title: "IRCO | IAS",
  description: "International Affairs Society by IRCO",
};

export default function MainLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      {/* Fixed PixelTrail Background - wrapped in ClientOnly */}
      <ClientOnly>
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            pointerEvents: "none",
            zIndex: 0,
          }}
        >
          <PixelTrail
            gridSize={50}
            trailSize={0.1}
            maxAge={250}
            interpolate={5}
            color="#ffffff"
            gooeyFilter={{ id: "custom-goo-filter", strength: 2 }}
          />
        </div>
      </ClientOnly>

      {/* Fixed header */}
      <div className="fixed top-0 left-0 w-full z-[9999] pointer-events-auto">
        <Header />
      </div>

      {/* Main content container */}
      <div className="pt-16 relative min-h-screen" data-scroll-container>
        {children}
        
        {/* Footer added to layout */}
        <MainFooter />
      </div>
    </>
  );
}
