import { Button, Card, CardBody, Typography } from "@material-tailwind/react";
import { StarIcon } from "@heroicons/react/24/solid";

export function AstroSection() {
  return (
    <section className="py-8 px-8 lg:py-20">
      <div className="container mx-auto">
        <Card
          color="blue"
          shadow={false}
          className="flex-col-reverse overflow-hidden rounded-3xl md:flex-row md:gap-8"
        >
          <CardBody className="md:py-20 md:px-14 md:w-7/12">
            <Typography color="white" className="font-bold">
              Byte Robotics
            </Typography>
            <Typography
              variant="h2"
              color="white"
              className="mb-5 font-normal"
            >
              We need support!
            </Typography>
            <Typography variant="lead" color="white">
              Byte Robotics has started taking in people who are intrested to help us with the informative newsletter we provide and in the marketing and management department too. We would some people who are intrested to help us out! Please contact us at manish.yella@byterobotics.tech or at saisuhas.mandava@byterobotics.tech.
            </Typography>
          </CardBody>
          <div className="relative grid h-96 place-items-center md:h-auto md:w-5/12">
 
          </div>
        </Card>
      </div>
    </section>
  );
}

export default AstroSection;
