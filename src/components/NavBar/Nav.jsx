import { Link } from "react-router-dom"
import PianoText from "../AnimatedComponents/PianoText"

const Nav = () => {
    return (
        <nav className="flex items-center justify-between fixed top-0 inset-x-0 pt-6 pb-2 md:px-8 px-4 z-50 font-bold text-lg">
            <div id="LOGO">
                <Link to={"/"}>
                    <PianoText>
                        <p className="">adcker</p>
                    </PianoText>
                </Link>
            </div>
            <div id="MENU" >
                <button className="cursor-pointer">
                    <PianoText>Menu</PianoText>
                </button>
            </div>
        </nav>
    )
}

export default Nav