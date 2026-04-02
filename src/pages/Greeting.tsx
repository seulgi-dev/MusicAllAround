import React from 'react';
import { motion } from 'motion/react';

export const Greeting = () => {
  return (
    <div className="pt-24 md:pt-32">
      <section className="py-12 md:py-24 bg-stone-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 md:gap-20 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="order-2 lg:order-1"
            >
              <span className="text-brand font-bold uppercase tracking-[0.2em] text-sm mb-6 block">CEO Message</span>
              <h2 className="text-3xl md:text-5xl font-serif font-bold text-stone-900 mb-8 md:mb-10 leading-[1.2] md:leading-tight tracking-tight">
                “음악과 영어를 통해 <br/>
                <span className="italic">더 넓은 세상으로</span>”
              </h2>
              
              <div className="space-y-5 md:space-y-6 text-stone-600 text-base md:text-lg leading-relaxed font-medium">
                <p>안녕하세요,</p>
                <p>
                  저희는 음악을 사랑하고, 교육을 통해 세상이 더 넓어지기를 바라는 마음으로 이 길을 시작했습니다.
                </p>
                <p>
                  어릴 적부터 바이올린을 배우고, 중학교 시절 캐나다로 이민을 가서 바이올린을 전공하게 되었습니다. 그곳에서 접한 음악 교육은 한국에서 받았던 것과는 많은 차이가 있었고, 그 열린 분위기와 창의적인 접근 방식에 큰 감동을 받았습니다. 그 경험이 바로 <strong>MusicAllAround</strong>의 시작이었습니다.
                </p>
                <p>
                  음악은 단순히 악기를 배우는 것이 아닙니다. 저는 음악을 배우면서 영어를 빠르게 습득할 수 있었습니다. 음악을 통해 자연스럽게 영어와 친숙해졌고, 그 덕분에 언어 장벽을 넘어설 수 있었습니다. 음악을 배우면서 영어를 익히는 과정은 매우 자연스럽고 즐거웠으며, 이 경험을 많은 학생들에게도 제공하고 싶었습니다.
                </p>
                <p>
                  저희는 음악을 통해 영어를 배우고, 다양한 문화를 경험하며, 그 과정에서 자신감과 창의력을 키울 수 있는 기회를 제공하고자 합니다. 단순히 배우는 것에 그치지 않고, 학생들이 글로벌 무대에서 자신감을 가지고 꿈을 펼칠 수 있도록 돕는 것이 저희의 목표입니다.
                </p>
                <p>
                  이 길은 결코 혼자 갈 수 없습니다. 이 여정에 함께해 주신 분들의 신뢰와 응원 덕분에 저희는 지금까지 작은 걸음을 이어갈 수 있었습니다. 앞으로도, 여러분과 함께 성장하며 행복을 나누는 기업이 될 수 있도록 최선을 다하겠습니다.
                </p>
                <p>
                  학생들과 학부모님, 그리고 이 여정을 함께하는 모든 분들께 진심으로 감사드리며, <br/>
                  MusicAllAround와 함께하는 모든 순간이 특별한 경험이 되기를 진심으로 바랍니다.
                </p>
                <p className="pt-4 font-serif italic text-stone-900 text-xl">
                  감사합니다. <br/>
                  MusicAllAround 대표 Regina Kim 올림
                </p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="order-1 lg:order-2 relative max-w-[280px] md:max-w-none mx-auto lg:mx-0"
            >
              <div className="aspect-[3/4] rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl relative z-10">
                <img 
                  src="https://www.musicallaround.ca/wp-content/uploads/2025/11/CEO-Profile-683x1024.jpeg" 
                  alt="CEO Regina Kim" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -top-6 -right-6 md:-top-10 md:-right-10 w-full h-full bg-white rounded-[2rem] md:rounded-[3rem] -z-10 translate-x-2 translate-y-2 md:translate-x-4 md:translate-y-4 shadow-sm" />
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};
