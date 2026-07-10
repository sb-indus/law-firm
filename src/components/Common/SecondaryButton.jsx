function SecondaryButton({ children }) {
  return (
    <button
      className="
      inline-flex
      items-center
      justify-center
      gap-2
      rounded-md
      bg-secondary
      px-5
      py-3
      text-[14px]
      font-medium
      text-white
      transition-all
      duration-300
      hover:-translate-y-0.5
      hover:bg-secondary/90
      hover:shadow-lg
      "
    >
      {children}
    </button>
  );
}

export default SecondaryButton;