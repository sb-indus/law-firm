function PrimaryButton({ children }) {
  return (
    <button
      className="
      inline-flex
      items-center
      justify-center
      gap-2
      rounded-md
      bg-primary
      px-5
      py-3
      text-[14px]
      font-medium
      text-white
      transition-all
      duration-300
      hover:-translate-y-0.5
      hover:bg-primary/90
      hover:shadow-lg
      "
    >
      {children}
    </button>
  );
}

export default PrimaryButton;