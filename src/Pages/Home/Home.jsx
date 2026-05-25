import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import PianoText from "../../components/AnimatedComponents/PianoText"
import { useState } from "react"

gsap.registerPlugin(ScrollTrigger)



const Home = () => {
    useGSAP(() => {
        gsap.fromTo("#video-scroll",
            {
                scale: 0,
            },
            {
                scale: 1,
                ease: "none", // Linear scroll scrubbing for a perfectly smooth transition
                scrollTrigger: {
                    trigger: ".video-section",
                    start: "top top",
                    end: "bottom bottom",
                    scrub: 1,
                    pin: ".video-wrap",
                }
            }
        )
    }, [])

    return (
        <main className=' min-h-screen w-full flex flex-col justify-center items-center bg-neutral-200 px-5 scrollbar-none'>
            <Hero />
            <VideoSection />
            <Services />
        </main>
    )
}

export default Home

function Hero() {
    return (
        <section className="min-h-screen w-full flex items-center justify-center px-4 pt-28 pb-12">
            <h1 className="flex flex-col items-center justify-center text-center font-extrabold text-5xl sm:text-7xl md:text-[110px] lg:text-[140px] xl:text-[160px] leading-[105%] uppercase w-full">
                <span>The Art</span>
                <div className="flex justify-center items-center gap-1 sm:gap-2 flex-wrap">
                    <span>*</span>
                    <span>(</span>
                    <div className="h-10 w-14 sm:h-16 sm:w-24 md:h-20 md:w-28 lg:h-24 lg:w-36 relative overflow-hidden rounded-lg sm:rounded-2xl">
                        <video className="h-full w-full absolute object-cover" src="/assets/videos/Short-Version.mp4" autoPlay muted loop playsInline></video>
                    </div>
                    <span>)</span>
                    <span className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl lowercase font-medium font-accent">showreel</span>
                </div>
                <span>of</span>
                <div className="flex justify-center items-center flex-wrap">
                    <span className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl lowercase font-medium font-accent mr-2 sm:mr-4">we're build for </span>
                    <span>Hacking</span>
                </div>
                <span className="">social</span>
            </h1>
        </section>
    )
}

function VideoSection() {
    return (
        <section className="video-section w-full h-[200vh] relative bg-neutral-200">
            <div className="video-wrap h-screen w-full flex items-center justify-center overflow-hidden pt-10">
                <video
                    id="video-scroll"
                    className="h-full w-full object-cover origin-center"
                    src="/assets/videos/Short-Version.mp4"
                    autoPlay
                    muted
                    loop
                />
            </div>
        </section>
    )
}

function Services() {
    const [toggle1, setToggle1] = useState(false)
    const [toggle2, setToggle2] = useState(false)

    useGSAP(() => {
        if (toggle1) {
            // Let the DOM mount and paint, then trigger the entrance animation
            requestAnimationFrame(() => {
                gsap.fromTo("#firstToggleValue",
                    {
                        opacity: 0,
                        y: 80, // Starts below its initial position
                    },
                    {
                        opacity: 1,
                        y: 0, // Animates to its normal position
                        duration: 0.5,
                        ease: "power4.out", // Butter-smooth deceleration curve
                    }
                )
            })
        }
        if (toggle2) {
            // Let the DOM mount and paint, then trigger the entrance animation
            requestAnimationFrame(() => {
                gsap.fromTo("#secondToggleValue",
                    {
                        opacity: 0,
                        y: 80, // Starts below its initial position
                    },
                    {
                        opacity: 1,
                        y: 0, // Animates to its normal position
                        duration: 0.5,
                        ease: "power4.out", // Butter-smooth deceleration curve
                    }
                )
            })
        }
    }, [toggle1, toggle2])

    return (
        <section className="min-h-screen w-full flex items-center justify-center px-4 pt-28 pb-12">
            <h1 className="flex flex-col items-center justify-center text-center font-extrabold text-5xl sm:text-7xl md:text-[110px] lg:text-[140px] xl:text-[160px] leading-[105%] uppercase w-full gap-4">
                <div className="flex justify-center items-center gap-1 sm:gap-2 flex-wrap w-full">
                    <span className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl lowercase font-medium font-accent mr-1">our services</span>
                    <span>for</span>
                </div>
                
                <div className="flex justify-center items-center gap-1 sm:gap-2 flex-wrap w-full">
                    <span>beauty</span>
                    <span>(</span>
                    <div className="h-10 w-14 sm:h-16 sm:w-24 md:h-20 md:w-28 lg:h-24 lg:w-36 relative overflow-hidden rounded-lg sm:rounded-2xl flex-shrink-0">
                        <video onClick={() => setToggle1(!toggle1)} className="h-full w-full absolute object-cover cursor-pointer" src="/assets/videos/Short-Version.mp4" ></video>
                    </div>
                    <span>)</span>
                    <span className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl lowercase font-medium font-accent ml-1">← Click me</span>
                </div>

                {toggle1 && (
                    <div id="firstToggleValue" className="mt-4 flex flex-col items-center gap-3 w-full max-w-4xl px-4">
                        <p className="font-medium text-neutral-500 text-sm md:text-2xl capitalize leading-relaxed text-center">
                            Beauty on social media is a goldmine. Trends explode, products go viral, and brands become cult favorites overnight. With Adcker, your beauty brand can break through the noise, reach millions, and drive real engagement.
                        </p>
                        <button className="mt-2 cursor-pointer text-2xl">
                            <PianoText className="underline underline-offset-2">
                                Read More
                            </PianoText>
                        </button>
                    </div>
                )}

                <span className="mt-4">Fashion</span>
                
                <div className="flex justify-center items-center gap-1 sm:gap-2 flex-wrap w-full">
                    <span className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl lowercase font-medium font-accent mr-1">Click me →</span>
                    <span>(</span>
                    <div className="h-10 w-14 sm:h-16 sm:w-24 md:h-20 md:w-28 lg:h-24 lg:w-36 relative overflow-hidden rounded-lg sm:rounded-2xl flex-shrink-0">
                        <video onClick={() => setToggle2(!toggle2)} className="h-full w-full absolute object-cover cursor-pointer" src="/assets/videos/Short-Version.mp4" ></video>
                    </div>
                    <span>)</span>
                    <span>beauty</span>
                </div>

                {toggle2 && (
                    <div id="secondToggleValue" className="mt-4 flex flex-col items-center gap-3 w-full max-w-4xl px-4">
                        <p className="font-medium text-neutral-500 text-sm md:text-2xl capitalize leading-relaxed text-center">
                            Fashion on social media is where trends ignite. Viral styling tips, bold looks, and creative expression fuel engagement. With Adcker, your brand can capture the style-savvy audience's attention and lead the fashion conversation.
                        </p>
                        <button className="mt-2 cursor-pointer text-2xl">
                            <PianoText className="underline underline-offset-2">
                                Read More
                            </PianoText>
                        </button>
                    </div>
                )}
            </h1>
        </section>
    )
}