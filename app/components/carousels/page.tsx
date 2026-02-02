"use client";

import { blogPostCarousel } from "@/code/carousels/blog-post";
import SwipeCarousel from "@/comp/carousels/SwipeCarousel";
import CodeBlock from "@/comp/CodeBlock";
import LazyRender from "@/comp/LazyRender";
import ProjectHeader from "@/comp/ProjectHeader";
import ProjectsSlider from "@/comp/ProjectSlider";
import SectionHeader from "@/comp/SectionHeader";
import { BASE_URL } from "@/libs/env";

export default function Page() {


  const headers = Array(20).fill({
    title: "Blog Post Carousel",
    view: <SwipeCarousel />,
    code: <CodeBlock code={blogPostCarousel} language="tsx" />
  });

  return (
    <>
      {/* Header */}



      <SectionHeader
        parentLabel="Components"
        parentHref="/components"
        currentLabel="Carousels"
        title="Carousels"
      />


      {/* Content */}
      <div className="px-3 py-4 md:px-4 md:py-4 flex flex-col space-y-8 md:space-y-12">


        {headers.map((item, idx) => (
          <div key={idx}>
            <ProjectHeader {...item} />
          </div>
        ))}


        {/* <ProjectHeader
          title="Blog Post Carousel"
          link={`${BASE_URL}/components/carousels`}
          view={<SwipeCarousel />}
          code={<CodeBlock code={blogPostCarousel} language="tsx" />}
        /> */}


        {/* <ProjectHeader
          title="Blog Post Carousel"
          link={`${BASE_URL}/components/carousels`}
          view={<HorizontalScrollCarousel />}
          code={<CodeBlock code={blogPostCarousel} language="tsx" />}
        /> */}
      </div>
    </>
  );
}
