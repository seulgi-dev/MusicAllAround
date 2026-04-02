import React from 'react';
import { motion } from 'motion/react';
import { Music, Theater, Sparkles } from 'lucide-react';

export const Services = () => {
  return (
    <div className="pt-24 md:pt-32">
      <section className="py-12 md:py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 md:gap-20 items-center mb-16 md:mb-32">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <span className="text-brand font-bold uppercase tracking-[0.2em] text-sm mb-6 block">Our Business</span>
              <h2 className="text-3xl md:text-6xl font-serif font-bold text-stone-900 mb-6 md:mb-8 tracking-tight leading-[1.2] md:leading-tight">
                교육을 넘어선 <br/>
                <span className="italic">특별한 동반자</span>
              </h2>
              <div className="space-y-5 md:space-y-6 text-base md:text-xl text-stone-500 leading-relaxed font-medium">
                <p>
                  MusicAllAround는 음악과 교육을 융합한 창의적인 프로그램을 통해, 학생들이 글로벌 사회에서 자신감을 가지고 성장할 수 있도록 돕는 교육·문화 기획 기업입니다.
                </p>
                <p>
                  영어 음악 캠프, 문화 교류 활동 등 다양한 프로그램을 통해 단순한 지식 전달을 넘어 음악을 통한 영어 학습, 다양한 문화 경험, 그리고 글로벌 무대에서의 실전 기회를 제공합니다.
                </p>
                <p>
                  진정성과 책임감을 바탕으로, 교육을 넘어선 경험을 제공하는 신뢰할 수 있는 동반자가 되겠습니다.
                </p>
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="rounded-2xl md:rounded-[3rem] overflow-hidden shadow-2xl aspect-[16/9] md:aspect-video lg:aspect-square"
            >
              <img 
                src="/image/main2.png" 
                alt="Music Education" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                id: "01",
                icon: <Music className="w-6 h-6" />,
                title: "Music All Around",
                desc: "음악과 영어를 동시에 배우는 특별한 해외 캠프. 현지 오케스트라와의 합동 공연 및 버스킹 등 다채로운 실전 경험을 통해 글로벌 무대에서의 자신감을 얻습니다."
              },
              {
                id: "02",
                icon: <Theater className="w-6 h-6" />,
                title: "공연 기획 및 운영",
                desc: "국내외 음악 공연을 기획하고 리허설, 공연, 버스킹 활동을 통해 실제 무대 경험을 제공합니다. 팀워크와 협력의 중요성을 배우며 실력을 한 단계 끌어올립니다."
              },
              {
                id: "03",
                icon: <Sparkles className="w-6 h-6" />,
                title: "문화 예술 교류 활동",
                desc: "다양한 문화적 배경을 가진 학생들과의 교류를 통해 글로벌 감각을 기릅니다. 직접적인 문화 체험을 통해 이해와 다양성 존중을 배우는 기회를 마련합니다."
              }
            ].map((service, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group p-5 md:p-10 rounded-xl md:rounded-[2.5rem] bg-brand-light border border-brand/5 hover:bg-white hover:shadow-2xl hover:shadow-stone-200/50 transition-all duration-500 flex flex-col h-full"
              >
                <div className="flex justify-between items-start mb-4 md:mb-8">
                  <div className="w-9 h-9 md:w-14 md:h-14 bg-white text-brand rounded-lg md:rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-500 shadow-sm">
                    {React.cloneElement(service.icon as React.ReactElement, { className: "w-5 h-5 md:w-6 md:h-6" })}
                  </div>
                  <span className="text-stone-200 font-serif font-bold text-xl md:text-4xl group-hover:text-brand-light transition-colors">{service.id}</span>
                </div>
                <h3 className="text-lg md:text-2xl font-bold text-stone-900 mb-2 md:mb-4">{service.title}</h3>
                <p className="text-stone-500 leading-relaxed text-sm md:text-base font-medium flex-grow">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
