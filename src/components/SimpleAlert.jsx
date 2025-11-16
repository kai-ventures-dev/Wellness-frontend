import React from "react";

const SimpleAlert = ({ message, onSignup, onLogin, onClose }) => {
  return (
    <div className="fixed bottom-5 right-5 bg-white rounded-lg shadow-lg p-4 max-w-sm">
      <p className="text-gray-800 mb-3">{message}</p>
      <div className="flex gap-2">
        <button
          onClick={onSignup}
          className="bg-[#00B9ED] text-white px-3 py-1 rounded text-sm"
        >
          Sign Up
        </button>
        <button
          onClick={onLogin}
          className="bg-gray-200 text-gray-800 px-3 py-1 rounded text-sm"
        >
          Login
        </button>
        <button onClick={onClose} className="text-gray-500 text-sm">
          Close
        </button>
      </div>
    </div>
  );
};

export default SimpleAlert;
