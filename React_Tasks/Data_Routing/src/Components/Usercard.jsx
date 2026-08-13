import React from "react";
import { Mail, Phone, MapPin, User } from "lucide-react";

const UserCard = ({ user }) => {
  return (
    <div className="max-w-sm rounded-2xl border border-gray-200 bg-white p-6 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
      {/* Avatar */}
      <div className="flex justify-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-cyan-500 text-3xl font-bold uppercase text-white">
          {user.name.firstname[0]}
          {user.name.lastname[0]}
        </div>
      </div>

      {/* Name */}
      <div className="mt-4 text-center">
        <h2 className="text-2xl font-bold capitalize text-gray-800">
          {user.name.firstname} {user.name.lastname}
        </h2>
        <p className="mt-1 text-gray-500">@{user.username}</p>
      </div>

      {/* Details */}
      <div className="mt-6 space-y-4">
        <div className="flex items-center gap-3">
          <Mail className="h-5 w-5 text-cyan-500" />
          <span className="text-gray-700">{user.email}</span>
        </div>

        <div className="flex items-center gap-3">
          <Phone className="h-5 w-5 text-cyan-500" />
          <span className="text-gray-700">{user.phone}</span>
        </div>

        <div className="flex items-start gap-3">
          <MapPin className="mt-1 h-5 w-5 text-cyan-500" />
          <span className="text-gray-700">
            {user.address.number}, {user.address.street},
            <br />
            {user.address.city} - {user.address.zipcode}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <User className="h-5 w-5 text-cyan-500" />
          <span className="text-gray-700">
            ID: {user.id}
          </span>
        </div>
      </div>

      {/* Button */}
      <button className="mt-6 w-full rounded-lg bg-cyan-500 py-3 font-semibold text-white transition hover:bg-cyan-600">
        View Profile
      </button>
    </div>
  );
};

export default UserCard;