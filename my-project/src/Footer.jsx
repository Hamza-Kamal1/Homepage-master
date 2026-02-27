

const Footer = () => {
  return (
    <div>
        <div className="footer flex flex-col-reverse md:flex-row">
            <div className="left right left w-full md:w-auto">
                <img src="\images\image-about-dark.jpg" className="w-full h-60 md:h-auto object-cover" alt="" />
            </div>
{/* -------------------------------------- */}
            <div className="center w-full md:w-[40%] p-6 md:p-[40px]">
                <h2 className="text-sm font-bold uppercase tracking-[0.4em] mb-4 text-black">
                    About our furniture
                </h2>
                <p className="text-neutral-400 leading-relaxed text-[13px]">
                    Our multifunctional collection blends design and function to suit your individual taste. 
                    Make each room unique, or pick a cohesive theme that best express your interests and 
                    what inspires you. Find the furniture pieces you need, from traditional to contemporary 
                    styles or anything in between. Product specialists are available to help you create 
                    your dream space.
                </p>
            </div>
{/* --------------------------------------- */}
            <div className="right left w-full md:w-auto">
                 <img src="\images\image-about-light.jpg" className="w-full h-60 md:h-auto object-cover" alt="" />
            </div>


            
        </div>
    </div>
  );
}

export default Footer;
