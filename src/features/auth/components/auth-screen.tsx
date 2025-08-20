"use client";

import { useState } from "react";
import { SignInFlow } from "../types";
import { SignInCard } from "./sign-in-card";
import { SignUpCard } from "./sign-up-card";

export const AuthScreen = () => {
  const [state, setState] = useState<SignInFlow>("signIn");
  console.log("AuthScreen : User is authenticated.");
  return (
    <div className="min-h-screen w-full flex">
      
      <div className="w-[40%] bg-white flex items-center justify-center">
        
        <img src="/logo.svg" alt="Syncio" className="max-w-[80%]" />
      </div>

      
      <div className="flex-1 flex items-center justify-center bg-gradient-to-br from-[#5C3B58] to-[#3B2E5C] px-4">
        <div className="w-full max-w-[420px] min-h-[640px] p-6">
          {state === "signIn" ? (
            <SignInCard setState={setState} />
          ) : (
            <SignUpCard setState={setState} />
          )}
        </div>
      </div>
    </div>
  );
};
