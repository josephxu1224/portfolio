import React, { useState } from "react";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { EarthCanvas } from "./canvas";
import { SectionWrapper } from "../hoc";
import { slideIn } from "../utils/motion";

const icons = {
  phone: (
    <path d='M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z' />
  ),
  mail: (
    <>
      <rect x='2' y='4' width='20' height='16' rx='2' />
      <path d='m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7' />
    </>
  ),
  wechat: <path d='M7.9 20A9 9 0 1 0 4 16.1L2 22Z' />,
  pin: (
    <>
      <path d='M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z' />
      <circle cx='12' cy='10' r='3' />
    </>
  ),
};

const contactInfo = [
  {
    icon: icons.phone,
    label: "Phone",
    value: "+86 13371603724",
    href: "tel:+8613371603724",
  },
  {
    icon: icons.mail,
    label: "Email",
    value: "josephxu1224@gmail.com",
    href: "mailto:josephxu1224@gmail.com",
  },
  {
    icon: icons.wechat,
    label: "WeChat",
    value: "xujoseph1224",
    copyable: true,
  },
  {
    icon: icons.pin,
    label: "Location",
    value: "上海市浦东新区板泉路 1201 弄之 1-102 号东方吉苑",
  },
];

const RowIcon = ({ children }) => (
  <span className='shrink-0 w-11 h-11 rounded-xl bg-[#915EFF]/10 ring-1 ring-inset ring-[#915EFF]/25 text-[#915EFF] flex items-center justify-center transition-all duration-300 group-hover:bg-[#915EFF]/20 group-hover:ring-[#915EFF]/50'>
    <svg
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='1.8'
      strokeLinecap='round'
      strokeLinejoin='round'
      className='w-5 h-5'
    >
      {children}
    </svg>
  </span>
);

const ContactRow = ({ icon, label, value, href, copyable }) => {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard?.writeText(value).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    });
  };

  const body = (
    <>
      <RowIcon>{icon}</RowIcon>
      <span className='flex flex-col min-w-0'>
        <span className='text-secondary text-[11px] font-medium uppercase tracking-[0.2em]'>
          {label}
        </span>
        <span className='text-white text-[15px] font-medium mt-1 break-all transition-colors duration-300 group-hover:text-[#dfd9ff]'>
          {value}
        </span>
      </span>
    </>
  );

  if (href) {
    return (
      <a href={href} className='group flex items-center gap-5 py-5'>
        {body}
      </a>
    );
  }

  if (copyable) {
    return (
      <button
        type='button'
        onClick={copy}
        className='group w-full flex items-center gap-5 py-5 text-left cursor-pointer'
        title='Click to copy'
      >
        {body}
        <span
          className={`ml-auto shrink-0 text-[11px] tracking-wider uppercase transition-all duration-300 ${
            copied
              ? "text-[#00cea8] opacity-100"
              : "text-secondary opacity-0 group-hover:opacity-100"
          }`}
        >
          {copied ? "Copied ✓" : "Copy"}
        </span>
      </button>
    );
  }

  return <div className='group flex items-center gap-5 py-5'>{body}</div>;
};

const Contact = () => {
  return (
    <div
      className={`xl:mt-12 flex xl:flex-row flex-col-reverse gap-10 overflow-hidden`}
    >
      <motion.div
        variants={slideIn("left", "tween", 0.2, 1)}
        className='flex-[0.75] green-pink-gradient p-[1px] rounded-2xl shadow-card'
      >
        <div className='bg-black-100 rounded-2xl p-8 h-full'>
          <p className={styles.sectionSubText}>Get in touch</p>
          <h3 className={styles.sectionHeadText}>Contact.</h3>
          <p className='mt-4 text-secondary text-[15px] leading-[26px] max-w-md'>
            Open to new opportunities and collaborations — feel free to reach
            out through any of the channels below.
          </p>

          <div className='mt-8 flex flex-col divide-y divide-white/5'>
            {contactInfo.map((item) => (
              <ContactRow key={item.label} {...item} />
            ))}
          </div>
        </div>
      </motion.div>

      <motion.div
        variants={slideIn("right", "tween", 0.2, 1)}
        className='xl:flex-1 xl:h-auto md:h-[550px] h-[350px]'
      >
        <EarthCanvas />
      </motion.div>
    </div>
  );
};

export default SectionWrapper(Contact, "contact");
