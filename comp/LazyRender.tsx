"use client";

import { useInView } from "react-intersection-observer";
import ProjectHeaderSkeleton from "./ProjectHeaderSkeleton";

type Props = {
    children: React.ReactNode;
};

export default function LazyRender({ children }: Props) {
    const { ref, inView } = useInView({
        triggerOnce: true,
        rootMargin: "300px", // နည်းနည်းကြို load
    });

    return (
        <div ref={ref}>
            {inView ? children : <ProjectHeaderSkeleton />}
        </div>
    );
}
