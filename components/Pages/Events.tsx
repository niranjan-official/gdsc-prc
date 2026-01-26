import { BentoGrid, BentoGridItem } from "../ui/bento-grid";
import { DiGithubBadge } from "react-icons/di";
import { SiGooglecloud, SiWeb3Dotjs } from "react-icons/si";
import { FaCss3, FaEthereum, FaHtml5 } from "react-icons/fa6";
import { TbUniverse } from "react-icons/tb";
import Image from "next/image";
import SlowFade from "@/Animations/SlowFade";
import { PiReadCvLogoFill } from "react-icons/pi";
import { MdQuestionAnswer } from "react-icons/md";
import FadeUp from "@/Animations/FadeUp";
import { Button } from "../ui/Button";
import Link from "next/link";
import { EVENTS, Event } from "@/constants/Events";

const EventHeader = ({ event }: { event: Event }) => (
    <Link href={`/event/${event.slug}`}>
        <div className="relative w-full h-48 rounded-xl overflow-hidden bg-neutral-900 border border-neutral-700 group cursor-pointer">
            <Image
                src={event.images.landscape}
                fill
                alt={event.title}
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <div className="text-white text-sm font-medium bg-black/60 px-4 py-2 rounded-lg backdrop-blur-md border border-white/20 scale-90 group-hover:scale-100 transition-transform">
                    {event.registration.status === 'open' ? 'Register Now' : 'Show Details'}
                </div>
            </div>
        </div>
    </Link>
);

const getEventIcon = (category?: string) => {
    switch (category) {
        case 'web3': return <SiWeb3Dotjs className="h-4 w-4 text-green-400" />;
        case 'ai': return <SiGooglecloud className="h-4 w-4 text-blue-400" />;
        case 'career': return <PiReadCvLogoFill className="h-4 w-4 text-blue-400" />;
        case 'workshop': return <MdQuestionAnswer className="h-4 w-4 text-yellow-400" />;
        default: return <TbUniverse className="h-4 w-4 text-purple-400" />;
    }
};

const Events = () => {
    const items = EVENTS.filter(event => event.registration.status === 'closed').map((event) => ({
        title: event.title,
        description: event.description,
        header: <EventHeader event={event} />,
        icon: getEventIcon(event.category),
    }));

    return (
        <section
            id="events"
            className="min-h-screen flex flex-col items-center bg-zinc-950 justify-center py-16 md:py-24 select-none"
        >
            <div className="w-full max-w-7xl mx-auto px-4">
                <div className="text-center mb-8 md:mb-20">
                    <FadeUp>
                        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-extrabold mb-3 md:mb-6 bg-clip-text text-transparent bg-gradient-to-b from-neutral-200 to-neutral-500">
                            Our Past Events
                        </h1>
                    </FadeUp>
                    <FadeUp>
                        <p className="md:text-xl text-neutral-300 max-w-4xl mx-auto leading-relaxed">
                            Discover our latest events, workshops, and
                            hackathons. Join us to learn, network, and innovate
                            with fellow developers.
                        </p>
                    </FadeUp>
                </div>

                <FadeUp>
                    <BentoGrid className="w-full mx-auto md:auto-rows-[22rem]">
                        {items.map((item, i) => (
                            <BentoGridItem
                                key={i}
                                title={item.title}
                                description={item.description}
                                header={item.header}
                                icon={item.icon}
                                className={
                                    i === 0 || i === 4 ? "md:col-span-2" : ""
                                }
                            />
                        ))}
                    </BentoGrid>
                </FadeUp>
            </div>
        </section>
    );
};

export default Events;
