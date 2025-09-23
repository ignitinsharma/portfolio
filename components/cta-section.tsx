"use client";

import { Button } from "@/components/ui/button";

export function CTASection() {
  return (
    <div className="bg-card border border-border rounded-xl p-6 md:p-8 text-center relative overflow-hidden">
      <div className="relative z-10">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-6 leading-tight">
          READY TO TAKE YOUR <br className="hidden md:block" />
          IDEA TO <br className="hidden md:block" />
          THE NEXT LEVEL?
        </h2>

        <Button
          size="lg"
          className="text-black font-semibold px-8 py-3 rounded-full text-lg transition-all hover:scale-105 cursor-pointer cursor-green-dot"
          style={{
            backgroundColor: "#4ade80",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = "#22c55e";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = "#4ade80";
          }}
          asChild
        >
          <a href="mailto:ignitinsharma@outlook.com">Start Project</a>
        </Button>
      </div>

      <div
        className="absolute top-4 right-4 w-3 h-3 rounded-full"
        style={{ backgroundColor: "#4ade80" }}
      ></div>
    </div>
  );
}
