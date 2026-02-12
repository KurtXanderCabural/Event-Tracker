import HomePageCards from "@/cards/HomePageCards";
import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { API_ENDPOINTS } from "@/Api";
import axios from "axios";
import { Link } from "react-router-dom";

interface EventDetails {
  id: number;
  eventName: string;
  eventDescription: string;
  eventStarts: Date;
  eventEnds: Date;
  location: string;
  eventPicture: Uint8Array;
}

const SecondDiv = () => {
  const [events, setEvents] = useState<EventDetails[] | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(API_ENDPOINTS.GET_ALL_EVENTS);
        setEvents(response.data);
      } catch (error) {
        console.error("Error fetching events:", error);
      }
    };
    fetchData();
  }, []);

  const sortedEvents = useMemo(
    () =>
      [...(events || [])]
        .filter(
          (event) => event.eventEnds && new Date(event.eventEnds) >= new Date()
        )
        .sort((a, b) => {
          const today = new Date();
          const startDateA = a.eventStarts ? new Date(a.eventStarts) : today;
          const startDateB = b.eventStarts ? new Date(b.eventStarts) : today;
          return (
            Math.abs(today.getTime() - startDateA.getTime()) -
            Math.abs(today.getTime() - startDateB.getTime())
          );
        })
        .slice(0, 3),
    [events]
  );

  return (
    <section className="w-full">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-8 lg:px-12">
        <div className="py-12 lg:py-16">
          {/* Header */}
          <motion.div
            className="text-center lg:text-left"
            initial="hidden"
            whileInView="visible"
            viewport={{ amount: 0.4, once: false }}
            transition={{ duration: 0.6 }}
            variants={{
              hidden: { opacity: 0, y: -20 },
              visible: { opacity: 1, y: 0 },
            }}
          >
            <p className="text-sm text-gray sm:text-base">Articles</p>
            <h2 className="mt-2 text-3xl font-extrabold text-black sm:text-5xl">
              Discover the Latest Events
            </h2>
            <p className="mt-2 text-base text-gray sm:text-lg">
              Stay updated with our informative blog posts.
            </p>
          </motion.div>

          {/* Cards */}
          <div className="mt-8">
            <motion.div
              className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
              initial="hidden"
              whileInView="visible"
              viewport={{ amount: 0.15, once: false }}
              transition={{ staggerChildren: 0.12 }}
              variants={{ hidden: {}, visible: {} }}
            >
              {sortedEvents?.map((event) => (
                <motion.div
                  key={event.id}
                  variants={{
                    hidden: { opacity: 0, y: 18 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  transition={{ duration: 0.45 }}
                  className="h-full"
                >
                  <HomePageCards
                    thumbnail={event?.eventPicture}
                    title={event?.eventName}
                    eventStartDate={event?.eventStarts}
                    eventEndDate={event?.eventEnds}
                    location={event?.location}
                    buttonText="Join Event"
                    onClick={() => {}}
                  />
                </motion.div>
              ))}
            </motion.div>

            <div className="mt-10 flex justify-center">
              <Link to="/DiscoverEvents">
                <button className="h-[56px] w-[190px] rounded-[10px] bg-gold px-8 text-[18px] font-semibold tracking-wide hover:bg-light-green">
                  LOAD MORE
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SecondDiv;
