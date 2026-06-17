import React from 'react'
import qr from '../json/qr.png'
import payway from '../json/payway.png'
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa6";
import { FaTiktok } from "react-icons/fa";
import { RiTelegramLine } from "react-icons/ri";
import { TfiHeadphoneAlt } from "react-icons/tfi";
import { MdOutlinePrivacyTip } from "react-icons/md";
import { RiMessage3Fill } from "react-icons/ri";
import { FaQuora } from "react-icons/fa";


export default function Footer() {
  return (
    <div className='mt-10 py-7'>
      <div className=' grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 w-[90%] m-auto gap-6 lg:gap-0'>
        <div>
          <h1 className='text-[20px] font-semibold mb-3'>Download App</h1>
          <img src={qr}
          className='w-[200px]' alt="" />
        </div>
        <div>
          <h1 className='text-[20px] font-semibold mb-3'>Follow Us</h1>
          <div className='flex gap-2'>
            <div className='flex flex-col gap-[10px] mt-[5px] text-lg'>
              <FaFacebook />
              <FaInstagram />
              <FaTiktok />
              <RiTelegramLine />
            </div>
            <div className='flex flex-col text-lg'>
              <p>Facebook</p>
              <p>Instagram</p>
              <p>TikTok</p>
              <p>Telegram</p>
            </div>
          </div>
        </div>
        <div>
          <h1 className='text-[20px] font-semibold mb-3'>Customer Service</h1>
          <div className='flex gap-2'>
            <div className='flex flex-col gap-[17px] mt-[15px] lg:gap-[10px] lg:mt-[5px] text-lg'>
              <TfiHeadphoneAlt />
              <MdOutlinePrivacyTip />
              <RiMessage3Fill />
              <FaQuora />
            </div>
            <div className='flex flex-col text-lg'>
              <p>Online exchange policy</p>
              <p>Privacy Policy</p>
              <p>Online exchange policy</p>
              <p>FAQs</p>
            </div>
          </div>
        </div>
        <div>
          <h1 className='text-[20px] font-semibold mb-3'>We Accept</h1>
          <img src={payway}
          className='w-[300px]' alt="" />
        </div>
      </div>
    </div>
  )
}
