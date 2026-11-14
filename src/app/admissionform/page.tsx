"use client";

import React, { useState } from "react";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { User, Users, MapPin, CheckCircle, ArrowUpRight } from "lucide-react";
import { FormData } from "@/types/admissionform";

type StepIndicatorProps = {
  currentStep: number;
  step: number;
  label: string;
  icon: React.ReactNode;
};

function StepIndicator({ currentStep, step, label, icon }: StepIndicatorProps) {
  return (
    <div className="flex flex-col items-center flex-1">
      <div
        className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
          currentStep === step
            ? "bg-custom-green-light text-white scale-110"
            : currentStep > step
            ? "bg-gray-400 dark:bg-gray-600 text-white"
            : "bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400"
        }`}
      >
        {icon}
      </div>
      <p
        className={`text-xs mt-2 font-medium ${
          currentStep === step
            ? "text-custom-green-light dark:text-custom-green-light"
            : "text-gray-500 dark:text-gray-400"
        }`}
      >
        {label}
      </p>
    </div>
  );
}

const AdmissionFormPage = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    studentNameBangla: "",
    studentNameEnglish: "",
    studentClass: "",
    studentDateOfBirth: "",
    studentGender: "",
    studentNationality: "",
    studentNationalityEnglish: "",
    studentReligion: "",
    studentResidentialType: "",
    fatherNameBangla: "",
    fatherNameEnglish: "",
    fatherOccupation: "",
    fatherOccupationArea: "",
    fatherMobile: "",
    fatherNationalId: "",
    motherNameBangla: "",
    motherNameEnglish: "",
    motherOccupation: "",
    motherOccupationArea: "",
    motherMobile: "",
    motherNationalId: "",
    presentVillageRoad: "",
    presentPostOffice: "",
    presentUpazilaThana: "",
    presentDistrict: "",
    sameAsPresentAddress: false,
    permanentVillageRoad: "",
    permanentPostOffice: "",
    permanentUpazilaThana: "",
    permanentDistrict: "",
  });

  const breadcrumbItems = [
    { label: "হোম", href: "/" },
    { label: "ভর্তি ফর্ম", isActive: true },
  ];

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setFormData((prev) => {
      const newData = { ...prev, [name]: checked };
      if (name === "sameAsPresentAddress" && checked) {
        newData.permanentVillageRoad = prev.presentVillageRoad;
        newData.permanentPostOffice = prev.presentPostOffice;
        newData.permanentUpazilaThana = prev.presentUpazilaThana;
        newData.permanentDistrict = prev.presentDistrict;
      }
      return newData;
    });
  };

  const handleNext = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form Data:", formData);
    // Handle form submission
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-900">
      <Breadcrumb items={breadcrumbItems} />
      <div className="container mx-auto px-4 py-8">
        {/* Page Title */}
        <div className="text-center mb-12 mt-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-custom-green-light to-custom-green-dark bg-clip-text text-transparent">
            Admission Form
          </h1>
        </div>

        {/* Step Indicator */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-between relative">
            <div className="absolute top-6 left-0 right-0 h-0.5 bg-gray-200 dark:bg-gray-700 -z-10"></div>
            <div
              className="absolute top-6 left-0 h-0.5 bg-custom-green-light transition-all duration-300 -z-10"
              style={{ width: `${((currentStep - 1) / 2) * 100}%` }}
            ></div>
            <StepIndicator
              currentStep={currentStep}
              step={1}
              label="Student information"
              icon={<User className="w-6 h-6" />}
            />
            <StepIndicator
              currentStep={currentStep}
              step={2}
              label="Parents"
              icon={<Users className="w-6 h-6" />}
            />
            <StepIndicator
              currentStep={currentStep}
              step={3}
              label="Adress"
              icon={<MapPin className="w-6 h-6" />}
            />
          </div>
        </div>

        {/* Form */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-8 md:p-12">
            <form onSubmit={handleSubmit}>
              {/* Step 1: Student Information */}
              {currentStep === 1 && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-8">
                    অভিভাবকের তথ্য
                  </h2>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        শিক্ষার নাম (বাংলায়)
                      </label>
                      <input
                        type="text"
                        name="studentNameBangla"
                        value={formData.studentNameBangla}
                        onChange={handleInputChange}
                        placeholder="লিখুন"
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-1 focus:ring-custom-green-light focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        শিক্ষার নাম (ইংরেজিতে)
                      </label>
                      <input
                        type="text"
                        name="studentNameEnglish"
                        value={formData.studentNameEnglish}
                        onChange={handleInputChange}
                        placeholder="লিখুন"
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-custom-green-light focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        শেণা
                      </label>
                      <input
                        type="text"
                        name="studentClass"
                        value={formData.studentClass}
                        onChange={handleInputChange}
                        placeholder="লিখুন"
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-custom-green-light focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        জার্মিক আয়ুম
                      </label>
                      <input
                        type="text"
                        name="studentDateOfBirth"
                        value={formData.studentDateOfBirth}
                        onChange={handleInputChange}
                        placeholder="লিখুন"
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-custom-green-light focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        মাতার নাম
                      </label>
                      <input
                        type="text"
                        name="studentGender"
                        value={formData.studentGender}
                        onChange={handleInputChange}
                        placeholder="লিখুন"
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-custom-green-light focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        আই-বোলের সংখ্যা
                      </label>
                      <select
                        name="studentResidentialType"
                        value={formData.studentResidentialType}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-custom-green-light focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
                        required
                      >
                        <option value="">নির্বাচন করুন</option>
                        <option value="residential">আবাসিক</option>
                        <option value="non-residential">অনাবাসিক</option>
                        <option value="daycare">ডে-কেয়ার</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        শেণা
                      </label>
                      <input
                        type="text"
                        name="studentNationality"
                        value={formData.studentNationality}
                        onChange={handleInputChange}
                        placeholder="লিখুন"
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-custom-green-light focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500"
                        required
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Parents Information */}
              {currentStep === 2 && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-8">
                    অভিভাবকের তথ্য
                  </h2>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        পিতার নাম (বাংলায়)
                      </label>
                      <input
                        type="text"
                        name="fatherNameBangla"
                        value={formData.fatherNameBangla}
                        onChange={handleInputChange}
                        placeholder="লিখুন"
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-custom-green-light focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        পিতার নাম (ইংরেজিতে)
                      </label>
                      <input
                        type="text"
                        name="fatherNameEnglish"
                        value={formData.fatherNameEnglish}
                        onChange={handleInputChange}
                        placeholder="লিখুন"
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-custom-green-light focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        শেণা
                      </label>
                      <input
                        type="text"
                        name="fatherOccupation"
                        value={formData.fatherOccupation}
                        onChange={handleInputChange}
                        placeholder="লিখুন"
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-custom-green-light focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        জার্মিক আয়ুম
                      </label>
                      <input
                        type="text"
                        name="fatherOccupationArea"
                        value={formData.fatherOccupationArea}
                        onChange={handleInputChange}
                        placeholder="লিখুন"
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-custom-green-light focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        মাতার নাম
                      </label>
                      <input
                        type="text"
                        name="fatherMobile"
                        value={formData.fatherMobile}
                        onChange={handleInputChange}
                        placeholder="লিখুন"
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-custom-green-light focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        উপজেলা/ খালা
                      </label>
                      <input
                        type="text"
                        name="fatherNationalId"
                        value={formData.fatherNationalId}
                        onChange={handleInputChange}
                        placeholder="লিখুন"
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-custom-green-light focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500"
                        required
                      />
                    </div>
                  </div>

                  <div className="mt-8 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg flex items-start gap-3">
                    <input type="checkbox" id="sameAsAbove" className="mt-1" />
                    <label
                      htmlFor="sameAsAbove"
                      className="text-sm text-gray-700 dark:text-gray-300"
                    >
                      বর্তমান ঠিকানার সমান
                    </label>
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mt-8 mb-6">
                    স্থায়ী ঠিকানা
                  </h3>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        স্থায়ী ঠিকানা: গ্রাম / সড়কা
                      </label>
                      <input
                        type="text"
                        name="motherNameBangla"
                        value={formData.motherNameBangla}
                        onChange={handleInputChange}
                        placeholder="লিখুন"
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-custom-green-light focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        আকশুম
                      </label>
                      <input
                        type="text"
                        name="motherNameEnglish"
                        value={formData.motherNameEnglish}
                        onChange={handleInputChange}
                        placeholder="লিখুন"
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-custom-green-light focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        উপজেলা/ খালা
                      </label>
                      <input
                        type="text"
                        name="motherOccupation"
                        value={formData.motherOccupation}
                        onChange={handleInputChange}
                        placeholder="লিখুন"
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-custom-green-light focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        জেলা
                      </label>
                      <select
                        name="motherOccupationArea"
                        value={formData.motherOccupationArea}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-custom-green-light focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
                        required
                      >
                        <option value="">নির্বাচন করুন</option>
                        <option value="dhaka">ঢাকা</option>
                        <option value="chittagong">চট্টগ্রাম</option>
                        <option value="rajshahi">রাজশাহী</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Address */}
              {currentStep === 3 && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-8">
                    বর্তমান ঠিকানা
                  </h2>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        বর্তমান ঠিকানা: গ্রাম / সড়কা
                      </label>
                      <input
                        type="text"
                        name="presentVillageRoad"
                        value={formData.presentVillageRoad}
                        onChange={handleInputChange}
                        placeholder="লিখুন"
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-custom-green-light focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        আকশুম
                      </label>
                      <input
                        type="text"
                        name="presentPostOffice"
                        value={formData.presentPostOffice}
                        onChange={handleInputChange}
                        placeholder="লিখুন"
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-custom-green-light focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        উপজেলা/ খালা
                      </label>
                      <input
                        type="text"
                        name="presentUpazilaThana"
                        value={formData.presentUpazilaThana}
                        onChange={handleInputChange}
                        placeholder="লিখুন"
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-custom-green-light focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        জেলা
                      </label>
                      <input
                        type="text"
                        name="presentDistrict"
                        value={formData.presentDistrict}
                        onChange={handleInputChange}
                        placeholder="লিখুন"
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-custom-green-light focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500"
                        required
                      />
                    </div>
                  </div>

                  <div className="mt-8 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg flex items-start gap-3">
                    <input
                      type="checkbox"
                      id="sameAsPresentAddress"
                      name="sameAsPresentAddress"
                      checked={formData.sameAsPresentAddress}
                      onChange={handleCheckboxChange}
                      className="mt-1"
                    />
                    <label
                      htmlFor="sameAsPresentAddress"
                      className="text-sm text-gray-700 dark:text-gray-300"
                    >
                      বর্তমান ঠিকানার সমান
                    </label>
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mt-8 mb-6">
                    স্থায়ী ঠিকানা
                  </h3>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        স্থায়ী ঠিকানা: গ্রাম / সড়কা
                      </label>
                      <input
                        type="text"
                        name="permanentVillageRoad"
                        value={formData.permanentVillageRoad}
                        onChange={handleInputChange}
                        placeholder="লিখুন"
                        disabled={formData.sameAsPresentAddress}
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-custom-green-light focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 disabled:bg-gray-100 dark:disabled:bg-gray-700"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        আকশুম
                      </label>
                      <input
                        type="text"
                        name="permanentPostOffice"
                        value={formData.permanentPostOffice}
                        onChange={handleInputChange}
                        placeholder="লিখুন"
                        disabled={formData.sameAsPresentAddress}
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-custom-green-light focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 disabled:bg-gray-100 dark:disabled:bg-gray-700"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        উপজেলা/ খালা
                      </label>
                      <input
                        type="text"
                        name="permanentUpazilaThana"
                        value={formData.permanentUpazilaThana}
                        onChange={handleInputChange}
                        placeholder="লিখুন"
                        disabled={formData.sameAsPresentAddress}
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-custom-green-light focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 disabled:bg-gray-100 dark:disabled:bg-gray-700"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        জেলা
                      </label>
                      <select
                        name="permanentDistrict"
                        value={formData.permanentDistrict}
                        onChange={handleInputChange}
                        disabled={formData.sameAsPresentAddress}
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-custom-green-light focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 disabled:bg-gray-100 dark:disabled:bg-gray-700"
                        required
                      >
                        <option value="">নির্বাচন করুন</option>
                        <option value="dhaka">ঢাকা</option>
                        <option value="chittagong">চট্টগ্রাম</option>
                        <option value="rajshahi">রাজশাহী</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex justify-between mt-12">
                {currentStep > 1 && (
                  <button
                    type="button"
                    onClick={handlePrevious}
                    className="px-8 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-full font-semibold hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                  >
                    Previous
                  </button>
                )}
                {currentStep < 3 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="ml-auto px-8 py-3 bg-custom-green-light hover:bg-custom-green-dark text-white rounded-full transition-colors flex items-center gap-2 font-semibold"
                  >
                    Next
                    <span className="bg-white rounded-full p-1 ml-2">
                      <ArrowUpRight className="h-4 w-4 md:h-4 md:w-4 text-custom-green-dark" />
                    </span>
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="ml-auto px-8 py-3 bg-custom-green-light hover:bg-custom-green-dark text-white rounded-lg transition-colors flex items-center gap-2"
                  >
                    Submit
                    <CheckCircle className="w-5 h-5" />
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdmissionFormPage;
