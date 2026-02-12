import homelogo from "@/assets/logo-no-text.png";
import { motion } from "framer-motion";
import { useState } from "react";
import searchicon from "@/assets/searchicon.png";
import { useNavigate } from "react-router-dom";

const FirstDiv = () => {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const navigate = useNavigate();

  const handleSearch = () => {
    navigate(`/DiscoverEvents?query=${encodeURIComponent(searchQuery)}`);
  };

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(event.target.value);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") handleSearch();
  };

  return (
    <section className="w-full">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-8 lg:px-12">
        <div className="grid items-center gap-10 py-12 lg:grid-cols-2 lg:py-16">
          {/* Text */}
          <motion.div
            className="text-center lg:text-left"
            initial="hidden"
            whileInView="visible"
            viewport={{ amount: 0.5, once: false }}
            transition={{ duration: 0.55 }}
            variants={{
              hidden: { opacity: 0, y: -28 },
              visible: { opacity: 1, y: 0 },
            }}
          >
            <h1 className="text-4xl font-extrabold leading-none text-gold sm:text-6xl">
              EVENT
            </h1>
            <h2 className="mt-1 text-4xl font-extrabold leading-none text-maroon sm:text-6xl">
              TRACKER
            </h2>

            <p className="mt-3 text-base leading-snug text-gray sm:text-lg lg:max-w-xl">
              A portal to learn more about events in the university
            </p>
          </motion.div>

          {/* Image + Search */}
          <div className="flex flex-col items-center lg:items-end">
            <img
              alt="home-logo"
              src={homelogo}
              className="w-full max-w-[420px] object-contain"
              loading="eager"
            />

            <div className="mt-6 w-full max-w-[520px] rounded-full shadow">
              <div className="relative flex items-center">
                <input
                  id="search-bar"
                  type="text"
                  placeholder="Search for Event"
                  className="h-12 w-full rounded-full border border-gray/40 bg-white indent-5 outline-none focus:border-gray/70"
                  value={searchQuery}
                  onChange={handleInputChange}
                  onKeyDown={handleKeyDown}
                />
                <button
                  type="button"
                  aria-label="Search"
                  onClick={handleSearch}
                  className="absolute right-3 inline-flex h-9 w-9 items-center justify-center rounded-full hover:bg-black/5"
                >
                  <img src={searchicon} alt="" className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FirstDiv;
