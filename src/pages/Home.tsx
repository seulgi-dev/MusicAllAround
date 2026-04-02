import React from 'react';
import { motion } from 'motion/react';
import { Globe, ShieldCheck, MessageSquare, Music, CheckCircle2, Bus, Phone, ArrowRight, PlayCircle, Star, Sparkles, Check, Clock, Users, Plane } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ConsultationForm } from '../components/ConsultationForm';

export const Home = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/image/main.png" 
            alt="2026 Summer Global Music English Camp" 
            className="w-full h-full object-cover scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-stone-900/60 via-stone-900/40 to-stone-900/80" />
          <div className="absolute inset-0 bg-brand-dark/10 mix-blend-multiply" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full py-12 md:py-20">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="inline-flex items-center gap-2 py-2 px-5 rounded-full bg-white/10 border border-white/20 text-white text-sm font-bold mb-10 backdrop-blur-md">
                <Star size={14} className="text-brand fill-brand" />
                <span className="tracking-wide uppercase text-[10px]">2026 Music & English Performance Camp</span>
              </div>
              
              <h1 className="text-4xl md:text-7xl font-serif font-bold text-white leading-[1.15] mb-8 md:mb-10 tracking-tight">
                2026 SUMMER <br/>
                <span className="opacity-90">
                  음악으로 열고, <br/>
                  영어로 세상을 만나는 캠프
                </span>
              </h1>
              
              <div className="max-w-2xl space-y-6 mb-10 md:mb-12">
                <p className="text-lg md:text-2xl text-stone-100 leading-relaxed font-medium opacity-90">
                  아이의 영어가 성장하고, <br className="hidden md:block"/>
                  음악으로 자신감이 자라는 가장 특별한 여름
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-5">
                <Link to="/apply" className="bg-brand hover:bg-brand-dark text-white px-10 py-5 rounded-2xl font-bold text-lg transition-all hover:shadow-2xl hover:shadow-brand/30 hover:-translate-y-1 flex items-center justify-center gap-3">
                  캠프 신청 <ArrowRight size={20} />
                </Link>
                <a href="#상담신청" className="bg-white/10 hover:bg-white/20 text-white border border-white/20 px-10 py-5 rounded-2xl font-bold text-lg transition-all backdrop-blur-md flex items-center justify-center gap-3 hover:-translate-y-1">
                  상담 신청
                </a>
              </div>
            </motion.div>
          </div>
        </div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 hidden md:block"
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
            <div className="w-1 h-2 bg-white/50 rounded-full" />
          </div>
        </motion.div>
      </section>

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

      {/* Program Section - Redesigned with UI/UX Focus */}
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

          {/* Program Items Grid - Standardized sizes for consistency */}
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

      {/* Recommendation Section - Compact Checklist Style */}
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

      {/* Features Section - Bento Grid Style */}
      <section id="소개" className="py-12 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 md:gap-20 items-end mb-12 md:mb-24">
            <div>
              <motion.span 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="text-brand font-bold uppercase tracking-[0.2em] text-sm mb-4 block"
              >
                Why Toronto?
              </motion.span>
              <h2 className="text-3xl md:text-6xl font-serif font-bold text-stone-900 leading-[1.2] md:leading-tight tracking-tight">
                글로벌 교육 선호도 1위 <br/>
                <span className="italic text-stone-800 underline decoration-brand/30 decoration-8 underline-offset-[-2px] transition-all hover:decoration-brand/60">세계에서 가장 안전한 도시 토론토</span>
              </h2>
            </div>
            <p className="text-base md:text-xl text-stone-500 leading-relaxed max-w-lg font-medium">
              교육·문화·안전 면에서 세계적인 신뢰를 받는 토론토에서 <br/>
              음악과 영어를 동시에 경험하는 특별한 성장의 시간을 선물합니다.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: <Globe className="w-6 h-6" />,
                title: "세계 수준의 교육",
                desc: "캐나다 ON주의 명문 사립학교에서 우수한 학습 환경을 직접 경험합니다.",
                cardBg: "bg-brand-light border-brand/5",
                iconBg: "bg-white text-brand"
              },
              {
                icon: <ShieldCheck className="w-6 h-6" />,
                title: "안전한 국제 교육",
                desc: "쾌적하고 안전한 환경에서 진행되는 검증된 국제 교육 프로그램입니다.",
                cardBg: "bg-brand-light border-brand/5",
                iconBg: "bg-white text-brand"
              },
              {
                icon: <MessageSquare className="w-6 h-6" />,
                title: "살아있는 생활 영어",
                desc: "현지 체험을 통해 교실 영어를 실전 생활 영어로 자연스럽게 연결합니다.",
                cardBg: "bg-brand-light border-brand/5",
                iconBg: "bg-white text-brand"
              },
              {
                icon: <Music className="w-6 h-6" />,
                title: "글로벌 음악 경험",
                desc: "음악 활동과 현지 체험이 결합된 독창적인 글로벌 경험을 제공합니다.",
                cardBg: "bg-brand-light border-brand/5",
                iconBg: "bg-white text-brand"
              }
            ].map((feature, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={`group p-4 md:p-8 rounded-xl md:rounded-[2rem] ${feature.cardBg} border transition-all duration-500 hover:bg-white hover:shadow-2xl hover:shadow-stone-200/50`}
              >
                <div className={`w-9 h-9 md:w-14 md:h-14 ${feature.iconBg} rounded-lg md:rounded-2xl flex items-center justify-center mb-3 md:mb-6 group-hover:scale-110 transition-transform duration-500 shadow-sm`}>
                  {React.cloneElement(feature.icon as React.ReactElement, { className: "w-5 h-5 md:w-6 md:h-6" })}
                </div>
                <h3 className="text-lg md:text-xl font-bold text-stone-900 mb-2 md:mb-3">{feature.title}</h3>
                <p className="text-stone-500 leading-relaxed text-sm md:text-sm font-medium">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety & Trust Section */}
      <section id="안전관리" className="py-16 md:py-32 bg-stone-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-brand font-bold uppercase tracking-[0.2em] text-sm mb-4 block"
            >
              Safety & Trust
            </motion.span>
            <h2 className="text-3xl md:text-6xl font-serif font-bold text-stone-900 mb-6 md:mb-8 tracking-tight leading-[1.2] md:leading-tight">
              캠프 장소 및 안전 <br/>
              <span className="italic underline decoration-brand/30 decoration-8 underline-offset-[-2px]">부모 안심 포인트</span>
            </h2>
            <p className="text-base md:text-xl text-stone-500 leading-relaxed font-medium">
              부모님의 마음으로 철저하게 준비합니다. <br className="hidden md:block"/>
              안전은 타협할 수 없는 원칙이며, 아이들의 모든 순간을 전문 인력이 함께합니다.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {[
              {
                title: "세계적으로 안전한 도시",
                desc: "캐나다 토론토는 세계에서 가장 안전한 대도시 중 하나로 손꼽히며, 쾌적한 치안 환경을 자랑합니다.",
                icon: <Globe className="w-12 h-12 text-brand" />,
                point: "캐나다 토론토"
              },
              {
                title: "체계적인 일정 & 관리",
                desc: "24시간 상시 관리 시스템을 통해 아이들의 생활 패턴과 건강 상태를 세심하게 체크합니다.",
                icon: <Clock className="w-12 h-12 text-brand" />,
                point: "24시 상시 관리"
              },
              {
                title: "풍부한 경험의 교육진",
                desc: "현지 경험이 풍부한 베테랑 교육진이 프로그램을 직접 운영하며 아이들의 성장을 돕습니다.",
                icon: <Users className="w-12 h-12 text-brand" />,
                point: "전문 교육진 운영"
              },
              {
                title: "전 과정 동행 서비스",
                desc: "한국에서 캐나다 출입국까지 전 과정을 전문 인솔자가 동행하여 안전한 이동을 책임집니다.",
                icon: <Plane className="w-12 h-12 text-brand" />,
                point: "출입국 인솔 서비스"
              },
              {
                title: "전용 스쿨버스 운영",
                desc: "정식 계약된 전용 스쿨버스를 통해 등하교 및 모든 외부 활동 시 안전하고 편리하게 이동합니다.",
                icon: <Bus className="w-12 h-12 text-brand" />,
                point: "안전한 전용 운송"
              },
              {
                title: "완벽한 보험 시스템",
                desc: "여행자 보험부터 현지 책임 보험까지 철저한 보험 가입을 통해 만약의 상황에 완벽히 대비합니다.",
                icon: <ShieldCheck className="w-12 h-12 text-brand" />,
                point: "철저한 보험 가입"
              }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="relative group"
              >
                {/* Siren Icon Decoration */}
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 z-20">
                  <div className="relative">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg border border-stone-100 group-hover:scale-110 transition-transform duration-300">
                      <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center animate-pulse">
                        <div className="w-2 h-4 bg-white/40 rounded-full rotate-45" />
                      </div>
                    </div>
                    {/* Light rays */}
                    <div className="absolute -top-2 left-1/2 -translate-x-1/2 flex gap-1">
                      <div className="w-1 h-3 bg-orange-400/40 rounded-full -rotate-45" />
                      <div className="w-1 h-4 bg-orange-400/60 rounded-full" />
                      <div className="w-1 h-3 bg-orange-400/40 rounded-full rotate-45" />
                    </div>
                  </div>
                </div>

                <div className="bg-white border-2 border-stone-200 rounded-2xl p-8 pt-12 h-full flex flex-col items-center text-center transition-all duration-300 group-hover:border-brand/30 group-hover:shadow-xl group-hover:shadow-brand/5">
                  <h3 className="text-xl md:text-2xl font-bold text-stone-900 mb-6">{item.title}</h3>
                  <div className="mb-8 p-6 bg-stone-50 rounded-3xl group-hover:bg-brand-light transition-colors duration-300">
                    {item.icon}
                  </div>
                  <p className="text-stone-500 font-medium leading-relaxed">
                    {item.desc}
                  </p>
                  <div className="mt-auto pt-6">
                    <span className="inline-block px-4 py-1 bg-stone-100 text-stone-600 text-xs font-bold rounded-full uppercase tracking-wider">
                      {item.point}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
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
    </>
  );
};
