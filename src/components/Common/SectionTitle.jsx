function SectionTitle({
  subtitle,
  title,
  description,
  light = false
}) {
  return (
    <div
      className="
        max-w-3xl
        mb-12
      "
    >

      <span
        className={`
          uppercase
          tracking-[4px]
          text-sm
          font-semibold
          ${light ? "text-secondary" : "text-secondary"}
        `}
      >
        {subtitle}
      </span>



      <h2
        className={`
          mt-4
          text-4xl
          lg:text-5xl
          font-heading
          font-bold
          ${
            light
              ? "text-white"
              : "text-primary"
          }
        `}
      >
        {title}
      </h2>



      <p
        className={`
          mt-5
          leading-8
          ${
            light
              ? "text-gray-300"
              : "text-gray-600"
          }
        `}
      >
        {description}
      </p>


    </div>
  );
}

export default SectionTitle;