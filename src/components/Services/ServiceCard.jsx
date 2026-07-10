import { FaCheckCircle, FaArrowRight } from "react-icons/fa";


function ServiceCard({
  title,
  description,
  items,
  Icon,
  comingSoon
}) {
  return (
    <div
      className="
        group
        relative
        overflow-hidden
        rounded-3xl
        border
        border-gray-200
        bg-white
        p-8
        shadow-lg
        transition-all
        duration-700
        hover:-translate-y-3
        hover:border-secondary/50
        hover:shadow-2xl
      "
    >

      {/* Luxury Top Line */}

      <div
        className="
          absolute
          top-0
          left-0
          h-1.5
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
          -right-24
          -top-24
          h-72
          w-72
          rounded-full
          bg-secondary/20
          blur-3xl
          opacity-0
          transition-all
          duration-700
          group-hover:opacity-100
        "
      />



      {/* Shine Animation */}

      <div
        className="
          absolute
          inset-0
          -translate-x-[120%]
          bg-gradient-to-r
          from-transparent
          via-white/50
          to-transparent
          skew-x-12
          transition-transform
          duration-1000
          group-hover:translate-x-[120%]
        "
      />



      {/* Coming Soon Badge */}

      {comingSoon && (
        <div
          className="
            absolute
            top-6
            right-6
            rounded-full
            bg-secondary
            px-4
            py-1.5
            text-xs
            font-bold
            uppercase
            tracking-wider
            text-white
            shadow-lg
          "
        >
          Coming Soon
        </div>
      )}



      <div
        className="
          relative
          z-10
        "
      >


        {/* Icon */}

        <div
          className="
            mb-7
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
            group-hover:rotate-6
            group-hover:scale-110
          "
        >
          <Icon />
        </div>




        {/* Title */}

        <h3
          className="
            text-2xl
            font-heading
            font-bold
            text-primary
            transition-colors
            duration-300
            group-hover:text-secondary
          "
        >
          {title}
        </h3>



        {/* Description */}

        <p
          className="
            mt-4
            text-gray-600
            leading-7
          "
        >
          {description}
        </p>



        {/* Divider */}

        <div
          className="
            my-7
            h-px
            bg-gray-200
          "
        />




        {/* List */}

        <ul
          className="
            space-y-4
          "
        >

          {items.map((item) => (

            <li
              key={item}
              className="
                flex
                items-start
                gap-3
                text-gray-700
                text-sm
              "
            >

              <FaCheckCircle
                className="
                  mt-1
                  flex-shrink-0
                  text-secondary
                  transition-transform
                  duration-300
                  group-hover:scale-125
                "
              />

              <span>
                {item}
              </span>

            </li>

          ))}

        </ul>




        {/* Bottom Action */}

        <div
          className="
            mt-8
            flex
            items-center
            gap-2
            text-sm
            font-semibold
            text-primary
            transition-all
            duration-300
            group-hover:text-secondary
          "
        >

          Explore Service

          <FaArrowRight
            className="
              transition-transform
              duration-300
              group-hover:translate-x-2
            "
          />

        </div>



      </div>


    </div>
  );
}


export default ServiceCard;