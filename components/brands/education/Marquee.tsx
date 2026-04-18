"use client";

import Image from "next/image";
import Marquee from "react-fast-marquee";

const BrandMarquee = () => {
     const logos = [
          "https://bcassetcdn.com/public/blog/wp-content/uploads/2022/05/11161526/Columbia-University-Logo.png",
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqSpo-OFpZX9JwIrxY1eBxaluBk4VSE1Z0Cg&s",
          "https://law.ucalgary.ca/themes/ucalgary/ucws_theme/images/UCalgary.svg",
          "https://i.postimg.cc/wvZx0B2g/stanford.avif",
          "https://www.unsw.edu.au/content/dam/images/graphics/logos/unsw/unsw_0.png",
          "https://www.uwa.edu.au/-/media/project/uwa/uwa/masterbrand/core-elements/logo-uwacrest-white.svg?iar=0&hash=46D621281C445E03A9C73644C924120C",
          "https://www.sydney.edu.au/content/dam/corporate/ex/images/web-uplift/175-black.svg"
     ];

     return (
          <div className="container mx-auto my-10">
               <Marquee pauseOnHover={true} gradient={false} speed={60}>
                    {logos?.map((logo, index) => (
                         <div key={index} className="mx-10 flex items-center">
                              <Image
                                   src={logo}
                                   alt={`logo-${index}`}
                                   width={150}
                                   height={80}
                                   className="object-contain"
                              />
                         </div>
                    ))}
               </Marquee>
          </div>
     );
};

export default BrandMarquee;
