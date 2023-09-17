import {
  Card,
  CardHeader,
  CardBody,
  Typography,
  Button,
} from "@material-tailwind/react";
import ThemeProvider from "../theme-provider";
import { color } from "@material-tailwind/react/types/components/chip";
import { ArrowUpRightIcon } from "@heroicons/react/24/outline";

interface BlogPostCardPropsType {
  title: string;
  desc: string;
  date: string;
}

function BlogPostCard({
  title,
  desc,
}: BlogPostCardPropsType) {
  return (
    <Card color="transparent" shadow={false}>
      <CardBody className="p-0">
          <div className="col-span-5">
            <Typography variant="h4" className="normal-case">
              {title}
            </Typography>
          </div>
        <Typography color="gray" className="mb-6 font-normal">
          {desc}
        </Typography>
      </CardBody>
    </Card>
  );
}

const posts = [
  {
    title: "E Falcon X1",
    desc: "Designed to reintroduce the FPV Racing Feel, in the real world.",
  },
  {
    title: "Bionic Arm",
    desc: "It's designed to help the people who are handicapped with an arm.",
  },
  {
    title: "E Falcon Z1",
    desc: "The Bigger. The Better. The Stronger. Version of E Falcon X1",
  },
];

export function BlogSectionThree() {
  return (
    <ThemeProvider>
      <section id="examplePages">
        <div className="container mx-auto px-8 py-10">
          <div className="mb-16 text-left">
            <Typography color="blue" className="mb-2 text-lg font-semibold">
              Byte Robotics
            </Typography>
            <Typography variant="h2" color="blue-gray mb-4">
              Our Projects
            </Typography>
            <Typography color="blue-gray">
              You can find our projects here and if you are intrested in any of them feel free to contact us.
            </Typography>
          </div>

          <div className="grid grid-cols-1 items-start gap-y-16 gap-x-8 md:grid-cols-2 lg:grid-cols-3">
            {posts.map(({ date, title, desc }: any) => (
              <BlogPostCard
                key={title}
                date={date}
                title={title}
                desc={desc}
              />
            ))}
          </div>
        </div>
      </section>
    </ThemeProvider>
  );
}

export default BlogSectionThree;
