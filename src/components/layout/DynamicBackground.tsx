const DynamicBackground = () => {
  return (
    <div className="fixed inset-0 -z-20 overflow-hidden bg-gradient-to-b from-[hsl(220,50%,8%)] to-background">
      {/* Animated gradient orbs */}
      <span className="absolute -top-[20%] -left-[10%] w-[60vmax] h-[60vmax] rounded-full bg-[radial-gradient(circle,hsl(var(--glow-primary)/0.35),transparent_60%)] blur-[120px] animate-float" />
      <span className="absolute -bottom-[20%] -right-[10%] w-[60vmax] h-[60vmax] rounded-full bg-[radial-gradient(circle,hsl(var(--glow-primary)/0.25),transparent_60%)] blur-[120px] animate-float-reverse" />
      <span className="absolute top-[30%] right-[30%] w-[50vmax] h-[50vmax] rounded-full bg-[radial-gradient(circle,hsl(var(--glow-secondary)/0.2),transparent_60%)] blur-[100px] animate-float-slow" />
    </div>
  );
};

export default DynamicBackground;
