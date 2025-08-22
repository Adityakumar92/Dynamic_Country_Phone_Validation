import React, { useState } from "react";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import { parsePhoneNumberFromString } from "libphonenumber-js";

export default function PhoneForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    country: "",
    countryCode: "",
    nationalNumber: ""
  });

  const handlePhoneChange = (value, countryData) => {
    const phoneNumber = parsePhoneNumberFromString("+" + value);

    setFormData({
      ...formData,
      phone: "+" + value,
      country: countryData?.name || "",
      countryCode: phoneNumber?.countryCallingCode || "",
      nationalNumber: phoneNumber?.nationalNumber || ""
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("✅ Form Data:", formData);
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 p-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md border border-gray-200"
      >
        <h2 className="text-3xl font-bold text-center text-[#305361] mb-8">
          Contact Form
        </h2>

        {/* Name */}
        <div className="mb-5">
          <label className="font-medium block mb-2 text-gray-700">Name</label>
          <input
            type="text"
            placeholder="John Doe"
            value={formData.name}
            onChange={(e) =>
              setFormData({ ...formData, name: e.target.value })
            }
            className="border border-gray-300 w-full rounded-lg px-4 py-3 
                       focus:outline-none focus:ring-2 focus:ring-[#305361] 
                       focus:border-[#305361] transition-all text-gray-700"
            required
          />
        </div>

        {/* Email */}
        <div className="mb-5">
          <label className="font-medium block mb-2 text-gray-700">Email</label>
          <input
            type="email"
            placeholder="you@example.com"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            className="border border-gray-300 w-full rounded-lg px-4 py-3 
                       focus:outline-none focus:ring-2 focus:ring-[#305361] 
                       focus:border-[#305361] transition-all text-gray-700"
            required
          />
        </div>

        {/* Phone */}
        <div className="mb-5">
          <label className="font-medium block mb-2 text-gray-700">Phone</label>
          <PhoneInput
            country={"in"}
            value={formData.phone}
            onChange={handlePhoneChange}
            inputClass="!w-full !h-12 !pl-14 !pr-4 !rounded-lg !border !border-gray-300 focus:!border-[#305361] focus:!ring-2 focus:!ring-[#305361] !text-gray-700"
            buttonClass="!rounded-l-lg !border !border-gray-300 bg-gray-50"
            dropdownClass="!rounded-lg !shadow-lg"
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-[#305361] hover:bg-[#21414d] text-white 
                     rounded-lg px-4 py-3 font-semibold transition-all 
                     duration-300 shadow-md hover:shadow-lg"
        >
          Submit
        </button>
      </form>
    </div>
  );
}
