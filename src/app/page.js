export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="w-full max-w-3xl flex-col items-center justify-between py-16 px-12 bg-white dark:bg-black sm:items-start">
        <div className="flex flex-col items-center gap-6 bg-white p-2">
          <h1 className="max-w-3xl text-3xl font-bold leading-10 tracking-tight text-black dark:text-zinc-50 text-center uppercase">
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
          <h2 className="max-w-3xl text-l font-bold leading-10 tracking-tight text-black dark:text-zinc-50 border-dashed border-t mt-4 decoration-black underline uppercase">
            Career Goals 
          </h2>
           <section className="max-w-3xl text-sm text-zinc-600 dark:text-zinc-400">
           My career goal is to earn my CPA and obtain an accounting position at a public firm. 
           Additionally, I hope to be more proficient in coding to gain a better understanding 
           of how computer programs work and be able to adapt to the everchanging technological world. 
           These skills will help me better adapt to the world around me and the professional world. 
           I hope that one day I will be able to develop a program that can improve the efficiency of a company.
          </section>

          <h2 className="max-w-3xl text-l font-bold leading-10 tracking-tight text-black dark:text-zinc-50 border-dashed border-t mt-4 decoration-black underline uppercase">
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

          <h2 className="max-w-3xl text-l font-bold leading-10 tracking-tight text-black dark:text-zinc-50 border-t mt-4 decoration-black underline uppercase">
            Work Experience
          </h2>
          <section className="max-w-3xl text-sm text-zinc-600 dark:text-zinc-400">
           
          </section>

          <h2 className="max-w-3xl text-l font-bold leading-10 tracking-tight text-black dark:text-zinc-50 border-t mt-4 decoration-black underline uppercase">
            Skills
          </h2>
          <section className="max-w-3xl text-sm text-zinc-600 dark:text-zinc-400">
           <li> 
          JavaScript
          </li>
          <li> 
          HTML 5 
          </li>
          <li> 
          CSS 3
          </li>
          <li> 
          React JS 
          </li>
          </section>
          </div>

      </main>
    </div>
  );
}
