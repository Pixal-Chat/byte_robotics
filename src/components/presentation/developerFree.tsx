import React from "react";
import {
  Typography,
} from "@material-tailwind/react";
import ThemeProvider from "../theme-provider";

export function DevPresentation() {
 
  return (
    <ThemeProvider>
      <div className="h-full w-screen place-items-center bg-white py-20">
        <div className="container mx-auto grid items-center relative lg:grid-cols-2">
          <div className="mb-8">
            <Typography
              color="blue"
              className="flex items-center font-bold text-lg mb-5"
            >
              Byte Robotics
            </Typography>

            <Typography
              variant="h2"
              color="blue-gray"
              className="mb-4 leading-tight"
            >
              Bringing The Future Into The Present
            </Typography>
            <Typography color="blue-gray" className="lg:pr-32">
              We build highly intelligent robots and other AI Projects so that you can lead an easier life. These robots are developed by us from the scratch which make every part of the journey very important.
            </Typography>
          </div>
        </div>
      </div>
    </ThemeProvider>
  );
}

export default DevPresentation;
