import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Music, Globe, ClipboardList, ShieldCheck, Plane } from 'lucide-react';

export const Faq = () => {
  type TabType = 'camp' | 'rcm' | 'operation' | 'safety' | 'visa';
  const [activeTab, setActiveTab] = useState<TabType>('camp');
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const faqSectionRef = useRef<HTMLDivElement>(null);

  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab);
    setOpenFaq(null);
    
    // Scroll to the top of the FAQ section with an offset for the sticky header
    if (faqSectionRef.current) {
      const yOffset = -120; 
      const y = faqSectionRef.current.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const campFaqs = [
    {
      question: "캠프 기간은 어떻게 되나요?",
      answer: "2026년 여름 시즌 캠프는 2주 과정과 4주 과정으로 운영됩니다. 자세한 일정은 프로그램 안내 페이지를 참고해 주세요."
    },
    {
      question: "음악 전공자가 아니어도 참여 가능한가요?",
      answer: "네, 가능합니다. 음악을 사랑하고 배우고 싶은 열정이 있는 학생이라면 초보자부터 전공 준비생까지 모두 환영합니다. 수준별 맞춤 레슨이 진행됩니다."
    },
    {
      question: "이 캠프는 어떤 학생에게 적합한가요?",
      answer: "악기를 배우고 있거나 음악에 관심이 있는 학생, 그리고 영어를 실제 환경 속에서 경험하고 싶은 학생에게 적합합니다. 합주, 공연, 프로젝트 활동을 통해 음악과 영어를 함께 경험하는 프로그램입니다."
    },
    {
      question: "몇 살부터 참여할 수 있나요?",
      answer: "본 캠프는 초등학생부터 중학생까지 참여할 수 있습니다. 음악 경험이 있는 학생뿐 아니라 음악에 관심이 있는 학생도 참여 가능합니다."
    },
    {
      question: "캠프에 참여하면 어떤 경험을 얻을 수 있나요?",
      answer: "학생들은 음악을 통해 협력과 표현력을 배우고, 영어를 실제 환경 속에서 사용하며 글로벌 감각과 자신감을 키우는 경험을 하게 됩니다. 단순한 어학 연수가 아니라, 다양한 활동과 경험 속에서 스스로 성장하도록 설계된 프로그램입니다."
    }
  ];

  const operationFaqs = [
    {
      question: "캠프 기간 중 외부 외출이 가능한가요?",
      answer: "학생들의 안전과 프로그램 집중도를 위해 공식적인 필드 트립 일정을 제외한 개인적인 외부 외출은 제한됩니다. 부모님 동반 시에도 사전에 운영본부와 협의가 필요합니다."
    },
    {
      question: "영어 수업은 어떻게 진행되나요?",
      answer: "영어는 교실 수업뿐 아니라 프로젝트 활동, 팀 활동, 미션형 프로그램을 통해 자연스럽게 사용하게 됩니다. 학생들이 실제 상황 속에서 영어로 소통하는 경험을 하도록 설계되어 있습니다."
    },
    {
      question: "캠프에서 어떤 음악 프로그램이 진행되나요?",
      answer: "개인 레슨, 앙상블 수업, 합주 리허설, 공연 준비 등 다양한 음악 프로그램이 진행됩니다. 학생들은 협력과 소통을 통해 음악을 함께 완성하는 경험을 하게 됩니다."
    },
    {
      question: "음악 실력이 어느 정도여야 하나요?",
      answer: "기본적인 악기 연주 경험이 있는 학생을 권장하지만, 학생의 수준에 맞는 수업과 앙상블 활동이 진행되므로 다양한 레벨의 학생이 참여할 수 있습니다."
    },
    {
      question: "하루 일정은 어떻게 구성되나요?",
      answer: "오전에는 영어 수업과 음악 수업이 진행되며, 오후에는 앙상블 활동, 리허설, 문화 체험 프로그램 등이 진행됩니다. 하루의 흐름 안에서 영어와 음악, 그리고 다양한 경험이 자연스럽게 연결되도록 구성되어 있습니다."
    },
    {
      question: "공연 기회도 있나요?",
      answer: "네. 캠프 기간 동안 학생들은 앙상블 공연 또는 발표회를 통해 준비한 음악을 실제 무대에서 연주할 기회를 갖게 됩니다. 무대 경험을 통해 자신감과 성취감을 키울 수 있습니다."
    },
    {
      question: "부모에게 소식은 어떻게 전달되나요?",
      answer: "캠프 기간 동안 학생들의 주요 일정과 생활 모습은 정해진 방식에 따라 학부모님께 안내될 예정입니다. 필요 시 공지사항, 일정 안내, 주요 활동 내용 등을 통해 부모님께 학생들의 캠프 생활을 공유해 드립니다."
    }
  ];

  const safetyFaqs = [
    {
      question: "캠프가 진행되는 곳의 주변 환경은 안전한가요?",
      answer: "캠프가 진행되는 토론토는 캐나다를 대표하는 안전하고 쾌적한 세계적인 도시입니다. 다문화가 조화롭게 공존하며, 교육과 문화 인프라가 잘 갖춰져 있어 학생과 가족이 생활하기에 안정적인 환경을 갖추고 있습니다. 처음 부모님 곁을 떠나는 아이들도 상시 인솔 및 관리 체계와 캠프 스태프 및 담당 교사의 세심한 지도 속에서 안심하고 캠프 생활에 적응할 수 있도록 운영됩니다."
    },
    {
      question: "캠프 기간 동안 학생들은 어떻게 관리되나요?",
      answer: "캠프 운영진과 인솔자는 24시간 학생 관리 시스템을 통해 학생들의 생활과 안전을 관리합니다. 모든 일정은 체계적으로 운영되며, 외부 활동 및 이동 시에도 캠프 스태프가 함께 동행합니다."
    },
    {
      question: "식사는 어떻게 제공되나요?",
      answer: "아이들의 성장과 건강을 고려한 하루 3식이 제공됩니다. 식단은 캐나다 현지식과 한식을 균형 있게 구성하여 낯선 음식에 대한 부담을 줄이면서도 다양한 식문화를 자연스럽게 경험할 수 있도록 운영될 예정입니다."
    },
    {
      question: "용돈은 어떻게 쓰나요?",
      answer: "체험 활동 및 견학 프로그램을 위해 캐나다 달러 총 300불을 준비해 주시면 됩니다. 정해진 금액 안에서 학생들이 용돈을 무리 없이 사용할 수 있도록 인솔 교사가 관리합니다. 추가 용돈을 위한 신용카드나 별도의 현금은 캠프 측에서 관리가 어려운 점 양해 부탁드립니다."
    },
    {
      question: "빨래는 어떻게 해야 하나요?",
      answer: "기숙사 내에는 유료 세탁실이 마련되어 있으며, 세탁은 주 1~2회 일정에 맞추어 진행됩니다. 캠프 시작 시 기숙사 이용 방법과 세탁 절차는 캠프 스태프가 직접 안내합니다. 아이들의 자립심과 건강한 생활 습관 형성을 위해, 세탁 후 옷 정리는 학생 스스로 할 수 있도록 출국 전 간단한 연습을 권장드립니다. 또한 야외 활동이나 수업 중 옷이 젖는 등 즉시 세탁이 필요한 상황이 발생할 경우에는, 학생이 캠프 스태프에게 바로 알릴 수 있도록 사전에 안내해 주시기 바랍니다."
    },
    {
      question: "캠프가 진행되는 토론토의 날씨는 어떤가요? 옷은 어떻게 준비해야 하나요?",
      answer: "캠프가 진행되는 토론토의 여름은 한국의 초여름~초가을과 비슷한 기온(약 18℃~27℃) 으로 비교적 쾌적한 편입니다. 낮에는 반팔과 가벼운 옷차림이 적당하지만, 아침·저녁에는 다소 선선할 수 있어 얇은 겉옷을 준비해 주시는 것이 좋습니다. 또한 야외 활동과 현장 학습을 대비해 편안한 운동화와 활동복, 간헐적인 비에 대비한 가벼운 우비 또는 방수 재킷을 함께 준비해 주시면 좋습니다. 여러 겹으로 조절해 입을 수 있는 레이어드 옷차림을 권장드립니다."
    },
    {
      question: "개인 휴대폰이나 노트북 사용이 가능한가요?",
      answer: "휴대폰은 안부 연락을 위한 정해진 시간과 비상시에 사용할 수 있도록 운영됩니다. 노트북, 패드, MP3, 공기계 휴대폰 등 기타 전자기기는 소지할 수 없습니다. 이는 학생들이 학습과 캠프 생활에 더욱 집중하고 현지 환경에 잘 적응할 수 있도록 하기 위한 방침이며, 비상시를 대비하여 캠프 현지 도착 후 스태프의 현지 연락처를 사전 공지해 드립니다."
    },
    {
      question: "비상시 연락은 어떻게 하나요?",
      answer: "비상시에는 캠프 운영본부로 연락주시거나, 사전에 안내드린 캠프 스태프의 현지 연락처를 통해 연락하실 수 있습니다."
    },
    {
      question: "상비약과 복용 중인 약은 어떻게 준비해야 하나요?",
      answer: "학생은 기본 개인 상비약을 직접 준비해야 합니다. 평소 복용했을 때 문제가 없었던, 본인에게 잘 맞는 약으로 준비해 주시기 바랍니다. 복용 중인 약이 있는 경우에는 출국 전 반드시 캠프 측에 알려 주셔야 하며, 필요한 복용 안내 사항도 함께 전달해 주시는 것을 권장드립니다."
    }
  ];

  const visaFaqs = [
    {
      question: "캐나다 입국을 위한 비자가 필요한가요?",
      answer: "한국 국적 학생의 경우 단기 체류 시 전자여행허가(eTA) 또는 입국 관련 절차가 필요할 수 있습니다. 필요한 입국 절차와 준비 사항은 캠프 등록 후 안내 자료를 통해 상세히 안내됩니다."
    },
    {
      question: "비자 또는 입국 서류 신청을 도와주나요?",
      answer: "캠프에서는 비자 및 전자여행허가(eTA) 신청 절차에 대한 안내와 준비 지원을 제공하며, 신청 과정에서 필요한 부분에 대해 도움을 받을 수 있습니다. 학생과 보호자가 준비해야 할 서류와 절차는 캠프 등록 후 단계별로 안내됩니다."
    },
    {
      question: "인솔자가 함께 이동하나요?",
      answer: "네. 캠프에는 전담 인솔자가 한국–캐나다 출입국 전 과정에 동행하여 학생들의 안전한 이동과 공항 절차를 지원합니다. 캠프 기간 동안에도 전 일정 학생 관리와 생활 지도가 이루어집니다."
    }
  ];

  const rcmFaqs = [
    {
      question: "RCM 시험은 꼭 봐야 하나요?",
      answer: "아닙니다. RCM 시험 응시는 선택 사항입니다. 캠프 프로그램은 음악 수업, 앙상블, 공연, 영어 활동 중심으로 진행되며, 시험을 보지 않는 학생도 모든 프로그램에 참여할 수 있습니다."
    },
    {
      question: "몇 살부터 RCM 시험을 볼 수 있나요?",
      answer: "RCM 시험에는 정해진 연령 제한이 없습니다. 학생의 연주 실력과 준비 정도에 맞는 레벨로 시험을 응시할 수 있습니다."
    },
    {
      question: "악기를 처음 배우는 학생도 RCM 시험을 볼 수 있나요?",
      answer: "가능합니다. 처음 시작하는 학생들도 Preparatory Level부터 단계적으로 준비할 수 있습니다. 다만, 시험 응시는 학생의 현재 수준과 준비 상태를 고려해 결정하는 것을 권장합니다."
    },
    {
      question: "캠프 기간 동안 RCM 시험을 준비해서 볼 수 있나요?",
      answer: "본 캠프는 시험 준비 자체를 위한 프로그램이 아니라, 이미 준비된 학생이 시험을 응시할 수 있는 기회를 제공하는 프로그램입니다. 따라서 시험을 응시하려는 학생은 한국에서 미리 준비한 상태로 참여하는 것을 권장합니다."
    },
    {
      question: "시험은 어디에서 진행되나요?",
      answer: "시험은 캐나다 내 RCM 공식 시험 센터 또는 지정된 시험 장소에서 진행됩니다."
    },
    {
      question: "시험에 반주자가 필요한가요?",
      answer: "대부분의 RCM 시험 레퍼토리는 피아노 반주자가 필요합니다. 캠프에서는 시험을 준비하는 학생들을 위해 현지 전문 반주자와 최소 2회의 리허설을 진행합니다. 반주자 리허설 및 시험 당일 반주에는 별도의 비용이 발생하며, 자세한 비용과 일정은 시험 응시 학생에게 개별 안내됩니다."
    },
    {
      question: "RCM 시험 응시를 원하면 어떻게 준비해야 하나요?",
      answer: "시험을 응시하려는 학생은 캠프 등록 전 상담을 통해 레벨과 준비 상태를 확인하는 것을 권장합니다. 시험 일정, 반주자 리허설, 준비 사항 등을 개별적으로 안내드리며, 학생의 현재 수준에 맞는 방향으로 상담을 진행합니다."
    }
  ];

  const faqData = {
    camp: campFaqs,
    rcm: rcmFaqs,
    operation: operationFaqs,
    safety: safetyFaqs,
    visa: visaFaqs
  };

  const currentFaqs = faqData[activeTab];

  return (
    <div className="pt-24 md:pt-32 min-h-screen bg-stone-50">
      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-brand-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="text-brand font-bold uppercase tracking-[0.2em] text-sm mb-4 block">FAQ</span>
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-stone-900 mb-6">자주 묻는 질문</h1>
            <p className="text-lg md:text-xl text-stone-500 font-medium max-w-2xl mx-auto">
              뮤직올어라운드 캠프와 RCM 자격증 과정에 대해 <br className="hidden md:block"/> 궁금하신 점들을 모았습니다.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Tabs Section */}
      <section className="py-8 md:py-12 bg-stone-50/80 backdrop-blur-md border-b border-stone-200 sticky top-16 md:top-20 z-20 overflow-x-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-start md:justify-center gap-3 md:gap-4 min-w-max pb-4 md:pb-0">
            {[
              { id: 'camp', label: '캠프 프로그램', icon: Globe },
              { id: 'rcm', label: 'RCM 자격증', icon: Music },
              { id: 'operation', label: '프로그램 운영', icon: ClipboardList },
              { id: 'safety', label: '생활 및 안전', icon: ShieldCheck },
              { id: 'visa', label: '출입국 및 비자', icon: Plane },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleTabChange(tab.id as TabType)}
                className={`flex items-center gap-2 px-5 py-2.5 md:px-6 md:py-3 rounded-full font-bold transition-all text-sm md:text-base whitespace-nowrap ${
                  activeTab === tab.id 
                  ? 'bg-brand text-white shadow-lg shadow-brand/20' 
                  : 'bg-white text-stone-500 hover:bg-stone-100 border border-stone-100'
                }`}
              >
                <tab.icon size={18} />
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ List Section */}
      <section ref={faqSectionRef} className="py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="space-y-4"
            >
              {currentFaqs.map((faq, index) => (
                <motion.div 
                  key={index}
                  className="border border-stone-100 rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-md transition-shadow"
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    className="w-full flex items-center justify-between p-6 md:p-8 text-left transition-colors"
                  >
                    <span className="text-lg md:text-xl font-bold text-stone-800 pr-8 leading-tight">
                      <span className="text-brand mr-3">Q.</span>
                      {faq.question}
                    </span>
                    <ChevronDown 
                      size={24} 
                      className={`text-stone-400 transition-transform duration-300 shrink-0 ${openFaq === index ? 'rotate-180' : ''}`} 
                    />
                  </button>
                  <AnimatePresence>
                    {openFaq === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                      >
                        <div className="p-6 md:p-8 pt-0 text-stone-600 leading-relaxed text-base md:text-lg font-medium whitespace-pre-wrap">
                          <div className="h-px bg-stone-100 mb-6 md:mb-8" />
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
};
