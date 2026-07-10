function ContactCard({
  Icon,
  title,
  value,
  link,
  whatsapp = false,
}) {
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="
        group
        relative
        block
        overflow-hidden
        rounded-3xl
        border
        border-white/10
        bg-white/5
        p-8
        backdrop-blur-md
        transition-all
        duration-500
        hover:-translate-y-3
        hover:border-secondary/40
        hover:bg-white/10
        hover:shadow-2xl
      "
    >


      {/* Animated Top Border */}

      <div
        className={`
          absolute
          top-0
          left-0
          h-1
          w-full
          scale-x-0
          origin-left
          transition-transform
          duration-500
          group-hover:scale-x-100
          ${
            whatsapp
              ? "bg-green-500"
              : "bg-secondary"
          }
        `}
      />




      {/* Glow */}

      <div
        className={`
          absolute
          -right-20
          -top-20
          h-48
          w-48
          rounded-full
          blur-3xl
          opacity-0
          transition-all
          duration-700
          group-hover:opacity-100
          ${
            whatsapp
              ? "bg-green-400/20"
              : "bg-secondary/20"
          }
        `}
      />




      {/* Icon */}

      <div
        className={`
          relative
          z-10
          flex
          h-20
          w-20
          items-center
          justify-center
          rounded-2xl
          text-3xl
          shadow-xl
          transition-all
          duration-500
          group-hover:scale-110
          group-hover:rotate-6
          ${
            whatsapp
              ? "bg-green-500 text-white"
              : "bg-secondary text-primary"
          }
        `}
      >

        <Icon />

      </div>





      {/* Content */}

      <div
        className="
          relative
          z-10
          mt-8
        "
      >

        <h3
          className="
            text-2xl
            font-heading
            font-bold
            text-white
          "
        >
          {title}
        </h3>



        <p
          className="
            mt-3
            leading-7
            text-gray-300
          "
        >
          {value}
        </p>


      </div>





      {/* CTA */}

      <div
        className="
          relative
          z-10
          mt-8
          flex
          items-center
          gap-2
          font-semibold
          text-secondary
          transition-all
          duration-300
          group-hover:gap-4
        "
      >

        Contact Now

        <span>
          →
        </span>

      </div>



    </a>
  );
}

export default ContactCard;