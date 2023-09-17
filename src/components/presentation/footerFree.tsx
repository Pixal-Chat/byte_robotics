
import { Typography } from "@material-tailwind/react";

const YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="relative z-50 bg-white px-8 pt-12 pb-6">
      <div className="container mx-auto">
        <div className="flex flex-wrap">
          <div className="w-full md:w-4/12">
            <Typography
              variant="h4"
              className="mb-2 !font-semibold !text-primary"
            >
              Byte Robotics
            </Typography>
            <Typography className="text-md mt-0 mb-2 font-normal !text-gray-600">
              Unleash The Future, One Byte At A Time.
            </Typography>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
