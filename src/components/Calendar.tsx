"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { sampleEvents, EventType } from "@/data/events";

interface CalendarProps {
  events?: EventType[];
}

const Calendar = ({ events = sampleEvents }: CalendarProps) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedFilter, setSelectedFilter] = useState<
    "all" | "urgent" | "warning" | "event"
  >("all");
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  // Get first day of month and days in month
  const firstDay = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth(),
    1
  );
  const lastDay = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth() + 1,
    0
  );
  const startingDayOfWeek = firstDay.getDay();
  const daysInMonth = lastDay.getDate();

  // Generate calendar days
  const calendarDays = [];

  // Previous month's trailing days
  const prevMonth = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth() - 1,
    0
  );
  const prevMonthDays = prevMonth.getDate();

  for (let i = startingDayOfWeek - 1; i >= 0; i--) {
    calendarDays.push({
      date: prevMonthDays - i,
      isCurrentMonth: false,
      isNextMonth: false,
    });
  }

  // Current month days
  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push({
      date: day,
      isCurrentMonth: true,
      isNextMonth: false,
    });
  }

  // Next month's leading days
  const remainingDays = 42 - calendarDays.length; // 6 rows × 7 days
  for (let day = 1; day <= remainingDays; day++) {
    calendarDays.push({
      date: day,
      isCurrentMonth: false,
      isNextMonth: true,
    });
  }

  // Navigation functions
  const goToPreviousMonth = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() - 1)
    );
    setSelectedDate(null); // Clear selected date when changing months
  };

  const goToNextMonth = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() + 1)
    );
    setSelectedDate(null); // Clear selected date when changing months
  };

  // Handle date click
  const handleDateClick = (day: number, isCurrentMonth: boolean) => {
    if (!isCurrentMonth) return;

    const dateStr = `${currentDate.getFullYear()}-${String(
      currentDate.getMonth() + 1
    ).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

    // Toggle selection - if same date clicked, deselect
    setSelectedDate(selectedDate === dateStr ? null : dateStr);
    setSelectedFilter("all"); // Reset filter when selecting a date
  };

  // Get events for a specific date
  const getEventsForDate = (day: number, isCurrentMonth: boolean) => {
    if (!isCurrentMonth) return [];

    const dateStr = `${currentDate.getFullYear()}-${String(
      currentDate.getMonth() + 1
    ).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    return events.filter((event) => event.date === dateStr);
  };

  // Filter events
  const filteredEvents = events.filter((event) => {
    // First filter by selected date if any
    if (selectedDate && event.date !== selectedDate) {
      return false;
    }

    // Then filter by type if not "all"
    if (selectedFilter === "all") return true;
    return event.type === selectedFilter;
  });

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const dayNames = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Calendar Content */}
      <section className="py-16 px-6 md:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Calendar Section */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl shadow-lg p-6">
                {/* Calendar Header */}
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">
                    {monthNames[currentDate.getMonth()]}{" "}
                    {currentDate.getFullYear()}
                  </h2>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={goToPreviousMonth}
                      className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5 text-gray-600" />
                    </button>
                    <button
                      onClick={goToNextMonth}
                      className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                    >
                      <ChevronRight className="w-5 h-5 text-gray-600" />
                    </button>
                  </div>
                </div>

                {/* Day Names Header */}
                <div className="grid grid-cols-7 gap-1 mb-2">
                  {dayNames.map((day) => (
                    <div
                      key={day}
                      className="p-3 text-center text-sm font-medium text-gray-500"
                    >
                      {day}
                    </div>
                  ))}
                </div>

                {/* Calendar Grid */}
                <div className="grid grid-cols-7 gap-1">
                  {calendarDays.map((day, index) => {
                    const dayEvents = getEventsForDate(
                      day.date,
                      day.isCurrentMonth
                    );

                    const dateStr = day.isCurrentMonth
                      ? `${currentDate.getFullYear()}-${String(
                          currentDate.getMonth() + 1
                        ).padStart(2, "0")}-${String(day.date).padStart(
                          2,
                          "0"
                        )}`
                      : null;

                    const isSelected = selectedDate === dateStr;

                    return (
                      <div
                        key={index}
                        onClick={() =>
                          handleDateClick(day.date, day.isCurrentMonth)
                        }
                        className={`
                        relative p-3 min-h-[80px] border border-gray-100 transition-colors cursor-pointer
                        ${
                          day.isCurrentMonth
                            ? isSelected
                              ? "bg-blue-100 border-blue-300"
                              : "hover:bg-gray-50"
                            : "text-gray-300"
                        }
                        ${!day.isCurrentMonth ? "bg-gray-50" : "bg-white"}
                      `}
                      >
                        <span
                          className={`text-sm font-medium ${
                            day.isCurrentMonth
                              ? "text-gray-900"
                              : "text-gray-400"
                          }`}
                        >
                          {day.date}
                        </span>

                        {/* Event Indicators */}
                        {/* <div className="absolute bottom-1 left-1 right-1 flex flex-wrap gap-1">
                          {dayEvents.slice(0, 3).map((event) => (
                            <div
                              key={event.id}
                              className={`
                              w-2 h-2 rounded-full
                              ${event.type === "urgent" ? "bg-red-500" : ""}
                              ${event.type === "warning" ? "bg-orange-500" : ""}
                              ${event.type === "event" ? "bg-green-500" : ""}
                            `}
                            />
                          ))}
                          {dayEvents.length > 3 && (
                            <div className="w-2 h-2 rounded-full bg-gray-400" />
                          )}
                        </div> */}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Events Sidebar */}
            <div className="space-y-6">
              {/* Filter Buttons */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => {
                      setSelectedFilter("all");
                      setSelectedDate(null);
                    }}
                    className={`
                    px-4 py-2 rounded-full text-sm font-medium transition-colors
                    ${
                      selectedFilter === "all"
                        ? "bg-gray-900 text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }
                  `}
                  >
                    All
                  </button>
                  <button
                    onClick={() => {
                      setSelectedFilter("urgent");
                      setSelectedDate(null);
                    }}
                    className={`
                    px-4 py-2 rounded-full text-sm font-medium transition-colors
                    ${
                      selectedFilter === "urgent"
                        ? "bg-red-500 text-white"
                        : "bg-red-100 text-red-700 hover:bg-red-200"
                    }
                  `}
                  >
                    Urgent
                  </button>
                  <button
                    onClick={() => {
                      setSelectedFilter("warning");
                      setSelectedDate(null);
                    }}
                    className={`
                    px-4 py-2 rounded-full text-sm font-medium transition-colors
                    ${
                      selectedFilter === "warning"
                        ? "bg-orange-500 text-white"
                        : "bg-orange-100 text-orange-700 hover:bg-orange-200"
                    }
                  `}
                  >
                    Warning
                  </button>
                  <button
                    onClick={() => {
                      setSelectedFilter("event");
                      setSelectedDate(null);
                    }}
                    className={`
                    px-4 py-2 rounded-full text-sm font-medium transition-colors
                    ${
                      selectedFilter === "event"
                        ? "bg-green-500 text-white"
                        : "bg-green-100 text-green-700 hover:bg-green-200"
                    }
                  `}
                  >
                    Event
                  </button>
                </div>
              </div>

              {/* Events List */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Notice board
                  </h3>
                  <button className="text-sm text-gray-500 hover:text-gray-700">
                    Expand ⇱
                  </button>
                </div>

                {/* Date Filter Indicator */}
                {selectedDate && (
                  <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-blue-800 font-medium">
                        Showing events for:{" "}
                        {new Date(selectedDate).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </p>
                      <button
                        onClick={() => setSelectedDate(null)}
                        className="text-blue-600 hover:text-blue-800 text-sm underline"
                      >
                        Clear
                      </button>
                    </div>
                  </div>
                )}

                {/* Events List with Fixed Height */}
                {/* <div className="h-115 overflow-y-auto space-y-3 pr-2">
                  {filteredEvents.length > 0 ? (
                    filteredEvents.map((event) => (
                      <div
                        key={event.id}
                        className={`
                        p-3 rounded-lg border-l-4 transition-colors
                        ${
                          event.type === "urgent"
                            ? "bg-red-50 border-red-500"
                            : ""
                        }
                        ${
                          event.type === "warning"
                            ? "bg-orange-50 border-orange-500"
                            : ""
                        }
                        ${
                          event.type === "event"
                            ? "bg-green-50 border-green-500"
                            : ""
                        }
                      `}
                      >
                        <div className="flex items-start gap-3">
                          <div
                            className={`
                            w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold mt-0.5
                            ${event.type === "urgent" ? "bg-red-500" : ""}
                            ${event.type === "warning" ? "bg-orange-500" : ""}
                            ${event.type === "event" ? "bg-green-500" : ""}
                          `}
                          >
                            {event.type === "urgent"
                              ? "⚠"
                              : event.type === "warning"
                              ? "⚠"
                              : "📅"}
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-medium text-gray-900">
                              {event.title}
                            </p>
                            <p className="text-xs text-gray-500 mt-1">
                              {new Date(event.date).toLocaleDateString("bn-BD")}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-gray-500 text-sm text-center py-4">
                      No events found for the selected filter.
                    </p>
                  )}
                </div> */}
                {/* Events List with Fixed Height with skeleton */}
                <div className="h-115 overflow-y-auto space-y-3 pr-2">
                  {/* Always show skeletons */}
                  {Array.from({ length: 6 }).map((_, i) => (
                    <div
                      key={i}
                      className="p-3 rounded-lg border-l-4 border-gray-200 bg-gray-100 animate-pulse"
                    >
                      <div className="flex items-start gap-3">
                        {/* Circle skeleton for icon */}
                        <div className="w-6 h-6 rounded-full bg-gray-300"></div>

                        {/* Text skeletons */}
                        <div className="flex-1 space-y-2">
                          <div className="h-4 bg-gray-300 rounded w-3/4"></div>
                          <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Calendar;
