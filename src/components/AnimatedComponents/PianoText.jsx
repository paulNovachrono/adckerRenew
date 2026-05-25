
const PianoText = ({ children }) => {
    return (
        <div className="group relative overflow-hidden inline-block">
            {/* Invisible placeholder to give the container the exact width and height of the text */}
            <div className="invisible">{children}</div>
            
            {/* First element: visible by default, slides up out of view on hover */}
            <div className="absolute inset-0 transition-transform duration-500 ease-in-out group-hover:-translate-y-full">
                {children}
            </div>
            
            {/* Second element: hidden below the container, slides up into view on hover */}
            <div className="absolute inset-0 translate-y-full transition-transform duration-500 ease-in-out group-hover:translate-y-0">
                {children}
            </div>
        </div>
    )
}

export default PianoText