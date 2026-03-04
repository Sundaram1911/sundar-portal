"use client";
import { AuthBanner } from "@solidstarters/solid-core-ui";
import Link from "next/link";
import React from "react";

const Page = () => {
  return (
    <div className="wrapper">
      <div className="col-10 col-lg-6">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div>
              <h1>Sign in to Radix Solutions</h1>
              <Link href="/auth/register">Continue with Email</Link>
              <p>
                By creating an account you agree with our Terms of
                Service, Privacy Policy
              </p>
              <p>
                Already have an account? <a>Sign in</a>
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="col-10 col-lg-6" style={{ backgroundColor: "blue" }}>
        <AuthBanner></AuthBanner>
      </div>
    </div>
  );
};

export default Page;
