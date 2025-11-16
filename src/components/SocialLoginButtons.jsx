import React from 'react';
import { FaFacebook } from 'react-icons/fa';
import { FcGoogle } from "react-icons/fc";

const SocialLoginButtons = ({ onGoogleSignIn, onFacebookSignIn, isLoading }) => {
  return (
    <div className="w-full">
    <div className="grid grid-cols-2 gap-2">
      <div>
        <button
          type="button"
          onClick={onGoogleSignIn}
          disabled={isLoading}
          style={{borderRadius:'40px'}}
          className="w-full py-2 flex items-center justify-center border border-gray-300 rounded-full text-sm font-medium hover:bg-[#00B4E5] hover:text-white"
        >
          <FcGoogle className="mr-2 text-[#DB4437]" />
          Google
        </button>
      </div>
      <div>
        <button
          type="button"
          onClick={onFacebookSignIn}
          disabled={isLoading}
          style={{borderRadius:'40px'}}
          className="w-full py-2 flex items-center justify-center border border-gray-300 rounded-full text-sm font-medium text-blue-600 hover:bg-[#00B4E5] hover:text-white"
        >
          <FaFacebook className="mr-2 text-[#4267B2]" />
          Facebook
        </button>
      </div>
    </div>
  </div>
  
  );
};

export default SocialLoginButtons;