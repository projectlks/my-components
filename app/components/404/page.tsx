"use client"

import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Page() {
    const router = useRouter()

    return (
        <div className="bg-white flex justify-center items-center h-full dark:bg-gray-950">

            <div className="flex flex-col items-center">

                {/* 404 Animation */}
                <div className="flex relative">
                    <div className="group">
                        <h3 className="relative z-10 text-4xl font-bold text-gray-950 dark:text-white duration-500 md:text-6xl transform ease-in-out transition-transform group-hover:-translate-x-24">
                            {"404".split("").map((l, i) => (
                                <span
                                    key={i}
                                    className="letter inline-block text-[200px] font-bold transition-transform duration-500 transform group-hover:translate-x-24"
                                    style={{ transitionDelay: `${100 + i * 80}ms` }}
                                >
                                    {l}
                                </span>
                            ))}
                        </h3>
                    </div>

                    <div className="w-40 h-1 bg-gray-950 dark:bg-white absolute bottom-0 left-1/2 transform -translate-x-1/2" />
                </div>

                {/* Friendly Text */}
                <div className="space-y-5 mt-8">
                    <p className="text-2xl font-extrabold text-center text-gray-900 dark:text-white">
                        Oops! Page not found
                    </p>
                    <p className="text-gray-600 text-center dark:text-gray-400 max-w-md">
                        We can`t seem to find the page you`re looking for.
                        It might have been moved or deleted.
                    </p>
                </div>

                {/* Actions */}
                <div className="flex gap-4 mt-10">
                    <Link
                        href="/"
                        className="px-4 py-2 rounded-lg bg-indigo-500 text-white font-semibold hover:bg-indigo-600 transition"
                    >
                        Go Home
                    </Link>

                    <button
                        onClick={() => router.back()}
                        className="px-4 py-2 rounded-lg border border-gray-300
                                   text-gray-700 dark:text-gray-300
                                   dark:border-gray-700
                                   hover:bg-gray-100 dark:hover:bg-gray-900 transition"
                    >
                        Go Back
                    </button>
                </div>
            </div>

        </div>
    )
}


// "use client";

// export default function Page() {
//   return (
//     <main className="min-h-screen w-full bg-white overflow-hidden">
//       <section className="relative mx-auto flex h-screen max-w-[1366px] items-center px-24">

//         {/* LEFT CONTENT */}
//         <div className="z-10 flex w-1/2 flex-col gap-6">
//           <span className="text-sm font-semibold uppercase tracking-widest text-blue-600">
//             Web Development
//           </span>

//           <h1 className="text-[64px] font-extrabold leading-[1.1] text-gray-900">
//             Build Your <br />
//             Digital <span className="text-blue-600">Future</span>
//           </h1>

//           <p className="max-w-md text-lg leading-relaxed text-gray-600">
//             Design and develop fast, scalable, and modern web
//             applications using the latest technologies and best
//             practices.
//           </p>

//           <div className="mt-4 flex gap-4">
//             <button className="rounded-xl bg-blue-600 px-7 py-3 text-white font-semibold shadow-lg transition hover:bg-blue-700">
//               Get Started
//             </button>

//             <button className="rounded-xl border border-gray-300 px-7 py-3 font-semibold text-gray-900 transition hover:bg-gray-100">
//               Learn More
//             </button>
//           </div>
//         </div>

//         {/* RIGHT VISUAL AREA */}
//         <div className="relative flex w-1/2 items-center justify-center">

//           {/* BACK DECOR SHAPE */}
//           <div className="absolute right-0 top-1/2 h-[520px] w-[520px] -translate-y-1/2 rounded-full bg-gradient-to-br from-blue-100 to-purple-100 blur-3xl" />

//           {/* MAIN CARD */}
//           <div className="relative h-[420px] w-[420px] rounded-3xl bg-gradient-to-br from-blue-600 to-purple-600 shadow-2xl">
//             <div className="absolute inset-6 rounded-2xl bg-white p-8">

//               <div className="flex h-full flex-col justify-between">
//                 <div>
//                   <h3 className="text-xl font-bold text-gray-900">
//                     Dashboard Preview
//                   </h3>
//                   <p className="mt-2 text-sm text-gray-500">
//                     UI blocks, components and analytics
//                   </p>
//                 </div>

//                 {/* FAKE CONTENT */}
//                 <div className="space-y-3">
//                   <div className="h-4 w-full rounded bg-gray-200" />
//                   <div className="h-4 w-5/6 rounded bg-gray-200" />
//                   <div className="h-4 w-2/3 rounded bg-gray-200" />
//                 </div>

//                 <div className="flex justify-between pt-4">
//                   <div className="h-10 w-10 rounded-full bg-blue-500" />
//                   <div className="h-10 w-24 rounded-lg bg-gray-900" />
//                 </div>
//               </div>

//             </div>
//           </div>

//         </div>
//       </section>
//     </main>
//   );
// }
