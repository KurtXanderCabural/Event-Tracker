import { motion } from "framer-motion";
import BG2 from "@/assets/BG2.png";
import ThirdDivImg from "@/assets/ThirdDivImg.png";

const ThirdDiv = () => {
  return (
    <section className="w-full">
      <div
        className="mx-auto w-full bg-cover bg-center"
        style={{ backgroundImage: `url(${BG2})` }}
      >
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-8 lg:px-12">
          <div className="grid items-center gap-10 py-12 lg:grid-cols-2 lg:py-16">
            {/* Text */}
            <motion.div
              className="text-center lg:text-left"
              initial="hidden"
              whileInView="visible"
              viewport={{ amount: 0.35, once: false }}
              transition={{ duration: 0.55 }}
              variants={{
                hidden: { opacity: 0, y: -24 },
                visible: { opacity: 1, y: 0 },
              }}
            >
              <h2 className="text-3xl font-extrabold leading-[1.08] text-maroon sm:text-4xl lg:text-5xl">
                Discover Exciting University
              </h2>
              <h2 className="mt-2 text-3xl font-extrabold leading-[1.08] text-gold sm:text-4xl lg:text-5xl">
                Events with our Event Tracker
              </h2>

              <p className="mt-5 text-base leading-relaxed text-black/80 sm:text-lg lg:max-w-xl">
                Stay up-to-date with the latest events happening on campus. Our
                Event Tracker provides a comprehensive platform to explore and
                engage in a wide range of activities.
              </p>
            </motion.div>

            {/* Image */}
            <div className="flex justify-center lg:justify-end">
              <img
                alt="University events"
                src={ThirdDivImg}
                className="w-full max-w-[520px] object-contain"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ThirdDiv;
