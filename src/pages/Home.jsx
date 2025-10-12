import React from 'react'
import Play from "../assets/play.png"
import Studying from "../assets/studying.png"
import GirlImage from "../assets/girl-image.png"
import { CiCircleCheck } from "react-icons/ci";
import { CiStar } from "react-icons/ci";
import { BiLike } from "react-icons/bi";
import { GiPapers } from "react-icons/gi";
import { FaRegComments } from "react-icons/fa6";
import practicingImg from "../assets/practicing-img.png"

// Farrux
export default function Home() {
  return (
    <main>
      <section className='bg-linear-to-r from-[#ff403a49] to-[#f75e0542] pt-[140px] pb-[80px]'>
        <div className="container mx-auto w-[1230px]">
          <div className='flex justify-between items-center mb-[189px]'>
            <div className='w-[569px]'>

              <div className='flex items-center mb-[24px]'>
                <img src={Play} alt="Play" />

                <p className='text-[14px] font-bold'>Play showreel</p>
              </div>

              <h1 className='text-[64px] font-black mb-[60px]'>Enjoy studying
                with Createx Online Courses</h1>

              <div className='flex items-center gap-x-[24px]'>
                <button className='w-[148px] rounded-[4px] py-[15px] px-[10px] border-2 border-[#F75E05] text-[#F75E05] text-[16px] font-bold bg-transparent'>About us</button>
                <button className='w-[201px] rounded-[4px] py-[15px] px-[10px] border-2 border-[#F75E05] text-white bg-[#F75E05] text-[16px] font-bold'>Explore courses</button>
              </div>
            </div>

            <img src={Studying} alt="Studying" />
          </div>

          <ul className='flex items-center justify-between'>
            <li className='w-[290px] flex gap-x-[12px] items-center'>
              <h2 className='font-black text-[46px]'>1200</h2>

              <p className='text-[16px] font-normal'>Students graduated</p>
            </li>
            <li className='w-[250px] flex gap-x-[12px] items-center'>
              <h2 className='font-black text-[46px]'>84</h2>

              <p className='text-[16px] font-normal'>Completed courses</p>
            </li>
            <li className='w-[250px] flex gap-x-[12px] items-center'>
              <h2 className='font-black text-[46px]'>16</h2>

              <p className='text-[16px] font-normal'>Qualified tutors</p>
            </li>
            <li className='w-[250px] flex gap-x-[12px] items-center'>
              <h2 className='font-black text-[46px]'>5</h2>

              <p className='text-[16px] font-normal'>Years of experience</p>
            </li>
          </ul>
        </div>
      </section>

      <section>
        <div className="container mx-auto w-[1230px] py-[180px]">
          <div className='flex gap-x-[135px]'>
            <img src={GirlImage} alt="Gril-Image" />
            <div className='flex flex-col'>
              <p className='text-[Lato] text-[16px] font-bold leading-[160%] mb-[8px] '>WHO WE ARE</p>
              <h3 className='text-[Lato] text-[46px] font-extrabold leading-[130%] mb-[40px] '>Why Createx?</h3>
              <ul className='flex gap-y-[12px] flex-col mb-[48px]'>
                <li className='flex gap-x-[16px] text-[#424551] font-normal text-[16px] leading-[160%] '><CiCircleCheck className='text-[#FF3F3A] text-[35px]' /> A fermentum in morbi pretium aliquam adipiscing donec tempus.</li>
                <li className='flex gap-x-[16px] text-[#424551] font-normal text-[16px] leading-[160%] '><CiCircleCheck className='text-[#FF3F3A] text-[25px]' /> Vulputate placerat amet pulvinar lorem nisl.</li>
                <li className='flex gap-x-[16px] text-[#424551] font-normal text-[16px] leading-[160%]  '><CiCircleCheck className='text-[#FF3F3A] text-[5px]' /> Consequat feugiat habitant gravida quisque elit bibendum id adipiscing sed.</li>
                <li className='flex gap-x-[16px] text-[#424551] font-normal text-[16px] leading-[160%] '><CiCircleCheck className='text-[#FF3F3A] text-[28px]' /> Etiam duis lobortis in fames ultrices commodo nibh.</li>
                <li className='flex gap-x-[16px] text-[#424551] font-normal text-[16px] leading-[160%] '><CiCircleCheck className='text-[#FF3F3A] text-[25px]' /> Tincidunt sagittis neque sem ac eget.</li>
                <li className='flex gap-x-[16px] text-[#424551] font-normal text-[16px] leading-[160%] '><CiCircleCheck className='text-[#FF3F3A] text-[35px]' /> Ultricies amet justo et eget quisque purus vulputate dapibus tortor.</li>
              </ul>
              <button className='w-[161px] py-[2px] rounded-[5px] bg-linear-to-r from-[#FF3F3A] to-[#F75E05] text-white font-bold text-[14px] leading-[44px]'>More about us</button>
            </div>
          </div>
        </div>
      </section>

      <section className='pb-[120px]'>
        <div className="container mx-auto w-[1230px]">
          <div className='mb-[60px]'>
            <p className='text-[Lato] font-bold text-[16px] leading-[150%] text-center '>Ready to learn?</p>
            <h4 className='text-[Lato] font-extrabold text-[46px] leading-[130%] text-center '>Featured Courses</h4>
          </div>
          <div className='flex items-center justify-between'>
            <button className='flex items-center gap-x-[3px] text-[#9A9CA5] text-[16px] font-bold text-[Lato] leading-[160%] '><CiStar /> Experienced Tutors</button>
            <button className='flex items-center gap-x-[3px] text-[#9A9CA5] text-[16px] font-bold text-[Lato] leading-[160%] '><BiLike /> Feedback & Support</button>
            <button className='flex items-center gap-x-[3px] text-[#9A9CA5] text-[16px] font-bold text-[Lato] leading-[160%] '><GiPapers /> 24/7 Online Library</button>
            <button className='flex items-center gap-x-[3px] text-[#9A9CA5] text-[16px] font-bold text-[Lato] leading-[160%] '><FaRegComments /> Community</button>
          </div>

          <div className='flex items-center justify-between pt-[60px]'>
            <div className='w-[495px]'>
              <h5 className='text-[Lato] font-extrabold text-[32px] leading-[130%] mb-[24px] '>Only practicing tutors</h5>
              <p className='text-[Lato] font-normal text-[16px] leading-[130%] '>Urna nisi, arcu cras nunc. Aenean quam est lobortis mi non fames dictum suspendisse. Morbi mauris cras massa ut dolor quis sociis mollis augue. Nunc, sodales tortor sit diam mi amet massa. Fermentum diam diam sociis vestibulum. Nulla nisl accumsan, id dignissim massa ut amet. Amet enim, nisi tempus vehicula.</p>
            </div>
            <img src={practicingImg} alt="Do-Image" />
          </div>
        </div>
      </section>

      <section className='py-[80px] bg-[#fdc09c] border-[#fdc09c]'>
        <div className="container mx-auto w-[1230px]">
          <div className='mb-[60px]'>
            <p className='text-[Lato] font-bold text-[16px] leading-[150%] text-center '>Our Events</p>
            <h4 className='text-[Lato] font-extrabold text-[46px] leading-[130%] text-center '>Lectures & workshops</h4>
          </div>

          <ul className='flex items-center gap-y-[24px] flex-col mb-[60px]'>
            <li className='bg-white py-[32px] w-[1230px] rounded-[5px] flex items-center justify-between px-[40px]'>
              <div className='flex items-center gap-x-[20px]'>
                <h5 className='text-[48px] font-extrabold leading-[130%] text-[#F75E05] '>05</h5>
                <div className='flex gap-y-[4px] flex-col'>
                  <p className='font-bold text-[20px] leading-[150%] text-[#1E212C] '>August</p>
                  <p className='font-normal text-[16px] leading-[160%] text-[#787A80] '>11:00 – 14:00</p>
                </div>
              </div>

              <div className='flex flex-col gap-y-[4px]'>
                <h5 className='font-bold text-[20px] leading-[150%] text-[#1E212C] '>Formation of the organizational structure of the company in the face of uncertainty.</h5>
                <p className='font-normal text-[16px] leading-[160%] text-[#787A80] '>Onine master-class</p>
              </div>

              <button className='w-[207px] py-[16px] rounded-[5px] border-2 border-[#F75E05] text-[#F75E05] '>View more</button>
            </li>
            <li className='bg-white py-[32px] w-[1230px] rounded-[5px] flex items-center justify-between px-[40px]'>
              <div className='flex items-center gap-x-[20px]'>
                <h5 className='text-[48px] font-extrabold leading-[130%] text-[#F75E05] '>24</h5>
                <div className='flex gap-y-[4px] flex-col'>
                  <p className='font-bold text-[20px] leading-[150%] text-[#1E212C] '>July</p>
                  <p className='font-normal text-[16px] leading-[160%] text-[#787A80] '>11:00 – 12:30</p>
                </div>
              </div>

              <div className='flex flex-col gap-y-[4px]'>
                <h5 className='font-bold text-[20px] leading-[150%] text-[#1E212C] '>Building a customer service department. Best Practices.</h5>
                <p className='font-normal text-[16px] leading-[160%] text-[#787A80] '>Onine lecture</p>
              </div>

              <button className='w-[207px] py-[16px] rounded-[5px] border-2 border-[#F75E05] text-[#F75E05] '>View more</button>
            </li>
            <li className='bg-white py-[32px] w-[1230px] rounded-[5px] flex items-center justify-between px-[40px]'>
              <div className='flex items-center gap-x-[20px]'>
                <h5 className='text-[48px] font-extrabold leading-[130%] text-[#F75E05] '>16</h5>
                <div className='flex gap-y-[4px] flex-col'>
                  <p className='font-bold text-[20px] leading-[150%] text-[#1E212C] '>July</p>
                  <p className='font-normal text-[16px] leading-[160%] text-[#787A80] '>10:00 – 13:00</p>
                </div>
              </div>

              <div className='flex flex-col gap-y-[4px]'>
                <h5 className='font-bold text-[20px] leading-[150%] text-[#1E212C] '>How to apply methods of speculative design in practice. Worldbuilding prototyping.</h5>
                <p className='font-normal text-[16px] leading-[160%] text-[#787A80] '>Onine workshop</p>
              </div>

              <button className='w-[207px] py-[16px] rounded-[5px] border-2 border-[#F75E05] text-[#F75E05] '>View more</button>
            </li>
          </ul>

          <div className='flex items-center gap-x-[40px] justify-center'>
            <h5 className='font-bold text-[28px] leading-[150%] text-[Lato] '>Do you want more?</h5>
            <button className='w-[207px] py-[16px] rounded-[5px] bg-linear-to-r from-[#FF3F3A] to-[#F75E05] text-white'>Explore all events</button>
          </div>
        </div>
      </section>

    </main>
  )
}
