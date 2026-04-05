export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="w-full max-w-3xl flex-col items-center justify-between py-16 px-12 bg-white dark:bg-black sm:items-start">
        <div className="flex flex-col items-center gap-6 bg-white p-2">
          <h1 className="max-w-3xl text-3xl font-bold leading-10 tracking-tight text-cyan-700 dark:text-zinc-50 text-center uppercase decoration-cyan-700 underline">
            Isabel Zheng 
          </h1>
          <p className="max-w-3xl text-sm leading-6 text-black dark:text-zinc-400">
          Email: {" "} 
            <a
              href="mailto:iz388@usf.edu"
              className="max-w-3xl text-sm leading-6 text-cyan-900/60 decoration-cyan-900/70 underline dark:text-zinc-400"
            >
             iz388@usf.edu {" "} 
            </a>
            | GitHub: {" "} 
            <a
              href="https://github.com/isabelzheng"
              className="max-w-3xl text-sm leading-6 text-cyan-900/60 decoration-cyan-900/70 underline dark:text-zinc-400"
            >
           github.com/isabelzheng {" "}
            </a>
            | LinkedIn: {" "}
            <a
              href="https://linkedin.com/in/isabelzhengg"
              className="max-w-3xl text-sm leading-6 text-cyan-900/60 decoration-cyan-900/70 underline dark:text-zinc-400"
            >
           linkedin.com/in/isabelzhengg
            </a>
          </p>
          </div>

          <div className="bg-white p-2">
          <h2 className="max-w-3xl text-l font-bold leading-10 tracking-tight text-cyan-600 dark:text-zinc-50 border-dashed border-t border-black mt-4 decoration-cyan-600 underline uppercase">
            Objective 
          </h2>
           <section className="max-w-3xl text-sm text-zinc-600 dark:text-zinc-400">
            Seeking a challenging internship in the field of data analytics, where I can apply my strong analytical skills, attention to detail, and passion for data-driven decision making to contribute to the success of a dynamic organization. Eager to gain hands-on experience and further develop my expertise in data analysis, visualization, and problem-solving while working collaboratively with a team of professionals.
          </section>

          <h2 className="max-w-3xl text-l font-bold leading-10 tracking-tight text-cyan-600 dark:text-zinc-50 border-dashed border-t border-black mt-4 decoration-cyan-600  underline uppercase">
            Education
          </h2>
          <section className="max-w-3xl text-sm text-zinc-600 dark:text-zinc-400">
           <p className="font-semibold">
           B.S. Accountancy & Analytics - May 2028
           </p>
           MUMA College of Business, University of South Florida
           <p className="font-semibold mt-4">
           B.S. Business Analytics & Information Systems - May 2028
           </p>
           MUMA College of Business, University of South Florida 
          </section>

          <h2 className="max-w-3xl text-l font-bold leading-10 tracking-tight text-cyan-600 dark:text-zinc-50 border-t border-black mt-4 decoration-cyan-600 underline uppercase">
            Work/Leadership Experience
          </h2>
          <section className="max-w-3xl text-sm text-zinc-600 dark:text-zinc-400">
           <p className="font-semibold">
           China Wok - Cashier
           </p>
           Oct 2021 - Aug 2023
           <p className="font-semibold mt-4">
           Tampa Bay Chinese School - TA
           </p>
           Aug 2022 - May 2023
           <p className="font-semibold mt-4">
           Accounting Society at USF - Historian
           </p>
           Sep 2025 - Dec 2025
          </section>

          <h2 className="max-w-3xl text-l font-bold leading-10 tracking-tight text-cyan-600 dark:text-zinc-50 border-t border-black mt-4 decoration-cyan-600 underline uppercase">
            Skills
          </h2>
          <section className="max-w-3xl text-sm text-zinc-600 dark:text-zinc-400 px-4">
           <li> JavaScript </li>
          <li> HTML 5 </li>
          <li> CSS 3 </li>
          <li> React JS </li>
          </section>
          </div>

      </main>
    </div>
  );
}
