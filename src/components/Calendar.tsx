"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { sampleEvents, EventType } from "@/data/events";
import Link from "next/link";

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
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Calendar Content */}
      <section className="py-16 px-6 md:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Calendar Section */}
            <div className="lg:col-span-2">
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                {/* Calendar Header */}
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                    {monthNames[currentDate.getMonth()]}{" "}
                    {currentDate.getFullYear()}
                  </h2>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={goToPreviousMonth}
                      className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                    </button>
                    <button
                      onClick={goToNextMonth}
                      className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"
                    >
                      <ChevronRight className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                    </button>
                  </div>
                </div>

                {/* Day Names Header */}
                <div className="grid grid-cols-7 gap-1 mb-2">
                  {dayNames.map((day) => (
                    <div
                      key={day}
                      className="p-3 text-center text-sm font-medium text-gray-500 dark:text-gray-400"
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
                        relative p-3 min-h-[80px] border border-gray-100 dark:border-gray-700 transition-colors cursor-pointer
                        ${
                          day.isCurrentMonth
                            ? isSelected
                              ? "bg-blue-100 dark:bg-blue-900/30 border-blue-300 dark:border-blue-600"
                              : "hover:bg-gray-50 dark:hover:bg-gray-700"
                            : "text-gray-300 dark:text-gray-600"
                        }
                        ${
                          !day.isCurrentMonth
                            ? "bg-gray-50 dark:bg-gray-800/50"
                            : "bg-white dark:bg-gray-800"
                        }
                      `}
                      >
                        <span
                          className={`text-sm font-medium ${
                            day.isCurrentMonth
                              ? "text-gray-900 dark:text-gray-100"
                              : "text-gray-400 dark:text-gray-600"
                          }`}
                        >
                          {day.date}
                        </span>

                        {/* Event Indicators */}
                        <div className="absolute bottom-1 left-1 right-1 flex flex-wrap gap-1">
                          {dayEvents.slice(0, 3).map((event) => {
                            const dotColorMap: Record<string, string> = {
                              urgent: "bg-red-500",
                              warning: "bg-orange-500",
                              event: "bg-green-500",
                            };
                            const dotColor = dotColorMap[event.type] ?? "";
                            return (
                              <div
                                key={event.id}
                                className={`
                                w-2 h-2 rounded-full ${dotColor}
                              `}
                              />
                            );
                          })}
                          {dayEvents.length > 3 && (
                            <div className="w-2 h-2 rounded-full bg-gray-400" />
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Events Sidebar */}
            <div className="space-y-6">
              {/* Filter Buttons */}
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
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
                        ? "bg-gray-900 dark:bg-gray-700 text-white"
                        : "bg-gray-100 dark:bg-gray-700/50 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-600"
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
                        : "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 hover:bg-red-200 dark:hover:bg-red-900/50"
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
                        : "bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 hover:bg-orange-200 dark:hover:bg-orange-900/50"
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
                        : "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 hover:bg-green-200 dark:hover:bg-green-900/50"
                    }
                  `}
                  >
                    Event
                  </button>
                </div>
              </div>

              {/* Events List */}
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                    Notice board
                  </h3>
                </div>

                {/* Date Filter Indicator */}
                {selectedDate && (
                  <div className="mb-4 p-3 bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-700 rounded-lg">
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-blue-800 dark:text-blue-200 font-medium">
                        Showing events for:{" "}
                        {new Date(selectedDate).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </p>
                      <button
                        onClick={() => setSelectedDate(null)}
                        className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 text-sm underline"
                      >
                        Clear
                      </button>
                    </div>
                  </div>
                )}

                {/* Events List with Fixed Height */}
                <div className="h-full overflow-y-auto space-y-3 pr-2">
                  {filteredEvents.length > 0 ? (
                    filteredEvents.map((event) => (
                      <Link
                        key={event.id}
                        href={`/event/${event.id}`}
                        className={`
                        block p-3 rounded-lg border-l-4 transition-all hover:shadow-md cursor-pointer
                        ${
                          event.type === "urgent"
                            ? "bg-red-50 dark:bg-red-900/20 border-red-500 hover:bg-red-100 dark:hover:bg-red-900/30"
                            : ""
                        }
                        ${
                          event.type === "warning"
                            ? "bg-orange-50 dark:bg-orange-900/20 border-orange-500 hover:bg-orange-100 dark:hover:bg-orange-900/30"
                            : ""
                        }
                        ${
                          event.type === "event"
                            ? "bg-green-50 dark:bg-green-900/20 border-green-500 hover:bg-green-100 dark:hover:bg-green-900/30"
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
                            <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                              {event.title}
                            </p>
                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                              {new Date(event.date).toLocaleDateString("bn-BD")}
                            </p>
                          </div>
                        </div>
                      </Link>
                    ))
                  ) : (
                    <p className="text-gray-500 dark:text-gray-400 text-sm text-center py-4">
                      No events found for the selected filter.
                    </p>
                  )}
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
