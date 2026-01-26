"use client"

import React, { useEffect, useState, use } from 'react'
import RegistrationForm from '@/components/RegistrationForm'
import Image from 'next/image'
import { Button } from '@/components/ui/Button'
import { motion, AnimatePresence } from 'framer-motion'
import { DotBackground } from '@/components/ui/DotBackground'
import { Spotlight } from '@/components/ui/spotlight-new'
import { Calendar, Clock, MapPin, ExternalLink, ArrowLeft, IndianRupee } from 'lucide-react'
import { EVENTS } from '@/constants/Events'
import { notFound } from 'next/navigation'

interface PageProps {
    params: Promise<{ slug: string }>;
}

const DynamicEventPage = ({ params }: PageProps) => {
    const { slug } = use(params);
    const [showRegistration, setShowRegistration] = useState(false)
    const event = EVENTS.find(e => e.slug === slug);

    if (!event) {
        return notFound();
    }

    const isRegistrationClosed = event.registration.status === 'closed' || event.registration.status === 'full';

    const renderRegistration = () => {
        if (isRegistrationClosed) {
            return (
                <div className="min-h-screen bg-black text-white flex items-center justify-center p-5 overflow-hidden">
                    <div className="w-full max-w-4xl">
                        <div className="text-center mb-8">
                            <motion.button
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                onClick={() => setShowRegistration(false)}
                                className="text-neutral-400 hover:text-white transition-colors mb-4 flex items-center gap-2 mx-auto"
                            >
                                <ArrowLeft className="w-4 h-4" /> Back to Event Details
                            </motion.button>
                            <h1 className="text-4xl md:text-6xl font-bold bg-clip-text text-transparent pb-1 md:pb-3 bg-gradient-to-b from-neutral-200 to-neutral-500 mb-4">
                                Registration Closed
                            </h1>
                            <p className="text-lg text-neutral-300">
                                {event.registration.status === 'full'
                                    ? `We have reached the maximum of ${event.registration.maxSeats} registrations.`
                                    : "Registration is currently closed for this event."}
                            </p>
                        </div>
                    </div>
                </div>
            )
        }

        switch (event.registration.method) {
            case 'external':
                return (
                    <div className="min-h-screen bg-black text-white flex items-center justify-center p-5 overflow-hidden">
                        <div className="text-center">
                            <motion.button
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                onClick={() => setShowRegistration(false)}
                                className="text-neutral-400 hover:text-white transition-colors mb-8 flex items-center gap-2 mx-auto"
                            >
                                <ArrowLeft className="w-4 h-4" /> Back to Event Details
                            </motion.button>
                            <h1 className="text-4xl md:text-6xl font-bold bg-clip-text text-transparent pb-1 md:pb-3 bg-gradient-to-b from-neutral-200 to-neutral-500 mb-6">
                                Redirecting to {event.registration.platformName || 'External Form'}
                            </h1>
                            <p className="text-lg text-neutral-300 mb-8">
                                Please wait while we redirect you to the registration page.
                            </p>
                            <button
                                onClick={() => { window.open(event.registration.externalUrl || '', '_blank'); }}
                                className="px-8 py-4 rounded-xl bg-black text-white text-lg font-medium hover:scale-105 active:scale-95 transition-transform cursor-pointer shadow-lg border border-neutral-700"
                            >
                                <span className="flex items-center justify-center gap-2">Open Registration in New Tab <ExternalLink className="w-5 h-5" /></span>
                            </button>
                        </div>
                    </div>
                );

            case 'embedded':
                return (
                    <div className="min-h-screen bg-black text-white flex flex-col p-5 overflow-hidden">
                        <div className="max-w-7xl mx-auto w-full">
                            <motion.button
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                onClick={() => setShowRegistration(false)}
                                className="text-neutral-400 hover:text-white transition-colors mb-4 flex items-center gap-2"
                            >
                                <ArrowLeft className="w-4 h-4" /> Back to Event Details
                            </motion.button>
                        </div>
                        <div className="flex-1 w-full max-w-7xl mx-auto border border-neutral-800 rounded-2xl overflow-hidden bg-neutral-900/50">
                            <iframe
                                src={event.registration.embeddedUrl}
                                className="w-full h-full min-h-[600px] border-none"
                                title={`${event.title} Registration`}
                            />
                        </div>
                    </div>
                );

            case 'internal':
            default:
                return (
                    <div className="min-h-screen bg-black text-white flex items-center justify-center p-5 overflow-hidden">
                        <div className="w-full max-w-4xl">
                            <div className="text-center mb-8">
                                <motion.button
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    onClick={() => setShowRegistration(false)}
                                    className="text-neutral-400 hover:text-white transition-colors mb-4 flex items-center gap-2 mx-auto"
                                >
                                    <ArrowLeft className="w-4 h-4" /> Back to Event Details
                                </motion.button>
                                <h1 className="text-4xl md:text-6xl font-bold bg-clip-text text-transparent pb-1 md:pb-3 bg-gradient-to-b from-neutral-200 to-neutral-500 mb-4">
                                    Event Registration
                                </h1>
                                <p className="text-lg text-neutral-300">
                                    Complete your registration for {event.title}
                                </p>
                            </div>
                            <RegistrationForm eventSlug={event.slug} />
                        </div>
                    </div>
                )
        }
    }

    if (showRegistration) {
        return renderRegistration();
    }

    return (
        <div className="min-h-screen bg-black text-white overflow-hidden">
            <DotBackground shadow>
                <Spotlight className='max-sm:hidden' />
                <div className="relative z-10 min-h-screen flex items-center w-full justify-center p-5">
                    <div className="w-full max-w-7xl">
                        {/* Mobile Layout */}
                        <div className="block lg:hidden">
                            <div className="mb-4 mt-24">
                                <h1 className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-neutral-200 to-neutral-500 mb-4 uppercase">
                                    {event.title}
                                </h1>
                                <p className="md:text-lg text-neutral-300 max-sm:pr-4">
                                    {event.description}
                                </p>
                            </div>

                            {/* Landscape Poster */}
                            <div className="relative w-full max-w-2xl mx-auto mb-6">
                                <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden border border-neutral-700 shadow-2xl">
                                    <Image
                                        src={event.images.landscape}
                                        alt={event.title}
                                        fill
                                        className="object-cover"
                                        priority
                                        sizes="(max-width: 768px) 100vw, 50vw"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                                </div>
                            </div>

                            {/* Event Info */}
                            <div className="max-w-2xl mx-auto mb-6">
                                <div className="bg-white/5 border border-white/10 rounded-xl p-4 backdrop-blur-sm shadow-xl">
                                    <div className="flex flex-col gap-4 text-neutral-300">
                                        <div className="flex items-start gap-3">
                                            <div className="p-2 rounded-lg bg-white/10 border border-white/10 backdrop-blur-sm">
                                                <Calendar className="w-4 h-4 text-white/90" />
                                            </div>
                                            <div>
                                                <p className="text-xs uppercase tracking-wider text-neutral-400">Date</p>
                                                <p className="text-sm">{event.date}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-3">
                                            <div className="p-2 rounded-lg bg-white/10 border border-white/10 backdrop-blur-sm">
                                                <Clock className="w-4 h-4 text-white/90" />
                                            </div>
                                            <div>
                                                <p className="text-xs uppercase tracking-wider text-neutral-400">Time</p>
                                                <p className="text-sm">{event.time}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-3">
                                            <div className="p-2 rounded-lg bg-white/10 border border-white/10 backdrop-blur-sm">
                                                <MapPin className="w-4 h-4 text-white/90" />
                                            </div>
                                            <div>
                                                <p className="text-xs uppercase tracking-wider text-neutral-400">Location</p>
                                                <p className="text-sm">{event.location}</p>
                                            </div>
                                        </div>
                                        {event.regfees && (
                                            <div className="flex items-start gap-3">
                                                <div className="p-2 rounded-lg bg-white/10 border border-white/10 backdrop-blur-sm">
                                                    <IndianRupee className="w-4 h-4 text-white/90" />
                                                </div>
                                                <div>
                                                    <p className="text-xs uppercase tracking-wider text-neutral-400">Registration Fee</p>
                                                    <p className="text-sm">₹{event.regfees}</p>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Event Details */}
                            <div className="max-w-2xl mx-auto mb-8">
                                <h2 className="text-2xl font-bold text-white mb-4 ml-2">
                                    What You'll Learn
                                </h2>
                                <div className="space-y-3">
                                    {event.details.map((detail, index) => (
                                        <motion.div
                                            key={index}
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: index * 0.1 }}
                                            className="flex items-start gap-3 p-3 bg-neutral-800/30 rounded-lg border border-neutral-700/50"
                                        >
                                            <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
                                            <p className="text-neutral-300 text-sm md:text-base">{detail}</p>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>

                            {/* Agenda/Schedule Section (Mobile) */}
                            {event.agenda && event.agenda.length > 0 && (
                                <div className="max-w-2xl mx-auto mb-12">
                                    <h2 className="text-2xl font-bold text-white mb-6 ml-2">
                                        Event Schedule
                                    </h2>
                                    <div className="space-y-6 relative before:absolute before:left-[19px] before:top-2 before:bottom-2 before:w-[2px] before:bg-neutral-800">
                                        {event.agenda.map((item, index) => (
                                            <motion.div
                                                key={index}
                                                initial={{ opacity: 0, x: -10 }}
                                                whileInView={{ opacity: 1, x: 0 }}
                                                viewport={{ once: true }}
                                                transition={{ delay: index * 0.1 }}
                                                className="relative pl-12"
                                            >
                                                <div className="absolute left-0 top-1 w-10 h-10 rounded-full bg-black border-2 border-neutral-700 flex items-center justify-center z-10">
                                                    <div className="w-3 h-3 rounded-full bg-blue-500" />
                                                </div>
                                                <div className="bg-neutral-900/40 border border-neutral-800/50 p-4 rounded-xl backdrop-blur-sm">
                                                    <p className="text-blue-400 font-mono text-sm mb-1">{item.time}</p>
                                                    <h3 className="text-lg font-semibold text-white mb-1 uppercase tracking-tight">{item.title}</h3>
                                                    {item.speaker && <p className="text-neutral-400 text-sm mb-2">Speaker: {item.speaker}</p>}
                                                    {item.description && item.description.length > 0 && (
                                                        <ul className="space-y-1.5 mt-2">
                                                            {item.description.map((point, idx) => (
                                                                <li key={idx} className="flex items-start gap-2 text-neutral-300 text-sm leading-relaxed">
                                                                    <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1.5 flex-shrink-0" />
                                                                    <span>{point}</span>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    )}
                                                    {item.prerequisites && item.prerequisites.length > 0 && (
                                                        <div className="mt-3">
                                                            <p className="text-amber-400 text-xs font-semibold uppercase tracking-wider mb-1.5">Prerequisites:</p>
                                                            <ul className="space-y-1.5">
                                                                {item.prerequisites.map((prereq, idx) => (
                                                                    <li key={idx} className="flex items-start gap-2 text-neutral-300 text-sm leading-relaxed">
                                                                        <span className="w-1.5 h-1.5 bg-amber-500 rounded-full mt-1.5 flex-shrink-0" />
                                                                        <span>{prereq}</span>
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        </div>
                                                    )}
                                                </div>
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Register Button */}
                            <div className="text-center">
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.8 }}
                                >
                                    {isRegistrationClosed ? (
                                        <div className="px-8 py-4 rounded-xl border border-neutral-700 text-neutral-400">
                                            Registration Closed
                                        </div>
                                    ) : (
                                        <button
                                            onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }); setShowRegistration(true); }}
                                            className="w-full px-8 py-4 rounded-xl bg-white text-black text-lg font-medium hover:scale-105 active:scale-95 transition-transform cursor-pointer shadow-lg"
                                        >
                                            <span className="flex items-center justify-center gap-2">{event.registration.status === 'upcoming' ? 'Coming Soon' : 'Secure My Spot Now'}</span>
                                        </button>
                                    )}
                                </motion.div>
                            </div>
                        </div>

                        {/* Desktop Layout */}
                        <div className="hidden lg:flex items-start gap-12 w-full pt-12">
                            <div className="flex-1 max-w-md sticky top-32">
                                <div className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden border border-neutral-700 shadow-2xl">
                                    <Image
                                        src={event.images.portrait}
                                        alt={event.title}
                                        fill
                                        className="object-cover"
                                        priority
                                        sizes="(max-width: 1200px) 33vw, 25vw"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                                </div>
                            </div>

                            <div className="flex-[1.5] max-w-3xl">
                                <motion.div
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.6 }}
                                >
                                    <h1 className="text-5xl lg:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-neutral-200 to-neutral-500 mb-3 uppercase tracking-tighter">
                                        {event.title}
                                    </h1>
                                    <p className="text-xl text-neutral-300 mb-8 leading-relaxed max-w-2xl">
                                        {event.description}
                                    </p>

                                    <div className="mb-12">
                                        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-md shadow-xl">
                                            <div className="flex flex-col md:flex-row md:justify-between gap-8 text-neutral-300">
                                                <div className="flex items-start gap-4">
                                                    <div className="p-3 rounded-xl bg-white/10 border border-white/10 backdrop-blur-sm">
                                                        <Calendar className="w-5 h-5 text-white/90" />
                                                    </div>
                                                    <div>
                                                        <p className="text-xs uppercase tracking-widest text-neutral-500 mb-1">Date</p>
                                                        <p className="text-lg font-medium">{event.date}</p>
                                                    </div>
                                                </div>
                                                <div className="flex items-start gap-4">
                                                    <div className="p-3 rounded-xl bg-white/10 border border-white/10 backdrop-blur-sm">
                                                        <Clock className="w-5 h-5 text-white/90" />
                                                    </div>
                                                    <div>
                                                        <p className="text-xs uppercase tracking-widest text-neutral-500 mb-1">Time</p>
                                                        <p className="text-lg font-medium">{event.time}</p>
                                                    </div>
                                                </div>
                                                <div className="flex items-start gap-4">
                                                    <div className="p-3 rounded-xl bg-white/10 border border-white/10 backdrop-blur-sm">
                                                        <MapPin className="w-5 h-5 text-white/90" />
                                                    </div>
                                                    <div>
                                                        <p className="text-xs uppercase tracking-widest text-neutral-500 mb-1">Location</p>
                                                        <p className="text-lg font-medium">{event.location}</p>
                                                    </div>
                                                </div>
                                                {event.regfees && (
                                                    <div className="flex items-start gap-4">
                                                        <div className="p-3 rounded-xl bg-white/10 border border-white/10 backdrop-blur-sm">
                                                            <IndianRupee className="w-5 h-5 text-white/90" />
                                                        </div>
                                                        <div>
                                                            <p className="text-xs uppercase tracking-widest text-neutral-500 mb-1">Registration Fee</p>
                                                            <p className="text-lg font-medium">₹{event.regfees}</p>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
                                        {/* What You'll Learn (Desktop) */}
                                        <div>
                                            <h2 className="text-2xl font-bold text-white mb-6 uppercase tracking-tight">
                                                Key Highlights
                                            </h2>
                                            <div className="space-y-4">
                                                {event.details.map((detail, index) => (
                                                    <motion.div
                                                        key={index}
                                                        initial={{ opacity: 0, x: 20 }}
                                                        animate={{ opacity: 1, x: 0 }}
                                                        transition={{ delay: 0.2 + index * 0.1 }}
                                                        className="flex items-start gap-4 p-4 bg-neutral-900/40 rounded-xl border border-neutral-800/50 hover:border-neutral-700/50 transition-colors"
                                                    >
                                                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2.5 flex-shrink-0" />
                                                        <p className="text-neutral-300 leading-relaxed font-light">{detail}</p>
                                                    </motion.div>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Agenda Section (Desktop) */}
                                        {event.agenda && event.agenda.length > 0 && (
                                            <div>
                                                <h2 className="text-2xl font-bold text-white mb-6 uppercase tracking-tight">
                                                    Event Agenda
                                                </h2>
                                                <div className="space-y-8 relative before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-neutral-800/50">
                                                    {event.agenda.map((item, index) => (
                                                        <motion.div
                                                            key={index}
                                                            initial={{ opacity: 0, y: 10 }}
                                                            whileInView={{ opacity: 1, y: 0 }}
                                                            viewport={{ once: true }}
                                                            transition={{ delay: index * 0.1 }}
                                                            className="relative pl-8"
                                                        >
                                                            <div className="absolute left-0 top-1.5 w-[24px] h-[24px] rounded-full bg-black border-2 border-neutral-800 flex items-center justify-center z-10 transition-colors group-hover:border-blue-500">
                                                                <div className="w-2 h-2 rounded-full bg-neutral-700" />
                                                            </div>
                                                            <div className="flex flex-col">
                                                                <span className="text-xs font-mono text-blue-500 tracking-wider mb-1">{item.time}</span>
                                                                <h3 className="text-lg font-bold text-neutral-100 mb-1 leading-tight group-hover:text-white">{item.title}</h3>
                                                                {item.speaker && (
                                                                    <p className="text-sm text-neutral-500 mb-2">
                                                                        <span className="text-neutral-600 italic">Speaker:</span> {item.speaker}
                                                                    </p>
                                                                )}
                                                                {item.description && item.description.length > 0 && (
                                                                    <ul className="space-y-1.5 mt-2">
                                                                        {item.description.map((point, idx) => (
                                                                            <li key={idx} className="flex items-start gap-2.5 text-sm text-neutral-400 font-light leading-snug">
                                                                                <span className="w-1.5 h-1.5 bg-blue-400/60 rounded-full mt-1.5 flex-shrink-0" />
                                                                                <span>{point}</span>
                                                                            </li>
                                                                        ))}
                                                                    </ul>
                                                                )}
                                                                {item.prerequisites && item.prerequisites.length > 0 && (
                                                                    <div className="mt-3">
                                                                        <p className="text-amber-400/90 text-xs font-semibold uppercase tracking-wider mb-1.5">Prerequisites:</p>
                                                                        <ul className="space-y-1.5">
                                                                            {item.prerequisites.map((prereq, idx) => (
                                                                                <li key={idx} className="flex items-start gap-2.5 text-sm text-neutral-400 font-light leading-snug">
                                                                                    <span className="w-1.5 h-1.5 bg-amber-400/60 rounded-full mt-1.5 flex-shrink-0" />
                                                                                    <span>{prereq}</span>
                                                                                </li>
                                                                            ))}
                                                                        </ul>
                                                                    </div>
                                                                )}
                                                            </div>
                                                        </motion.div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.8 }}
                                        className="pt-6 border-t border-neutral-900"
                                    >
                                        {isRegistrationClosed ? (
                                            <div className="px-12 py-5 rounded-2xl border border-neutral-800 text-neutral-500 inline-block font-medium tracking-wide">
                                                Registration Closed
                                            </div>
                                        ) : (
                                            <button
                                                onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }); setShowRegistration(true); }}
                                                className="px-12 py-5 rounded-2xl bg-white text-black font-bold text-xl hover:scale-105 active:scale-95 transition-transform cursor-pointer shadow-2xl shadow-blue-500/10"
                                            >
                                                <span className="flex items-center justify-center gap-2">{event.registration.status === 'upcoming' ? 'Coming Soon' : 'Secure My Spot Now'}</span>
                                            </button>
                                        )}
                                    </motion.div>
                                </motion.div>
                            </div>
                        </div>
                    </div>
                </div>
            </DotBackground>
        </div>
    )
}

export default DynamicEventPage
