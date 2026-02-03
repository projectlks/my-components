import React from "react";

export const processItems = [
  {
    id: "01",
    icon: "b",
    title: "blueprint",
    text: "Mapping out your digital presence strategy based on brand objectives and market opportunities.",
  },
  {
    id: "02",
    icon: "i",
    title: "identity",
    text: "Defining the visual and experiential elements that will make your digital presence distinctive.",
  },
  {
    id: "03",
    icon: "p",
    title: "platform",
    text: "Building the digital foundation that will host and amplify your brand's online presence.",
  },
  {
    id: "04",
    icon: "e",
    title: "engagement",
    text: "Creating interactive elements and content strategies that foster meaningful audience connections.",
  },
  {
    id: "05",
    icon: "m",
    title: "measurement",
    text: "Implementing analytics and tracking to monitor impact and guide continuous improvement.",
  },
  {
    id: "06",
    icon: "e",
    title: "evolution",
    text: "Adapting and growing your digital presence to stay relevant and maintain competitive advantage.",
  },
];

export default function ThoughtfulProcessSection() {
  return (
    <>
      <section className="bg-white dark:bg-gray-950 p-6">
        <div className="container mx-auto">
          {/* Title */}
          <div>
            <h2
              className="
          font-medium uppercase
          text-4xl sm:text-5xl lg:text-7xl xl:text-9xl
          leading-[0.85]
          text-neutral-900 dark:text-neutral-100
        ">
              thoughtfull
            </h2>

            <div className="flex items-center gap-5">
              <h2
                className="
            font-medium uppercase
            text-4xl sm:text-5xl lg:text-7xl xl:text-9xl
            leading-[0.85]
            text-neutral-900 dark:text-neutral-100
          ">
                process
              </h2>

              <p className="uppercase font-medium text-neutral-500 dark:text-neutral-400">
                i think a lot
              </p>
            </div>
          </div>

          {/* Cards */}
          <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mt-24 lg:mt-28">
            {processItems.map((item) => (
              <div
                key={item.id}
                className="
            w-full p-6
            border border-neutral-200 dark:border-neutral-800 text-white dark:text-gray-950        bg-white dark:bg-gray-950
          ">
                {/* Big Icon */}
                <div
                  className="
              relative max-w-max mx-auto group
              text-[200px] uppercase leading-tight
              
              outlined-text dark:outlined-text-dark
            ">
                  <span>{item.icon} </span>

                  <span
                    className="
                absolute -top-2 -left-2
                transition-all duration-300 
               
                group-hover:top-0 group-hover:left-0
              ">
                    {item.icon}
                  </span>

                  <span
                    className="
                absolute -top-4 -left-4
                transition-all duration-300
               
                group-hover:top-0 group-hover:left-0
              ">
                    {item.icon}
                  </span>
                </div>

                {/* Content */}
                <div className="space-y-2 mt-6">
                  <div className="flex items-end gap-1.5">
                    <p className="text-neutral-500 dark:text-neutral-400">
                      {item.id}/
                    </p>
                    <h3
                      className="
                  text-2xl font-medium uppercase tracking-wide
                  text-neutral-900 dark:text-neutral-100
                ">
                      {item.title}
                    </h3>
                  </div>

                  <p className="text-neutral-700 dark:text-neutral-300 text-pretty">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Component-Scoped CSS */}
      <style>{`
      
        .outlined-text {

  text-shadow:
    2px 2px 0 #1d1c1c,
   -2px 2px 0 #1d1c1c,
    2px -2px 0 #1d1c1c,
   -2px -2px 0 #1d1c1c;
}
.dark .outlined-text {

  text-shadow:
    2px 2px 0 #f1f5f9,
   -2px 2px 0 #f1f5f9,
    2px -2px 0 #f1f5f9,
   -2px -2px 0 #f1f5f9;
}

      `}</style>
    </>
  );
}
