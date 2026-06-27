export default function PackagesIntro() {
  return (
    <section className="relative min-h-[100vh] flex items-center justify-center py-20 text-center overflow-hidden">
      {/* Background gradient glow effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-purple-900/20 via-transparent to-transparent pointer-events-none" />
      
      <div className="relative z-10 max-w-6xl mx-auto px-4">
        {/* Small tag with decorative line */}
        <div className="flex items-center justify-center gap-6 mb-6">
          <span className="w-12 h-[1px] bg-white/20" />
          <h4 className="text-white/40 uppercase tracking-[0.3em] text-xs font-light">
            Get Started With Us
          </h4>
          <span className="w-12 h-[1px] bg-white/20" />
        </div>

        {/* Main heading with subtle underline accent */}
        <div className="relative inline-block">
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-light text-white leading-[1.1] tracking-tight">
            Packages
          </h1>
          {/* Decorative underline accent */}
          <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-20 h-0.5 bg-gradient-to-r from-transparent via-purple-100/60 to-transparent" />
        </div>

        {/* Optional subtitle - add if you want */}
        <p className="mt-8 text-white/30 text-sm tracking-[0.15em] font-light max-w-md mx-auto">
          Choose the perfect plan for your journey
        </p>
      </div>
    </section>
  );
}