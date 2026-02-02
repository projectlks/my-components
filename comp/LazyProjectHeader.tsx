"use client";

import dynamic from "next/dynamic";
import LazyRender from "./LazyRender";

// Dynamic import of ProjectHeader (JS bundle လျှော့)
const ProjectHeader = dynamic(() => import("./ProjectHeader"), { 
  ssr: false 
});

type Props = {
  title: string;
  link: string;
  view: React.ReactNode;
  code: React.ReactNode;
};

export default function LazyProjectHeader(props: Props) {
  return (
    <LazyRender>
      <ProjectHeader {...props} />
    </LazyRender>
  );
}
