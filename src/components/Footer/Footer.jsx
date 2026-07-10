import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaFacebookF,
  FaLinkedinIn,
  FaWhatsapp,
} from "react-icons/fa";

import logo from "../../assets/images/logo.png";
import pattern from "../../assets/images/law-pattern.png";

import Container from "../Common/Container";


function Footer() {

  const quickLinks = [
    "Home",
    "About Us",
    "Services",
    "Why Choose Us",
    "Contact",
  ];


  const services = [
    "Family Law",
    "Khula & Divorce",
    "Child Custody",
    "Property Law",
    "Legal Consultation",
  ];


  return (

    <footer
      className="
        relative
        overflow-hidden
        bg-[#080F1C]
        text-white
      "
    >


      {/* Gold Line */}

      <div
        className="
          h-1
          w-full
          bg-gradient-to-r
          from-secondary
          via-yellow-400
          to-secondary
        "
      />



      {/* Pattern */}

      <img
        src={pattern}
        alt=""
        aria-hidden="true"
        className="
          absolute
          right-0
          bottom-0
          h-[600px]
          opacity-[0.05]
          pointer-events-none
          select-none
        "
      />



      {/* Glow */}

      <div
        className="
          absolute
          -top-32
          -left-32
          h-96
          w-96
          rounded-full
          bg-secondary/10
          blur-3xl
        "
      />



      <Container>


        <div
          className="
            relative
            z-10
            grid
            gap-12
            py-20
            md:grid-cols-2
            lg:grid-cols-4
          "
        >



          {/* Company */}


          <div>

            <img
              src={logo}
              alt="Pak Law Group"
              className="
                h-24
                object-contain
              "
            />


            <p
              className="
                mt-7
                leading-8
                text-gray-400
              "
            >
              Pak Law Group provides trusted legal representation
              with professionalism, confidentiality, and strategic
              solutions for individuals, families, and businesses.
            </p>


            <div
              className="
                mt-7
                h-1
                w-16
                bg-secondary
                rounded-full
              "
            />

          </div>





          {/* Quick Links */}


          <div>

            <h3
              className="
                mb-7
                text-xl
                font-heading
                font-bold
              "
            >
              Quick Links
            </h3>


            <ul className="space-y-4">

              {quickLinks.map((link)=>(
                <li key={link}>

                  <a
                    href="#"
                    className="
                      inline-block
                      text-gray-400
                      transition-all
                      duration-300
                      hover:text-secondary
                      hover:translate-x-2
                    "
                  >
                    {link}
                  </a>

                </li>
              ))}


            </ul>

          </div>





          {/* Practice Areas */}


          <div>


            <h3
              className="
                mb-7
                text-xl
                font-heading
                font-bold
              "
            >
              Practice Areas
            </h3>


            <ul className="space-y-4">

              {services.map((service)=>(
                <li
                  key={service}
                  className="
                    text-gray-400
                    transition-all
                    duration-300
                    hover:text-secondary
                    hover:translate-x-2
                    cursor-pointer
                  "
                >
                  {service}
                </li>
              ))}

            </ul>


          </div>





          {/* Contact */}


          <div>


            <h3
              className="
                mb-7
                text-xl
                font-heading
                font-bold
              "
            >
              Contact Us
            </h3>



            <div className="space-y-5">


              {[
                {
                  icon: FaPhoneAlt,
                  label:"Phone",
                  value:"+92 300 1234567"
                },
                {
                  icon: FaEnvelope,
                  label:"Email",
                  value:"info@paklawgroup.com"
                },
                {
                  icon: FaMapMarkerAlt,
                  label:"Offices",
                  value:"Lahore & Karachi"
                }
              ].map((item)=>{


                const Icon=item.icon;


                return (

                  <div
                    key={item.label}
                    className="
                      flex
                      gap-4
                      items-center
                    "
                  >

                    <div
                      className="
                        h-12
                        w-12
                        rounded-xl
                        bg-secondary/10
                        flex
                        items-center
                        justify-center
                        text-secondary
                      "
                    >
                      <Icon />
                    </div>


                    <div>

                      <p
                        className="
                          text-sm
                          text-gray-500
                        "
                      >
                        {item.label}
                      </p>

                      <p>
                        {item.value}
                      </p>

                    </div>


                  </div>

                )

              })}


            </div>




            {/* Social */}


            <div
              className="
                mt-8
                flex
                gap-4
              "
            >

              {[
                FaFacebookF,
                FaLinkedinIn,
                FaWhatsapp
              ].map((Icon,index)=>(

                <a
                  key={index}
                  href="#"
                  className="
                    flex
                    h-11
                    w-11
                    items-center
                    justify-center
                    rounded-xl
                    border
                    border-white/20
                    text-white
                    transition-all
                    duration-300
                    hover:bg-secondary
                    hover:text-primary
                    hover:border-secondary
                    hover:-translate-y-1
                  "
                >

                  <Icon />

                </a>

              ))}


            </div>


          </div>


        </div>


      </Container>





      {/* Bottom Bar */}


      <div
        className="
          border-t
          border-white/10
        "
      >

        <Container>

          <div
            className="
              flex
              flex-col
              gap-4
              py-6
              text-center
              text-sm
              text-gray-500
              md:flex-row
              md:justify-between
              md:text-left
            "
          >

            <p>
              © {new Date().getFullYear()} Pak Law Group.
              All Rights Reserved.
            </p>


            <p>
              Designed & Developed with Excellence.
            </p>


          </div>

        </Container>


      </div>



    </footer>

  );
}


export default Footer;