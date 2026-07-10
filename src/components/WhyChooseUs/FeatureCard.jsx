function FeatureCard({ Icon, title }) {
  return (
    <div
      className="
        group
        relative
        overflow-hidden
        rounded-3xl
        bg-white/95
        p-7
        text-center
        border
        border-gray-200
        shadow-xl
        transition-all
        duration-500
        hover:-translate-y-3
        hover:border-secondary/50
        hover:shadow-2xl
      "
    >

      {/* Gold Top Accent */}

      <div
        className="
          absolute
          top-0
          left-0
          h-1
          w-full
          bg-gradient-to-r
          from-secondary
          via-yellow-400
          to-secondary
        "
      />


      {/* Hover Glow */}

      <div
        className="
          absolute
          -top-16
          -right-16
          h-40
          w-40
          rounded-full
          bg-secondary/20
          blur-3xl
          opacity-0
          transition-all
          duration-500
          group-hover:opacity-100
        "
      />



      <div
        className="
          relative
          z-10
        "
      >

        {/* Icon */}

        <div
          className="
            mx-auto
            flex
            h-20
            w-20
            items-center
            justify-center
            rounded-2xl
            bg-primary/10
            text-primary
            text-3xl
            transition-all
            duration-500
            group-hover:bg-primary
            group-hover:text-secondary
            group-hover:scale-110
            group-hover:rotate-6
          "
        >
          <Icon />
        </div>




        {/* Title */}

        <h3
          className="
            mt-6
            text-lg
            font-heading
            font-bold
            leading-7
            text-primary
            transition-colors
            duration-300
            group-hover:text-secondary
          "
        >
          {title}
        </h3>



        {/* Bottom Line */}

        <div
          className="
            mx-auto
            mt-5
            h-1
            w-0
            rounded-full
            bg-secondary
            transition-all
            duration-500
            group-hover:w-12
          "
        />

      </div>


    </div>
  );
}

export default FeatureCard;