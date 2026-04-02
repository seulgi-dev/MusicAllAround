import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Check, Phone, MessageSquare, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ConsultationForm } from '../components/ConsultationForm';

export const CampIntroduction = () => {
  return (
    <div className="pt-24 md:pt-32 min-h-screen bg-stone-50">
      {/* Why Music English Camp Section */}
      <section id="캠프소개" className="py-12 md:py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center mb-16 md:mb-24">
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-brand font-bold uppercase tracking-[0.2em] text-sm mb-6 block"
            >
              Camp Introduction
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-7xl font-serif font-bold text-stone-900 mb-10 leading-[1.1] tracking-tight"
            >
              <span className="text-brand/40 italic block text-2xl md:text-4xl mb-4 tracking-[0.1em]">WHY?</span>
              <span className="relative inline-block">
                <span className="italic text-brand underline decoration-brand/20 decoration-8 underline-offset-[-4px]">뮤직올어라운드</span>
                <motion.span 
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5, type: "spring" }}
                  className="absolute -top-6 -right-8 text-brand/40"
                >
                  <Sparkles size={32} />
                </motion.span>
              </span> <br/>
              <span className="text-stone-800 underline decoration-stone-200 decoration-4 underline-offset-8">음악 영어캠프</span>일까요?
            </motion.h2>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="space-y-6 text-lg md:text-xl text-stone-600 leading-relaxed font-medium"
            >
              <p>
                많은 영어캠프는 영어 수업과 액티비티 중심으로 운영됩니다. <br className="hidden md:block"/>
                하지만 아이들이 자연스럽게 영어를 사용하게 되는 환경은 생각보다 많지 않습니다.
              </p>
              <p>
                음악은 서로의 소리를 듣고 맞추며 함께 만들어가는 활동으로, <br className="hidden md:block"/>
                자연스럽게 소통과 협력이 이루어지는 환경을 만들어 줍니다.
              </p>
              <p>
                합주, 공연, 프로젝트 활동 속에서 아이들은 자연스럽게 영어로 소통하고 <br className="hidden md:block"/>
                음악 활동을 통해 자신감과 창의적 표현력을 키우게 됩니다.
              </p>
              <p className="text-stone-900 font-bold">
                이 캠프는 단순한 영어 학습이 아니라 음악과 영어가 자연스럽게 연결되는 환경 속에서 <br className="hidden md:block"/>
                창의력, 집중력, 협력, 표현력, 그리고 자신감을 함께 키우는 캠프입니다.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Camp Overview Section - Clean Table Layout */}
      <section id="개요" className="relative py-12 md:py-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/image/camp.jpg" 
            alt="Toronto Skyline" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-stone-50/60 backdrop-blur-[1px]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-12 md:mb-24">
            <h2 className="text-3xl md:text-6xl font-serif font-bold text-stone-900 mb-6 md:mb-8 tracking-tight">
              캠프 개요
            </h2>
            <p className="text-base md:text-xl text-stone-700 leading-relaxed font-medium">
              2026년 여름, 토론토에서 펼쳐질 특별한 여정의 상세 정보를 확인하세요.
            </p>
          </div>

          <div className="bg-white/20 backdrop-blur-xl rounded-[3rem] overflow-hidden border border-white/30 shadow-2xl">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/20">
              {[
                { 
                  label: "캠프 장소", 
                  value: "캐나다 토론토"
                },
                { 
                  label: "모집 대상", 
                  value: "초등학교 3학년 ~ 중학교 1학년" 
                },
                { 
                  label: "캠프 숙소", 
                  value: "토론토 시내 내 대학 기숙사"
                },
              ].map((item, i) => (
                <div key={i} className="p-8 md:p-12">
                  <span className="text-brand font-bold uppercase tracking-widest text-lg md:text-xl mb-3 md:mb-4 block">{item.label}</span>
                  <p className="text-xl md:text-2xl font-bold text-stone-900 tracking-tight">{item.value}</p>
                </div>
              ))}
            </div>
            
            <div className="grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-white/20 border-t border-white/20">
              <div className="p-8 md:p-12">
                <span className="text-brand font-bold uppercase tracking-widest text-lg md:text-xl mb-6 md:mb-8 block">캠프 기간</span>
                <div className="space-y-6 md:space-y-8">
                  <div>
                    <span className="text-stone-500 font-bold text-xs md:text-sm block mb-1">[2주]</span>
                    <p className="text-lg md:text-2xl font-bold text-stone-900">2026년 7월 26일 (일) - 8월 8일 (토)</p>
                  </div>
                  <div>
                    <span className="text-stone-500 font-bold text-xs md:text-sm block mb-1">[4주]</span>
                    <p className="text-lg md:text-2xl font-bold text-stone-900">2026년 7월 26일 (일) - 8월 22일 (토)</p>
                  </div>
                </div>
              </div>
              <div className="p-8 md:p-12">
                <span className="text-brand font-bold uppercase tracking-widest text-lg md:text-xl mb-6 md:mb-8 block">연수비용</span>
                <div className="space-y-6 md:space-y-8">
                  <div>
                    <span className="text-stone-500 font-bold text-xs md:text-sm block mb-1">[2주]</span>
                    <p className="text-lg md:text-2xl font-bold text-stone-900">485만원 <span className="text-[10px] md:text-sm font-medium text-stone-500 ml-2">(불포함: 항공권, 개인용돈 등)</span></p>
                  </div>
                  <div>
                    <span className="text-stone-500 font-bold text-xs md:text-sm block mb-1">[4주]</span>
                    <p className="text-lg md:text-2xl font-bold text-stone-900">960만원 <span className="text-[10px] md:text-sm font-medium text-stone-500 ml-2">(불포함: 항공권, 개인용돈 등)</span></p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recommendation Section (이런 친구에게 추천해요) */}
      <section className="py-16 md:py-24 bg-[#FDFCFB] relative overflow-hidden">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="mb-12 md:mb-16 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center justify-center w-20 h-20 md:w-24 md:h-24 rounded-full border-4 border-stone-300 mb-8"
            >
              <Check size={48} className="text-stone-400" strokeWidth={3} />
            </motion.div>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-serif font-bold text-stone-800 tracking-tight"
            >
              이런 친구에게 <span className="italic text-brand underline decoration-brand/10 decoration-4 underline-offset-[-2px]">추천해요</span>
            </motion.h2>
          </div>
          
          <div className="bg-white/50 backdrop-blur-sm rounded-[3rem] p-10 md:p-16 shadow-xl shadow-stone-200/30 border border-stone-100">
            <div className="space-y-8 md:space-y-10">
              {[
                "✔ 글로벌 역량을 확장시키고 조기유학을 체험하고 싶은 친구",
                "✔ 영어를 공부가 아닌 경험으로 만나고 싶은 친구",
                "✔ 악기를 이미 배우고 있거나, 음악에 관심이 있는 친구",
                "✔ 합주와 공연을 통해 협동심과 자신감을 키우고 싶은 친구",
                "✔ 캐나다의 여름을 문화·교육·여행으로 채우고 싶은 친구"
              ].map((text, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-5 group"
                >
                  <div className="flex-grow">
                    <p className="text-xl md:text-2xl font-medium text-stone-700 leading-relaxed break-keep group-hover:text-brand transition-colors duration-300">
                      {text}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Consultation Section (문의하기) */}
      <section id="상담신청" className="py-12 md:py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 md:gap-24 items-start">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-brand font-bold uppercase tracking-[0.2em] text-sm mb-6 block">Contact Us</span>
              <h2 className="text-3xl md:text-6xl font-serif font-bold text-stone-900 mb-8 tracking-tight leading-[1.2] md:leading-tight">
                아이의 미래를 위한 <br/>
                <span className="italic underline decoration-brand/30 decoration-8 underline-offset-[-2px]">첫 걸음</span>
              </h2>
              <div className="space-y-8 text-base md:text-lg text-stone-500 leading-relaxed font-medium">
                <p>
                  캠프 프로그램에 대해 궁금하신 점이 있으신가요? <br/>
                  상세 브로셔 요청이나 개별 상담 신청을 남겨주시면 전문 컨설턴트가 24시간 이내에 연락드립니다.
                </p>
                <div className="space-y-4 pt-4">
                  <div className="flex items-center gap-4 text-stone-900">
                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-brand border border-stone-100 shadow-sm">
                      <Phone size={20} />
                    </div>
                    <span className="font-bold">010-6664-7332</span>
                  </div>
                  <div className="flex items-center gap-4 text-stone-900">
                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-brand border border-stone-100 shadow-sm">
                      <Sparkles size={20} />
                    </div>
                    <span className="font-bold">musicallaroundeducation@gmail.com</span>
                  </div>
                  <a href="http://pf.kakao.com/_uZRcn" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-stone-900 hover:text-brand transition-colors">
                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-brand border border-stone-100 shadow-sm">
                      <MessageSquare size={20} />
                    </div>
                    <span className="font-bold">카카오톡: 뮤직올어라운드</span>
                  </a>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-8 md:p-12 rounded-[2rem] md:rounded-[3rem] border border-stone-100 shadow-sm"
            >
              <ConsultationForm />
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

