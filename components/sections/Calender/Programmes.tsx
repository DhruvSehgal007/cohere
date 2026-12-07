"use client";

import { useMemo, useRef, useState } from "react";
import { CalendarDays, ChevronLeft, ChevronRight, MapPin, Video } from "lucide-react";

import { formatProgrammeDate, programmeCategories, type Programme } from "@/utils/programmes";

const filterNames = ["All Programmes", ...programmeCategories];
const weekDays = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];

function calendarDateKey(date: Date) {
  return [date.getFullYear(), date.getMonth() + 1, date.getDate()]
    .map((part, index) => String(part).padStart(index === 0 ? 4 : 2, "0")).join("-");
}

export default function Programmes({ programmes, initialDate, unavailable }: {
  programmes: Programme[];
  initialDate: string;
  unavailable: boolean;
}) {
  const [month, setMonth] = useState(() => new Date(`${initialDate.slice(0, 7)}-01T00:00:00`));
  const [selectedDate, setSelectedDate] = useState<string | null>(initialDate);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [selectedFilter, setSelectedFilter] = useState("All Programmes");
  const details = useRef<HTMLDialogElement>(null);

  const dates = useMemo(() => {
    const year = month.getFullYear();
    const monthIndex = month.getMonth();
    const first = new Date(year, monthIndex, 1);
    const offset = (first.getDay() + 6) % 7;
    const count = Math.ceil((offset + new Date(year, monthIndex + 1, 0).getDate()) / 7) * 7;
    return Array.from({ length: count }, (_, index) => {
      const date = new Date(year, monthIndex, index - offset + 1);
      return { date, current: date.getMonth() === monthIndex };
    });
  }, [month]);

  const filtered = programmes.filter((item) => selectedFilter === "All Programmes" || item.category === selectedFilter);
  const eventDates = new Set(filtered.map((item) => item.date));
  const monthKey = calendarDateKey(month).slice(0, 7);
  const displayDate = selectedDate ?? filtered.find((item) => item.date.startsWith(monthKey))?.date;
  const dayProgrammes = filtered.filter((item) => item.date === displayDate);
  const displayedProgramme = dayProgrammes.find((item) => item.id === selectedId) ?? dayProgrammes[0];

  const changeMonth = (amount: number) => {
    setMonth((current) => new Date(current.getFullYear(), current.getMonth() + amount, 1));
    setSelectedDate(null);
    setSelectedId(null);
  };

  return (
    <section className="w-full bg-white pb-16 sm:pb-16 md:pb-24 lg:pb-24">
      <div className="container-custom mx-auto max-w-[1320px]">
        <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-2 lg:grid-cols-[1fr_2.05fr_1fr] lg:gap-5">
          {/* PROGRAMME FILTERS */}
          <aside className="rounded-[15px] border border-[#EBEEEE] bg-white p-5 shadow-[0_8px_16px_rgba(17,36,39,0.12)] sm:p-6">
            <h2 className="mb-5 font-avenir font-bold text-[20px] sm:text-[24px] font-bold text-[#439897]">
              Find a Programme
            </h2>
            <div className="flex flex-col gap-[7px]">
              {filterNames.map((name) => {
                const isActive = selectedFilter === name;
                return (
                  <button
                    key={name}
                    type="button"
                    onClick={() => {
                      setSelectedFilter(name);
                      setSelectedDate(null);
                      setSelectedId(null);
                    }}
                    aria-pressed={isActive}
                    className={`flex min-h-[36px] w-full items-center gap-2 rounded-[9px] border px-2 py-2 text-left font-avenir font-bold text-[14px] transition-colors sm:text-[14px] ${
                      isActive
                        ? "border-[#439897] bg-[#439897] text-white"
                        : "border-[#B8D5D5] bg-white text-[#439897] hover:bg-[#E9F6F5]"
                    }`}
                  >
                    <span className={`h-[24px] w-[24px] shrink-0 rounded-[2px] ${isActive ? "bg-[#1B3D3C]" : "bg-[#174C4C]"}`} />
                    <span className="min-w-0 flex-1">{name}</span>
                    <ChevronRight size={18} strokeWidth={1.7} className="shrink-0" />
                  </button>
                );
              })}
            </div>
          </aside>

          {/* CALENDAR */}
          <div className="overflow-hidden rounded-[15px] border border-[#EBEEEE] bg-white px-4 pb-4 pt-5 shadow-[0_8px_16px_rgba(17,36,39,0.12)] sm:px-6 sm:pb-6">
            <div className="mb-3 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => changeMonth(-1)}
                className="inline-flex items-center gap-1 font-avenir font-bold text-[13px] text-[#439897] hover:text-[#1B6261] sm:text-[13px]"
                aria-label="Previous month"
              >
                <ChevronLeft size={15} /> Previous Month
              </button>
              <h2 className="font-avenir font-bold text-[20px] sm:text-[24px] uppercase text-[#439897]">
                {month.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
              </h2>
              <button
                type="button"
                onClick={() => changeMonth(1)}
                className="inline-flex items-center gap-1 font-avenir font-bold text-[13px] text-[#439897] hover:text-[#1B6261] sm:text-[13px]"
                aria-label="Next month"
              >
                Next Month <ChevronRight size={15} />
              </button>
            </div>
            <div className="grid grid-cols-7 border-y border-[#E3ECEC] py-2">
              {weekDays.map((day) => (
                <span key={day} className="text-center font-nunito-sans text-[10px] font-semibold text-[#439897] sm:text-[12px]">
                  {day}
                </span>
              ))}
            </div>
            <div className="grid grid-cols-7">
              {dates.map(({ date, current }) => {
                const dateKey = calendarDateKey(date);
                const active = dateKey === displayDate;
                const hasProgramme = eventDates.has(dateKey);
                return (
                  <button
                    key={dateKey}
                    type="button"
                    onClick={() => {
                      if (!current) {
                        setMonth(new Date(date.getFullYear(), date.getMonth(), 1));
                      }
                      setSelectedDate(dateKey);
                      setSelectedId(null);
                    }}
                    aria-label={`${date.toDateString()}${hasProgramme ? ", programmes scheduled" : ""}`}
                    aria-pressed={active}
                    className="flex h-[45px] items-center justify-center font-avenir font-bold text-[14px] text-[#1B3D3C] transition-colors hover:bg-[#E9F6F5] sm:h-[54px] sm:text-[14px]"
                  >
                    <span className={`flex h-[27px] w-[27px] font-avenir font-bold text-[14px] items-center justify-center rounded-[8px] ${active ? "bg-[#FEBC5A] text-[#1B3D3C]" : ""} ${hasProgramme ? "underline decoration-[#439897] decoration-2 underline-offset-4" : ""}`}>
                      {date.getDate()}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* PROGRAMME DETAILS */}
          <aside className="flex flex-col rounded-[15px] border border-[#EBEEEE] bg-white p-5 shadow-[0_8px_16px_rgba(17,36,39,0.12)] sm:p-6 md:col-span-2 lg:col-span-1 lg:min-h-[388px]">
            {dayProgrammes.length > 1 && (
              <label className="mb-4 font-avenir text-sm text-[#1B3D3C]">
                Programmes on this date
                <select value={displayedProgramme.id} onChange={(event) => setSelectedId(event.target.value)}
                  className="mt-1 w-full rounded-[9px] border border-[#B8D5D5] p-2">
                  {dayProgrammes.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}
                </select>
              </label>
            )}
            {displayedProgramme ? <>
            <span className="mb-3 w-fit rounded-[50px] bg-[#439897] px-3 py-1 font-avenir font-semibold text-[14px] sm:text-[16px] uppercase text-[#88FFFE]">
              {displayedProgramme.category}
            </span>
            <h3 className="font-avenir font-bold text-[20px] font-bold text-[#101010] sm:text-[24px]">
              {displayedProgramme.title}
            </h3>
            <p className="mt-3 font-nunito-sans text-[13px] leading-[1.6] text-[#777777] sm:text-[16px] tracking-[0.04em]">
              {displayedProgramme.description}
            </p>
            <div className="mt-3 flex flex-col items-start gap-2 mb-5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D8FFFF] px-2 py-1 font-nunito-sans-extra-bold text-[12px] font-semibold text-[#20ADA9]">
                <CalendarDays size={13} /> <time dateTime={displayedProgramme.date}>{formatProgrammeDate(displayedProgramme.date)}</time>
              </span>
              {displayedProgramme.location && <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D8FFFF] px-2 py-1 font-nunito-sans-extra-bold text-[12px] font-semibold text-[#20ADA9]">
                <MapPin size={13} /> {displayedProgramme.location}
              </span>}
              {displayedProgramme.format && <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D8FFFF] px-2 py-1 font-nunito-sans-extra-bold text-[12px] font-semibold text-[#20ADA9]">
                <Video size={13} /> {displayedProgramme.format}
              </span>}
            </div>
            <button
              type="button"
              onClick={() => details.current?.showModal()}
              className="mt-6 flex min-h-[48px] w-full items-center justify-center rounded-[7px] bg-[#FEBC5A] px-4 font-nunito-sans text-[14px] font-bold text-black transition-colors hover:bg-[#F2AD43] lg:mt-auto"
            >
              View Details →
            </button>
            <dialog ref={details} aria-labelledby="programme-dialog-title"
              className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-[15px] bg-white p-6 text-[#1B3D3C] shadow-xl backdrop:bg-black/40">
              <h3 id="programme-dialog-title" className="font-avenir text-xl font-bold">{displayedProgramme.title}</h3>
              <p className="mt-2">{[formatProgrammeDate(displayedProgramme.date), displayedProgramme.location, displayedProgramme.format].filter(Boolean).join(" · ")}</p>
              {displayedProgramme.description && <p className="mt-3 whitespace-pre-line">{displayedProgramme.description}</p>}
              {displayedProgramme.audience && <p className="mt-3">For: {displayedProgramme.audience}</p>}
              {displayedProgramme.bookingUrl && <a className="mt-4 inline-block font-bold underline" href={displayedProgramme.bookingUrl}>Book Your Seat →</a>}
              <form method="dialog" className="mt-4">
                <button className="rounded-[7px] bg-[#FEBC5A] px-4 py-2 font-bold">Close</button>
              </form>
            </dialog>
            </> : (
              <p role="status" className="font-nunito-sans text-[#5B5B5B]">
                {unavailable ? "The programme calendar is temporarily unavailable." :
                  selectedDate ? "No programmes scheduled for this date." : "No programmes scheduled this month."}
              </p>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}
