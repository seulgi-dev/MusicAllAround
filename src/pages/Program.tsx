import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Phone, MessageSquare, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ConsultationForm } from '../components/ConsultationForm';

export const Program = () => {
  return (
    <div className="pt-24 md:pt-32 min-h-screen bg-stone-50">
      {/* Program Section */}
      <section id="프로그램" className="py-12 md:py-24 bg-brand-light relative overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-brand/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-1/4 h-1/4 bg-brand/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-10 md:gap-20 items-end mb-12 md:mb-24">
            <div>
              <motion.span 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="text-brand font-bold uppercase tracking-[0.2em] text-sm mb-4 block"
              >
                Our Program
              </motion.span>
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-3xl md:text-6xl font-serif font-bold text-stone-900 leading-[1.2] md:leading-tight tracking-tight"
              >
                이 캠프는 단순한 <br/>
                <span className="italic text-brand">어학 연수가 아닙니다</span>
              </motion.h2>
            </div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <p className="text-base md:text-xl text-stone-500 leading-relaxed max-w-lg font-medium">
                아이들이 다양한 활동과 경험 속에서  <br/>
                스스로 성장할 수 있도록 설계된 <span className="text-stone-900 font-bold underline decoration-brand/30 underline-offset-4">경험 중심 프로그램</span>입니다. 
                 <br/> <br/>
                 영어는 교재 속 공부가 아니라  <br/>
                 실제 활동 속에서 자연스럽게 익히는 언어가 됩니다.
              </p>
            </motion.div>
          </div>

          {/* Program Items Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Item 1: Music Ensemble */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="h-[400px] md:h-[480px] rounded-[2.5rem] overflow-hidden relative group"
            >
              <img 
                src="https://images.unsplash.com/photo-1514119412350-e174d90d280e?q=80&w=2070&auto=format&fit=crop" 
                alt="Music Ensemble" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900/90 via-stone-900/20 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl md:text-3xl">🎼</span>
                  <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight">음악 합주 & 앙상블 수업</h3>
                </div>
                <p className="text-white/80 font-medium text-sm md:text-base">함께 소리를 맞추며 협동심과 리더십을 배우는 캠프의 핵심 활동입니다.</p>
              </div>
            </motion.div>

            {/* Item 2: Communication */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="h-[400px] md:h-[480px] rounded-[2.5rem] overflow-hidden relative group"
            >
              <img 
                src="https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=2070&auto=format&fit=crop" 
                alt="Communication" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900/90 via-stone-900/20 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl md:text-3xl">🗣</span>
                  <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight">의사소통 중심 영어 수업</h3>
                </div>
                <p className="text-white/80 font-medium text-sm md:text-base">실제 상황에서 바로 사용하는 실전 영어를 익힙니다.</p>
              </div>
            </motion.div>

            {/* Item 3: Culture */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="h-[400px] md:h-[480px] rounded-[2.5rem] overflow-hidden relative group"
            >
              <img 
                src="https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?q=80&w=2070&auto=format&fit=crop" 
                alt="Toronto Culture" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900/90 via-stone-900/20 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl md:text-3xl">🌍</span>
                  <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight">글로벌 문화·도시 체험</h3>
                </div>
                <p className="text-white/90 text-sm font-medium">토론토의 랜드마크와 문화를 직접 경험하며 시야를 넓힙니다.</p>
              </div>
            </motion.div>

            {/* Item 4: RCM */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="h-[400px] md:h-[480px] rounded-[2.5rem] overflow-hidden relative group"
            >
              <img 
                src="https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?q=80&w=2070&auto=format&fit=crop" 
                alt="RCM Music" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-brand/60 mix-blend-multiply group-hover:bg-brand/40 transition-colors duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900/90 via-transparent to-transparent" />
              <div className="absolute bottom-8 left-8 right-8 text-white">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl md:text-3xl">🎓</span>
                  <h3 className="text-xl md:text-2xl font-bold tracking-tight">RCM 국제 음악 자격증 과정</h3>
                </div>
                <span className="inline-block px-3 py-1 bg-white/20 rounded-full text-[10px] font-bold uppercase tracking-widest mb-3 backdrop-blur-sm">Optional Program</span>
                <p className="text-white/90 text-sm font-medium">세계적으로 인정받는 자격증을 취득할 수 있는 특별한 기회입니다.</p>
              </div>
            </motion.div>

            {/* Item 5: Concert */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="h-[400px] md:h-[480px] rounded-[2.5rem] overflow-hidden relative group"
            >
              <img 
                src="https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=2070&auto=format&fit=crop" 
                alt="Final Concert" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand/90 via-brand/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />
              <div className="absolute bottom-8 left-8 right-8">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl md:text-3xl">🎤</span>
                  <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight">파이널 콘서트 & 쇼케이스</h3>
                </div>
                <p className="text-white/80 text-sm font-medium">캠프의 대미를 장식하는 화려한 무대, 주인공은 바로 아이들입니다.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Schedule Section */}
      <section id="일정" className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-brand font-bold uppercase tracking-[0.2em] text-sm mb-4 block"
            >
              Camp Schedule
            </motion.span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-stone-900 tracking-tight">캠프 일정 안내</h2>
          </div>

          {/* Typical Day - Dark Blue Style mimicking the image */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-[#1a365d] rounded-[2.5rem] p-8 md:p-16 text-white mb-16 shadow-xl relative overflow-hidden"
          >
            {/* Decorative background text */}
            <div className="absolute top-0 right-0 text-white/5 font-serif font-bold text-9xl -translate-y-1/4 translate-x-1/4 select-none pointer-events-none">
              DAILY
            </div>

            <div className="text-center mb-12 relative z-10">
              <h3 className="text-2xl md:text-4xl font-bold mb-4 tracking-tight">
                SCHEDULE OF A <span className="text-orange-500">TYPICAL DAY</span>
              </h3>
              <div className="w-24 h-1.5 bg-orange-500 mx-auto rounded-full" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-16 relative z-10">
              {[
                { time: "07:30 – 08:30", activity: "아침 식사" },
                { time: "08:30 – 14:30", activity: "ESL 영어 수업" },
                { time: "14:30 - 16:00", activity: "음악 레슨 / 마스터클래스" },
                { time: "16:00 – 17:30", activity: "비교과 활동 (Co-Curricular Activities)" },
                { time: "18:00 – 18:45", activity: "저녁 식사" },
                { time: "19:00 – 20:30", activity: "저녁 프로그램 & 단체 활동 / 공연·프로젝트 리허설" },
                { time: "20:30 – 21:30", activity: "개인 시간 & 커뮤니티 교류 시간" },
                { time: "22:00", activity: "취침 (Lights Out)" },
              ].map((item, idx) => (
                <div key={idx} className="text-center group">
                  <div className="text-xl md:text-2xl font-bold mb-2 text-white group-hover:text-orange-400 transition-colors">{item.time}</div>
                  <div className="text-white/70 text-sm md:text-base font-medium leading-tight">{item.activity}</div>
                  {idx < 7 && <div className="mt-6 h-px bg-white/10 w-12 mx-auto lg:hidden" />}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Activities & Excursions Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {/* Afternoon & Weekend Activities */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-stone-50 rounded-[2.5rem] p-8 md:p-12 border border-stone-100 shadow-sm"
            >
              <h3 className="text-xl md:text-2xl font-bold text-stone-900 mb-8 flex flex-col gap-1">
                <span className="text-orange-500 font-serif italic text-lg">오후 · 주말 체험 활동 및 견학 프로그램</span> 
                <span className="text-brand font-bold uppercase text-sm tracking-widest">Culture · Experience · Tour</span>
              </h3>
              <div className="grid grid-cols-1 gap-y-4 text-sm md:text-base text-stone-600 font-medium">
                {[
                  "영어 스피치 & 디베이트 프로그램", "음악 앙상블 & 공연 프로그램", "글로벌 문화 체험",
                  "자신감과 표현력 성장", "문화·체험·관광", "토론토 오케스트라 공연 관람",
                  "리플리 수족관 (Ripley’s Aquarium of Canada)", "캐나다 원더랜드", "리틀 캐나다",
                  "나이아가라 온 더 레이크", "포트 조지", "트리탑 트레킹"
                ].map((act, idx) => (
                  <div key={idx} className="flex items-start gap-3 group">
                    <div className="mt-1.5 w-2 h-2 rounded-full bg-brand/30 group-hover:bg-brand transition-colors shrink-0" />
                    <span className="group-hover:text-stone-900 transition-colors">{act}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Excursions & Tours */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-stone-50 rounded-[2.5rem] p-8 md:p-12 border border-stone-100 shadow-sm"
            >
              <h3 className="text-xl md:text-2xl font-bold text-stone-900 mb-8 flex flex-col gap-1">
                <span className="text-orange-500 font-serif italic text-lg">도시 및 명소 탐방 / 스포츠 및 대학 캠퍼스 투어</span> 
                <span className="text-brand font-bold uppercase text-sm tracking-widest">City Tour & Campus Visit</span>
              </h3>
              <div className="grid grid-cols-1 gap-y-4 text-sm md:text-base text-stone-600 font-medium">
                {[
                  "토론토 다운타운", "CN 타워", "하버프론트", "나이아가라 폭포",
                  "혼블로워 크루즈", "클리프턴 힐", "데이브 앤 버스터스 아케이드",
                  "카사 로마 성", "토론토 블루제이스 야구 경기 관람", "카누 체험",
                  "트램펄린 파크", "토론토 대학 캠퍼스 투어", "맥마스터 대학교 캠퍼스 투어",
                  "OCAD 대학교 캠퍼스 투어"
                ].map((tour, idx) => (
                  <div key={idx} className="flex items-start gap-3 group">
                    <div className="mt-1.5 w-2 h-2 rounded-full bg-brand/30 group-hover:bg-brand transition-colors shrink-0" />
                    <span className="group-hover:text-stone-900 transition-colors">{tour}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Notice Section */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-stone-100/50 rounded-3xl p-8 md:p-10 border border-stone-200"
          >
            <h3 className="text-lg font-bold text-stone-900 mb-4 flex items-center gap-2">
              <span className="text-brand">📌</span> 안내 사항
            </h3>
            <ul className="space-y-2 text-stone-600 font-medium text-sm md:text-base">
              <li>※ 오리엔테이션 스케줄은 추후 별도로 공지해 드리겠습니다.</li>
              <li>※ 주 1회 체험학습이 진행되며, 모든 견학 및 액티비티 일정은 현지 사정 및 기상 상황에 따라 변경될 수 있습니다.</li>
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Consultation Form Section */}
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

      {/* CTA Section */}
      <section className="py-20 md:py-40 text-center relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/image/cta.png" 
            alt="CTA Background" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-stone-900/20" />
        </div>

        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-7xl font-serif font-bold text-white mb-6 md:mb-10 leading-tight tracking-tight drop-shadow-lg">
              아이의 인생을 바꿀 <br/>
              <span className="italic">특별한 여름</span>
            </h2>
            <p className="text-lg md:text-2xl text-white/80 mb-10 md:mb-16 leading-relaxed font-medium">
              2026년 여름, 토론토에서 펼쳐질 놀라운 변화의 주인공이 되어보세요. <br className="hidden md:block"/>
              선착순 마감되오니 지금 바로 상담을 신청하세요.
            </p>
              <div className="flex flex-col sm:flex-row gap-5 justify-center">
                <Link to="/apply" className="bg-brand hover:bg-brand-dark text-white px-12 py-6 rounded-[2rem] font-bold text-xl transition-all hover:scale-105 shadow-2xl shadow-brand/20 active:scale-95">
                  캠프 신청하기
                </Link>
                <a href="#상담신청" className="bg-white/10 hover:bg-white/20 text-white border border-white/20 backdrop-blur-md px-12 py-6 rounded-[2rem] font-bold text-xl transition-all hover:scale-105 active:scale-95 flex items-center justify-center">
                  상담 및 브로셔 신청
                </a>
              </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};
