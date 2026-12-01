"use client";

import Image from "next/image";
import {
  Award,
  Clock,
  GraduationCap,
  MapPin,
  PhoneCall,
  UserCheck,
} from "lucide-react";
import type {
  AvailabilityStatus,
  PharmacistProfile,
} from "@/lib/data/pharmacists";
import { Reveal } from "./ui/Reveal";

interface PharmacistProfilesSectionProps {
  pharmacists: PharmacistProfile[];
}

const AVAILABILITY_STYLES: Record<
  AvailabilityStatus,
  {
    bg: string;
    text: string;
    ring: string;
    dot: string;
    pulse: boolean;
  }
> = {
  "On Duty Now": {
    bg: "bg-emerald-50",
    text: "text-emerald-700",
    ring: "ring-emerald-600/25",
    dot: "bg-emerald-500",
    pulse: true,
  },
  "Evening Shift": {
    bg: "bg-amber-50",
    text: "text-amber-700",
    ring: "ring-amber-600/25",
    dot: "bg-amber-500",
    pulse: false,
  },
  "Night Shift": {
    bg: "bg-indigo-50",
    text: "text-indigo-700",
    ring: "ring-indigo-600/25",
    dot: "bg-indigo-500",
    pulse: false,
  },
  "On Break": {
    bg: "bg-slate-100",
    text: "text-slate-700",
    ring: "ring-slate-400/30",
    dot: "bg-slate-400",
    pulse: false,
  },
};

export function PharmacistProfilesSection({
  pharmacists,
}: PharmacistProfilesSectionProps) {
  return (
    <section
      id="pharmacist"
      className="scroll-mt-24 border-t border-slate-200/80 bg-slate-50/70 py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-teal-800 ring-1 ring-teal-700/15">
                <UserCheck className="h-3.5 w-3.5 text-teal-700" />
                <span>Registered Pharmacy Team</span>
              </div>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                Our Pharmacists &amp; Live Availability
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-600">
                Meet Jigayasa Hospital&apos;s licensed pharmacists with their
                photo, qualifications, counter desk, and current shift status.
              </p>
            </div>
            <a
              href="#pharmacist-detail"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-teal-200 bg-white px-4 py-2 text-xs font-bold text-teal-800 shadow-sm transition-colors hover:bg-teal-50"
            >
              View Full Schedule &amp; Drug License →
            </a>
          </div>
        </Reveal>

        {/* Normal Profile Cards: Photo on Top, Details Below */}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {pharmacists.map((pharm, idx) => {
            const status = AVAILABILITY_STYLES[pharm.availabilityStatus];

            return (
              <Reveal key={pharm.id} delay={idx * 65}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-teal-300 hover:shadow-md">
                  {/* Photo Section */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                    <Image
                      src={pharm.photoUrl}
                      alt={`${pharm.name} - ${pharm.role}`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                    <span
                      className={`absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold shadow-sm ring-1 backdrop-blur-md ${status.bg} ${status.text} ${status.ring}`}
                    >
                      <span
                        className={`h-2 w-2 rounded-full ${status.dot} ${
                          status.pulse ? "animate-pulse-beacon" : ""
                        }`}
                      />
                      {pharm.availabilityStatus}
                    </span>
                  </div>

                  {/* Details Below Photo */}
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">
                        {pharm.name}
                      </h3>
                      <p className="text-xs font-bold text-teal-700">
                        {pharm.role}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {pharm.department}
                      </p>

                      <p className="mt-3 text-xs leading-relaxed text-slate-600">
                        {pharm.bio}
                      </p>

                      <div className="mt-4 space-y-2 border-t border-slate-100 pt-3.5 text-xs text-slate-700">
                        <div className="flex items-start gap-2">
                          <GraduationCap className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-600" />
                          <span>{pharm.qualification}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Award className="h-3.5 w-3.5 shrink-0 text-teal-600" />
                          <span>
                            {pharm.experienceYears}+ Years Exp • Reg:{" "}
                            <strong className="font-mono text-slate-900">
                              {pharm.registrationNo}
                            </strong>
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="h-3.5 w-3.5 shrink-0 text-teal-600" />
                          <span>
                            {pharm.shiftTiming} ({pharm.workingDays})
                          </span>
                        </div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="flex items-center gap-2 truncate">
                            <MapPin className="h-3.5 w-3.5 shrink-0 text-teal-600" />
                            <span className="truncate">{pharm.counterDesk}</span>
                          </span>
                          <span className="inline-flex shrink-0 items-center gap-1 rounded bg-teal-50 px-2 py-0.5 font-mono text-[11px] font-bold text-teal-800">
                            <PhoneCall className="h-3 w-3" />
                            {pharm.extension}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Specialty Badges */}
                    <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-100 pt-3.5">
                      {pharm.specialties.map((spec) => (
                        <span
                          key={spec}
                          className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
