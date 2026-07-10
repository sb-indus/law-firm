function IconCircle({ Icon, className = "" }) {
  return (
    <div
      className={`
        flex h-16 w-16 items-center justify-center
        rounded-full
        bg-primary/10
        text-primary
        text-3xl
        transition-all
        duration-300
        ${className}
      `}
    >
      <Icon />
    </div>
  );
}

export default IconCircle;