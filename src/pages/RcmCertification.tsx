import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, CheckCircle2, BookOpen, Music, Star, Globe, ExternalLink, Layers, Target, TrendingUp, Heart, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';

export const RcmCertification = () => {
  return (
    <div className="pt-24 md:pt-32 min-h-screen bg-stone-50">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?q=80&w=2070&auto=format&fit=crop" 
            alt="RCM Background" 
            className="w-full h-full object-cover opacity-10"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-stone-50 via-transparent to-stone-50" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-brand font-bold uppercase tracking-[0.3em] text-sm mb-6 block"
            >
              RCM Certification Program
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-7xl font-serif font-bold text-stone-900 mb-8 leading-tight tracking-tight"
            >
              세계가 인정하는 <br/>
              <span className="italic text-brand">음악 자격증, RCM</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg md:text-2xl text-stone-500 leading-relaxed font-medium mb-12"
            >
              <span className="text-stone-900 font-bold underline decoration-brand/30 underline-offset-8">캐나다 왕립 음악원(Royal Conservatory of Music)</span>의 <br className="hidden md:block"/>
              공신력 있는 커리큘럼을 통해 글로벌 음악 인재로 거듭납니다.
            </motion.p>
          </div>
        </div>
      </section>

      {/* What is RCM? */}
      <section className="py-20 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-2 text-brand font-bold mb-6">
                <Music size={20} />
                <span className="tracking-widest uppercase text-sm">About RCM</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-serif font-bold text-stone-900 mb-8 leading-tight">
                <span className="text-brand block text-lg mb-2 uppercase tracking-widest">Royal Conservatory of Music</span>
                캐나다 왕립 음악원 자격증
              </h2>
              <div className="space-y-6 text-lg text-stone-600 leading-relaxed font-medium">
                <p>
                  <span className="text-stone-900 font-bold">RCM(Royal Conservatory of Music)</span>은 캐나다 왕립 음악원이 운영하는 국제 공인 음악 교육 및 평가 시스템입니다.
                </p>
                <p>
                  RCM 시험은 연주 실력뿐 아니라 기초 테크닉, 음악적 표현력, 이론 이해도를 종합적으로 평가하며, 현재의 음악 실력을 객관적인 국제 기준으로 증명할 수 있는 자격증입니다.
                </p>
                <p className="text-stone-900 font-bold">
                  단순히 “얼마나 오래 배웠는가”가 아닌, 지금 이 순간의 실력을 공식 기록으로 남길 수 있다는 점에서 전 세계 음악 교육 현장에서 신뢰받고 있습니다.
                </p>
                <div className="pt-4">
                  <a 
                    href="https://www.rcmusic.com/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-brand hover:text-brand-dark font-bold border-b-2 border-brand/20 pb-1 transition-all"
                  >
                    RCM 공식 홈페이지 방문하기 <ExternalLink size={16} />
                  </a>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1511379938547-c1f69419868d?q=80&w=2070&auto=format&fit=crop" 
                  alt="RCM Student" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-10 -left-10 bg-brand p-10 rounded-[2rem] text-white shadow-xl hidden md:block">
                <Award size={48} className="mb-4" />
                <div className="text-2xl font-bold">Global Standard</div>
                <div className="opacity-80">Music Education</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why RCM? */}
      <section className="py-20 md:py-32 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-stone-900 mb-6">왜 RCM 자격증이 중요한가요?</h2>
            <p className="text-lg text-stone-500 font-medium">글로벌 무대에서 아이의 음악적 성취를 증명하는 가장 확실한 방법입니다.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Globe,
                title: "국제적으로 인정받는 공신력",
                desc: "RCM 자격증은 캐나다를 비롯해 북미와 여러 국가에서 공인된 음악 평가 기준으로, 해외 학교·캠프·대학 진학 시 음악 실력을 증명하는 자료로 활용할 수 있습니다. 국내외 어디서든 통용되는 국제 음악 성취 기록입니다."
              },
              {
                icon: Layers,
                title: "체계적인 단계별 성장 시스템",
                desc: "RCM은 Preparatory Level부터 ARCT 과정까지 명확한 단계와 목표를 제시합니다. 학생은 자신의 실력에 맞는 레벨에서 시작해 무리 없이 다음 단계로 성장할 수 있습니다."
              },
              {
                icon: CheckCircle2,
                title: "공식 성적표와 인증서 발급",
                desc: "시험 결과는 단순 합격 여부가 아닌 세부 항목별 평가가 담긴 공식 성적표(Report Card)로 제공됩니다. 이는 학생의 강점과 보완점을 명확히 보여주는 소중한 학습 기록이 됩니다."
              }
            ].map((benefit, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-10 rounded-[2.5rem] border border-stone-100 shadow-sm hover:shadow-xl transition-all hover:-translate-y-2"
              >
                <div className="w-16 h-16 rounded-2xl bg-brand-light flex items-center justify-center text-brand mb-8">
                  <benefit.icon size={32} />
                </div>
                <h3 className="text-2xl font-bold text-stone-900 mb-4">{benefit.title}</h3>
                <p className="text-stone-500 leading-relaxed font-medium">{benefit.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Level System */}
      <section className="py-20 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-stone-900 mb-6">RCM 레벨 체계 한눈에 보기</h2>
            <p className="text-lg text-stone-500 font-medium">RCM 시험은 연령이 아닌 실력 기준으로 진행됩니다.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              { level: "Preparatory", title: "기초 단계", desc: "음악 학습의 기초 단계" },
              { level: "Level 1–4", title: "기초 ~ 초중급", desc: "기초 ~ 초중급 과정" },
              { level: "Level 5–8", title: "중급 과정", desc: "중급 과정" },
              { level: "Level 9–10", title: "고급 과정", desc: "고급 과정" },
              { level: "ARCT", title: "최상위 과정", desc: "전문 연주자·교육자 수준의 최상위 과정" },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-stone-50 p-8 rounded-3xl border border-stone-100 text-center group hover:bg-brand transition-colors duration-500"
              >
                <div className="text-brand font-bold text-sm mb-4 group-hover:text-white/80 transition-colors uppercase tracking-widest">{item.level}</div>
                <h4 className="text-xl font-bold text-stone-900 mb-2 group-hover:text-white transition-colors">{item.title}</h4>
                <p className="text-stone-500 text-sm font-medium group-hover:text-white/70 transition-colors">{item.desc}</p>
              </motion.div>
            ))}
          </div>
          <p className="mt-12 text-center text-stone-400 font-medium italic">
            * 각 레벨은 명확한 목표와 평가 기준을 가지고 있어 학생과 학부모 모두 학습 방향을 쉽게 이해할 수 있습니다.
          </p>
        </div>
      </section>

      {/* Curriculum */}
      <section className="py-20 md:py-32 bg-[#1a365d] text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-white/5 -skew-x-12 translate-x-1/4" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-serif font-bold mb-8 leading-tight">
                RCM 자격증 <br/> 취득 과정 안내
              </h2>
              <p className="text-white/70 text-lg mb-12 font-medium">
                RCM 과정은 시험만을 위한 단기 준비가 아닌, 음악 실력을 탄탄히 쌓아가는 과정 속에서 자연스럽게 시험을 대비합니다.
              </p>
              
              <div className="space-y-6">
                <h4 className="text-xl font-bold text-orange-500 mb-4">커리큘럼 구성</h4>
                {[
                  "개인 맞춤 전공 악기 레슨",
                  "스케일·아르페지오 등 테크닉 트레이닝",
                  "RCM 지정 레퍼토리 집중 지도",
                  "레벨별 필수 음악 이론 학습",
                  "음악적 표현력과 해석 지도",
                  "실전 시험 대비 모의 평가 및 피드백"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-4">
                    <div className="w-6 h-6 rounded-full bg-orange-500 flex items-center justify-center text-[10px] font-bold shrink-0">{idx + 1}</div>
                    <span className="text-lg font-medium">{item}</span>
                  </div>
                ))}
                <p className="mt-6 text-white/60 text-sm italic">
                  * 학생의 현재 실력과 목표 레벨에 따라 학습 속도와 방향을 세심하게 조정합니다.
                </p>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-[3rem] p-10 md:p-16 border border-white/20">
              <h3 className="text-2xl md:text-3xl font-bold mb-10 flex items-center gap-3">
                <Target className="text-orange-500" />
                이런 학생에게 추천합니다
              </h3>
              <div className="space-y-6">
                {[
                  "음악을 체계적으로 배우고 싶은 학생",
                  "목표 있는 연습 습관을 만들고 싶은 학생",
                  "국제 기준의 음악 실력을 인증받고 싶은 학생",
                  "해외 진학이나 국제 프로그램을 고려하는 학생",
                  "취미를 넘어 음악적 성취를 경험하고 싶은 학생"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-4 group">
                    <div className="mt-1 w-6 h-6 rounded-lg bg-white/10 flex items-center justify-center group-hover:bg-orange-500 transition-colors">
                      <CheckCircle2 size={14} />
                    </div>
                    <span className="text-lg font-medium text-white/90">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Outcome & Differentiation */}
      <section className="py-20 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Outcome */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-stone-50 p-12 rounded-[3rem] border border-stone-100"
            >
              <div className="w-14 h-14 rounded-2xl bg-brand/10 flex items-center justify-center text-brand mb-8">
                <TrendingUp size={28} />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-stone-900 mb-8">RCM 자격증 취득 후 <br/> 얻을 수 있는 것</h3>
              <p className="text-stone-500 mb-8 font-medium">RCM 과정을 통해 학생은 단순한 시험 결과를 넘어 다음과 같은 성장을 경험하게 됩니다.</p>
              <ul className="space-y-5">
                {[
                  "국제 공인 음악 성적표 및 인증서",
                  "객관적으로 증명된 음악 실력",
                  "무대와 시험을 통한 자신감",
                  "음악적 사고력과 표현력 향상",
                  "장기적인 학습 동기와 목표 의식"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-stone-600 font-medium">
                    <div className="w-1.5 h-1.5 rounded-full bg-brand" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-8 text-stone-400 text-sm italic">
                * RCM 자격증은 아이의 음악 여정을 공식적인 기록으로 남기는 중요한 이정표가 됩니다.
              </p>
            </motion.div>

            {/* Differentiation */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-brand-light p-12 rounded-[3rem] border border-brand/10"
            >
              <div className="w-14 h-14 rounded-2xl bg-brand flex items-center justify-center text-white mb-8">
                <Heart size={28} />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-stone-900 mb-8">RCM 프로그램의 차별화</h3>
              <p className="text-stone-600 mb-8 font-medium">RCM 프로그램은 시험 합격만을 목표로 하지 않습니다. 아이의 음악적 성장과 균형을 가장 중요하게 생각합니다.</p>
              <ul className="space-y-6">
                {[
                  { title: "맞춤 지도", desc: "개별 레벨 진단을 통한 맞춤 지도" },
                  { title: "코칭 시스템", desc: "연습 방법과 목표 설정까지 함께 코칭" },
                  { title: "표현 중심", desc: "기술뿐 아니라 음악적 표현과 해석 중시" },
                  { title: "실전 강화", desc: "발표·연주 경험을 통한 실전 감각 강화" }
                ].map((item, idx) => (
                  <li key={idx} className="group">
                    <div className="text-brand font-bold mb-1">{item.title}</div>
                    <div className="text-stone-600 font-medium">{item.desc}</div>
                  </li>
                ))}
              </ul>
              <div className="mt-10 p-6 bg-white/50 rounded-2xl border border-white/50 text-stone-800 font-bold italic text-center">
                "시험은 하나의 과정이며, 그 과정 속에서 <br/> 아이가 성장하는 것이 가장 중요한 가치입니다."
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-stone-50 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-stone-900 mb-8 leading-tight">
              상담 및 문의 안내 <br/>
              <span className="text-2xl md:text-3xl text-stone-500 block mt-4 font-sans">음악 실력을 세계가 인정하는 기준으로 남겨보세요.</span>
            </h2>
            <p className="text-lg md:text-xl text-stone-500 mb-12 font-medium">
              RCM 국제 음악 자격증 취득 과정에 대해 보다 자세한 상담을 원하시면 언제든 문의해 주세요.
            </p>
            <div className="flex flex-col sm:flex-row gap-5 justify-center">
              <Link to="/program?type=레벨진단#상담신청" className="bg-brand hover:bg-brand-dark text-white px-12 py-6 rounded-[2rem] font-bold text-xl transition-all hover:scale-105 shadow-2xl shadow-brand/20 active:scale-95">
                레벨 진단 상담 신청하기
              </Link>
              <Link to="/program?type=RCM과정#상담신청" className="bg-white hover:bg-stone-100 text-stone-900 border border-stone-200 px-12 py-6 rounded-[2rem] font-bold text-xl transition-all hover:scale-105 active:scale-95 flex items-center justify-center">
                RCM 과정 문의하기
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};
