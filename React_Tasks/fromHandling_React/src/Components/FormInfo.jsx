import React from "react";

const FormInfo = ({ name, email, phone, password, dob, gender }) => {
  return (
    <div className="mt-6 p-4 rounded-lg absolute top-10 right-4 bg-white/10 text-white">
      <h2 className="text-xl font-semibold mb-3">Form Data</h2>

      <p><strong>Name:</strong> {name}</p>
      <p><strong>Email:</strong> {email}</p>
      <p><strong>Phone:</strong> {phone}</p>
      <p><strong>Password:</strong> {password}</p>
      <p><strong>DOB:</strong> {dob}</p>
      <p><strong>Gender:</strong> {gender}</p>
    </div>
  );
};

export default FormInfo;