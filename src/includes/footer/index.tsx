import React, { useState } from "react";
import evlogo from "@/assets/evlogo.png";
import SignIn from "@/modals/SignIn";
import { useModalState } from "@/context/Modal";
import { motion } from "framer-motion";

const Footer = () => {
  const { showModal, openModal } = useModalState();
  const [activeComponent, setActiveComponent] = useState<React.ReactNode | null>(
    null
  );

  const handleClickSignIn = (view: any) => {
    setActiveComponent(<SignIn initialView={view} />);
    openModal();
  };

  return (
    <footer className="w-full">
      {showModal && activeComponent}

      {/* CTA Banner */}
      <section className="w-full bg-fill xs:bg-maroon small:bg-[url('@/assets/BG3.png')] bg-cover bg-center">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-8 lg:px-12">
          <div className="flex flex-col items-center justify-center py-14 sm:py-16 lg:py-20">
            <motion.div
              className="text-center"
              initial="hidden"
              whileInView="visible"
              viewport={{ amount: 0.45, once: false }}
              transition={{ duration: 0.55 }}
              variants={{
                hidden: { opacity: 0, y: -22 },
                visible: { opacity: 1, y: 0 },
              }}
            >
              <h2 className="text-balance text-2xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
                Discover Exciting University Events
              </h2>
              <p className="mt-3 text-sm text-white/90 sm:text-base lg:text-lg">
                Stay up-to-date with the latest events happening on campus
              </p>
            </motion.div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-5">
              <button
                type="button"
                onClick={() => handleClickSignIn("SignUp")}
                className="h-12 min-w-[150px] rounded-md border border-gold px-6 text-base font-semibold text-white hover:bg-white/10 sm:h-14 sm:min-w-[165px] sm:text-lg"
              >
                Join
              </button>

              <button
                type="button"
                onClick={() => {
                  window.location.href = "/DiscoverEvents";
                }}
                className="h-12 min-w-[150px] rounded-md bg-gold px-6 text-base font-semibold text-white hover:bg-light-green sm:h-14 sm:min-w-[165px] sm:text-lg"
              >
                Explore
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Links + Copyright */}
      <section className="w-full bg-white">
        <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-8 sm:py-12 lg:px-12">
          <div className="flex flex-col items-center">
            <img
              src={evlogo}
              alt="Logo"
              className="h-10 w-auto object-contain sm:h-14"
              loading="lazy"
            />

            <nav className="mt-8 w-full border-b border-zinc-300 pb-6">
              <ul className="flex flex-col items-center justify-center gap-4 text-center text-sm text-[#3C3C3C] sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:text-base">
                <li className="sm:flex-1">
                  <a href="Calendar" className="hover:underline">
                    Event Calendar
                  </a>
                </li>
                <li className="sm:flex-1">
                  <a href="ContactUs" className="hover:underline">
                    Contact Us
                  </a>
                </li>
                <li className="sm:flex-1">
                  <a href="PrivacyPolicy" className="hover:underline">
                    Privacy Policy
                  </a>
                </li>
                <li className="sm:flex-1">
                  <a href="TermsAndCondition" className="hover:underline">
                    Terms and Conditions
                  </a>
                </li>
              </ul>
            </nav>

            <p className="mt-6 text-xs text-gray sm:text-sm">
              2023 Event Tracker. All rights reserved.
            </p>
          </div>
        </div>
      </section>
    </footer>
  );
};

export default Footer;
