'use client';

{/* FontAwesome Icon */}
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";

{/*GSAP */}
import { useGSAP } from "@gsap/react";
import { useRef, useState } from "react";
import gsap from "gsap";


export default function Home() {
  const [hovered, setHovered] = useState<string | null>(null);

  const title = useRef<HTMLDivElement | null>(null);
  const secondarytitle = useRef<HTMLDivElement | null>(null);
  const bio = useRef<HTMLDivElement | null>(null);
  const main = useRef<HTMLDivElement | null>(null);
  const portfolio = useRef<HTMLDivElement | null>(null);
    
  useGSAP(() => {
    gsap.fromTo(title.current, { opacity: 0}, { opacity: 1, duration: 4});

    gsap.fromTo(secondarytitle.current, { opacity: 0, x: -200 }, { opacity: 1, x: 0, duration: 4, delay: 2});

    gsap.fromTo(bio.current, { opacity: 0, x: 200 }, { opacity: 1, x: 0, duration: 4, delay: 6});

    gsap.fromTo(main.current, { opacity: 0, x: -200 }, { opacity: 1, x:0, duration: 4, delay: 6});

    gsap.fromTo(portfolio.current, { opacity: 0 }, { opacity: 1, duration: 4, delay: 10});
  }, []);

  return (
      <main>
        <div className="mt-[200px] p-10 text-center max-w-full">
          <h3 ref={title} className="text-6xl md:text-7xl font-extrabold">jamie's sanctuary.</h3>
          <p ref={secondarytitle} className="box font-thin md:text md:text-lg">Let's stay connected.</p>
        </div>
        
        
        <div
          ref={bio}
          className="px-4 sm:px-6 md:px-10 lg:px-16 max-w-xl mx-auto flex flex-col items-center justify-center gap-2 text-center break-words"
        >
          <span className="font-medium text-sm sm:text-base">Hi, I'm Jamie.</span>
          <span className="font-light text-sm sm:text-base">
            I'm an aspiring Software Engineer currently studying my first year of Computer Science at&nbsp;

            <a
              href="https://www.uwl.ac.uk"
              target="_blank"
              onMouseEnter={() => setHovered('uwl')}
              onMouseLeave={() => setHovered(null)}
              className="inline-flex items-center hover:underline hover:text-sky-200 hover:font-normal"
            >
              <FontAwesomeIcon
                icon={faArrowUpRightFromSquare}
                size="xs"
                beatFade={hovered === 'uwl'}
                className="mr-1 align-middle"
              />
              <span className="whitespace-nowrap">University of West London</span>
            </a>
            <span>, I enjoy coming up with solutions to complex problems and enjoy music and art as side hobbies.</span>
          </span>
        </div>


        <div ref={main} className="flex my-10 gap-6 justify-center align-middle font-light items-center max-w-full text-sm sm:text-base">
          <div>
            <a
              href="https://www.linkedin.com/in/jamie-whenman-1139921ab/"
              onMouseEnter={() => setHovered('linkedin')}
              onMouseLeave={() => setHovered(null)}
              className="hover:underline hover:text-sky-200 hover:font-normal inline-flex items-center gap-2"
            >
              <FontAwesomeIcon icon={faArrowUpRightFromSquare} size="xs" beatFade={hovered === 'linkedin'} className="mx-1"/>
              LinkedIn
            </a>
          </div>
          <div>
            <a
              href="https://github.com/jamie-whenman"
              onMouseEnter={() => setHovered('github')}
              onMouseLeave={() => setHovered(null)}
              className="hover:underline hover:text-sky-200 hover:font-normal inline-flex items-center gap-2"
            >
              <FontAwesomeIcon icon={faArrowUpRightFromSquare} size="xs" beatFade={hovered === 'github'} className="mx-1"/>
              GitHub
            </a>
          </div>
          <div>
            <a
              href="https://x.com/jamie_w0141"
              onMouseEnter={() => setHovered('x')}
              onMouseLeave={() => setHovered(null)}
              className="hover:underline hover:text-sky-200 hover:font-normal inline-flex items-center gap-2"
            >
              <FontAwesomeIcon icon={faArrowUpRightFromSquare} size="xs" beatFade={hovered === 'x'} className="mx-1"/>
              𝕏
            </a>
          </div>
        </div>


        <div ref={portfolio} className="max-w-full text-center">
          <div className="font-light italic mt-[200px] text-sm sm:text-base">
            My portfolio is currently in the works. Please check back later!
          </div>
        </div>
      </main>
  );
}
