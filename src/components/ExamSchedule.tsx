import React from "react";
import { examScheduleData, examStartTime } from "@/constants/routine";
import { Calendar, Clock } from "lucide-react";

type ExamScheduleProps = {
  title: string;
};

const ExamSchedule: React.FC<ExamScheduleProps> = ({ title }) => {
  return (
    <div className="w-full">
      {/* Header Section */}
      <div className="text-center mb-8">
        <div className="inline-block">
          <h2 className="text-3xl md:text-4xl font-bold mb-2 font-serif bg-gradient-to-r from-custom-green-light to-custom-green-dark bg-clip-text text-transparent">
            {title}
          </h2>
          <div className="h-1 bg-gradient-to-r from-custom-green-light to-custom-green-dark rounded-full mx-auto w-48"></div>
        </div>
        <div className="mt-6 flex items-center justify-center gap-2 text-lg md:text-xl font-semibold text-gray-700 dark:text-gray-300">
          <Clock className="w-5 h-5 text-custom-green-light" />
          <span>Start of exam: {examStartTime}</span>
        </div>
      </div>

      {/* Table Container with Shadow and Rounded Corners */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl overflow-hidden border border-gray-200 dark:border-gray-700">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            {/* Table Header */}
            <thead>
              <tr className="bg-gradient-to-r from-custom-green-light to-custom-green-dark">
                <th className="border-2 border-white dark:border-gray-700 px-4 py-4 text-center font-bold text-white min-w-[140px]">
                  <div className="flex items-center justify-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>Date & Day</span>
                  </div>
                </th>
                <th className="border-2 border-white dark:border-gray-700 px-4 py-4 text-center font-bold text-white min-w-[120px]">
                  Play
                </th>
                <th className="border-2 border-white dark:border-gray-700 px-4 py-4 text-center font-bold text-white min-w-[120px]">
                  Nursery
                </th>
                <th className="border-2 border-white dark:border-gray-700 px-4 py-4 text-center font-bold text-white min-w-[120px]">
                  One
                </th>
                <th className="border-2 border-white dark:border-gray-700 px-4 py-4 text-center font-bold text-white min-w-[120px]">
                  Two
                </th>
                <th className="border-2 border-white dark:border-gray-700 px-4 py-4 text-center font-bold text-white min-w-[120px]">
                  Three
                </th>
                <th className="border-2 border-white dark:border-gray-700 px-4 py-4 text-center font-bold text-white min-w-[120px]">
                  Four
                </th>
                <th className="border-2 border-white dark:border-gray-700 px-4 py-4 text-center font-bold text-white min-w-[130px]">
                  Five-Seven
                </th>
              </tr>
            </thead>

            {/* Table Body */}
            <tbody>
              {examScheduleData.map((exam, index) => (
                <tr
                  key={index}
                  className={`transition-all duration-200 hover:bg-custom-green-light/5 dark:hover:bg-custom-green-light/10 ${
                    index % 2 === 0
                      ? "bg-gray-50 dark:bg-gray-800/50"
                      : "bg-white dark:bg-gray-800"
                  }`}
                >
                  {/* Date & Day Cell */}
                  <td className="border border-gray-300 dark:border-gray-600 px-4 py-4 text-center">
                    <div className="font-bold text-custom-green-dark dark:text-custom-green-light text-base">
                      {exam.date}
                    </div>
                    <div className="font-semibold text-gray-700 dark:text-gray-300 text-sm mt-1">
                      {exam.day}
                    </div>
                  </td>

                  {/* Subject Cells */}
                  <td className="border border-gray-300 dark:border-gray-600 px-4 py-4 text-center text-gray-800 dark:text-gray-200 whitespace-pre-line font-medium">
                    {exam.play}
                  </td>

                  <td className="border border-gray-300 dark:border-gray-600 px-4 py-4 text-center text-gray-800 dark:text-gray-200 whitespace-pre-line font-medium">
                    {exam.nursery}
                  </td>

                  <td className="border border-gray-300 dark:border-gray-600 px-4 py-4 text-center text-gray-800 dark:text-gray-200 whitespace-pre-line font-medium">
                    {exam.one}
                  </td>

                  <td className="border border-gray-300 dark:border-gray-600 px-4 py-4 text-center text-gray-800 dark:text-gray-200 whitespace-pre-line font-medium">
                    {exam.two}
                  </td>

                  <td className="border border-gray-300 dark:border-gray-600 px-4 py-4 text-center text-gray-800 dark:text-gray-200 whitespace-pre-line font-medium">
                    {exam.three}
                  </td>

                  <td className="border border-gray-300 dark:border-gray-600 px-4 py-4 text-center text-gray-800 dark:text-gray-200 whitespace-pre-line font-medium">
                    {exam.four}
                  </td>

                  <td className="border border-gray-300 dark:border-gray-600 px-4 py-4 text-center text-gray-800 dark:text-gray-200 whitespace-pre-line font-medium">
                    {exam.fiveSeven}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Responsive Note */}
        <div className="md:hidden px-4 py-3 bg-custom-green-light/10 dark:bg-custom-green-light/5 border-t border-gray-200 dark:border-gray-700">
          <p className="text-sm text-gray-600 dark:text-gray-400 text-center flex items-center justify-center gap-2">
            <span>👉</span>
            <span>Scroll horizontally to view all columns</span>
          </p>
        </div>
      </div>

      {/* Footer Note */}
      <div className="mt-6 text-center">
        <p className="text-sm text-gray-600 dark:text-gray-400 italic">
          All exams will start at {examStartTime}. Please arrive 15 minutes
          early.
        </p>
      </div>
    </div>
  );
};

export default ExamSchedule;
