import React from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, HelpCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export const FloatingActions = () => {
  const actions = [
    {
      name: '자주묻는질문',
      icon: <HelpCircle size={22} />,
      color: 'bg-white text-brand border border-stone-100',
      link: '/faq',
      isInternal: true,
    },
    {
      name: '전화상담',
      icon: <Phone size={22} />,
      color: 'bg-brand text-white',
      link: 'tel:010-6664-7332', 
    },
    {
      name: '이메일문의',
      icon: <Mail size={22} />,
      color: 'bg-stone-800 text-white',
      link: 'mailto:musicallaroundeducation@gmail.com', 
    },
    {
      name: '카카오톡',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
          <path d="M12 3c-4.97 0-9 3.185-9 7.115 0 2.558 1.712 4.8 4.346 6.09-.273.947-1.01 3.528-1.156 4.088-.182.703.232.694.488.525.204-.133 3.246-2.203 4.544-3.085.254.03.513.047.778.047 4.97 0 9-3.185 9-7.115S16.97 3 12 3z" />
        </svg>
      ),
      color: 'bg-[#FEE500] text-[#3c1e1e]',
      link: 'https://pf.kakao.com/_uZRcn', 
    },
  ];

  return (
    <div className="fixed bottom-12 right-6 md:bottom-24 md:right-10 z-50 flex flex-col items-end gap-3 md:gap-4">
      {actions.map((action, index) => {
        const MotionComponent = action.isInternal ? motion(Link) : motion.a;
        const linkProps = action.isInternal 
          ? { to: action.link } 
          : { 
              href: action.link,
              target: action.link.startsWith('http') ? '_blank' : undefined,
              rel: action.link.startsWith('http') ? 'noopener noreferrer' : undefined
            };

        return (
          <MotionComponent
            key={action.name}
            {...linkProps}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 + index * 0.1 }}
            whileHover={{ scale: 1.05, x: -5 }}
            whileTap={{ scale: 0.95 }}
            className="flex flex-row-reverse items-center gap-3 group"
          >
            <div className={`${action.color} w-12 h-12 md:w-16 md:h-16 rounded-2xl md:rounded-[1.5rem] flex items-center justify-center shadow-lg shadow-black/10 transition-all duration-300 group-hover:shadow-brand/20 group-hover:-rotate-3`}>
              {React.cloneElement(action.icon as React.ReactElement, { className: "w-6 h-6 md:w-7 md:h-7" })}
            </div>
            <div className="hidden md:block">
              <span className="bg-white px-4 py-2.5 rounded-xl text-[13px] font-bold text-stone-700 shadow-xl opacity-0 translate-x-4 pointer-events-none transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 whitespace-nowrap border border-stone-100 uppercase tracking-wider">
                {action.name}
              </span>
            </div>
          </MotionComponent>
        );
      })}
    </div>
  );
};
