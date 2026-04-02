import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ClipboardCheck, User, Users, Info, ShieldAlert, RefreshCw, Volume2, ChevronDown } from 'lucide-react';

export const CampApplication = () => {
  const [formData, setFormData] = useState({
    studentName: '',
    birthDate: '2026-03-05',
    gender: '',
    passportName: '',
    motherPhone: '',
    fatherPhone: '',
    preferredContact: '어머니',
    email: '',
    instrument: '',
    program: '2주 캠프',
    accommodation: '기숙사 (아이만 참여)',
    rcmCertification: false,
    referral: '',
    message: '',
    captcha: ''
  });

  const [captchaCode, setCaptchaCode] = useState('');

  const generateCaptcha = () => {
    const code = Math.floor(1000 + Math.random() * 9000).toString();
    setCaptchaCode(code);
  };

  useEffect(() => {
    generateCaptcha();
  }, []);

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.captcha !== captchaCode) {
      alert('자동등록방지 숫자가 일치하지 않습니다.');
      return;
    }

    setIsSubmitting(true);
    
    try {
      const response = await fetch('/api/send-application', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ formData }),
      });

      if (response.ok) {
        alert('예약 신청이 성공적으로 완료되었습니다. 담당자가 확인 후 연락드리겠습니다.');
        setFormData({
          ...formData,
          studentName: '',
          passportName: '',
          motherPhone: '',
          fatherPhone: '',
          email: '',
          instrument: '',
          accommodation: '기숙사 (아이만 참여)',
          rcmCertification: false,
          referral: '',
          message: '',
          captcha: ''
        });
        generateCaptcha();
      } else {
        throw new Error('Failed to send application');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('신청 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="pt-24 md:pt-32 min-h-screen bg-stone-50/50">
      <section className="py-12 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-stone-900 mb-8 tracking-tight">
              온라인 예약하기
            </h1>
            <div className="bg-white border border-brand/20 rounded-[2rem] p-8 md:p-10 text-left max-w-3xl mx-auto shadow-sm relative overflow-hidden">
              <div className="absolute top-0 left-0 w-2 h-full bg-brand"></div>
              <div className="flex gap-4 text-brand mb-4">
                <ShieldAlert size={24} className="shrink-0" />
                <p className="text-base md:text-lg font-bold leading-snug">
                  캠프 예약은 법적 보호자가 작성해야 하며, 학생 본인이나 제3자 작성 시 무효 처리됩니다.
                </p>
              </div>
              <ul className="space-y-2 ml-10">
                {[
                  '작성시 불확실한 부분은 비워두셔도 됩니다.',
                  '온라인 예약 후 담당자가 연락드리며, 추가 서류 작성이 필요할 수 있습니다.',
                  '남겨주신 정보는 다음 캠프 시작 전 삭제됩니다.'
                ].map((text, i) => (
                  <li key={i} className="flex items-start gap-2 text-stone-500 text-sm font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand/40 mt-1.5 shrink-0"></span>
                    {text}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            onSubmit={handleSubmit}
            className="space-y-10 md:space-y-12"
          >
            {/* 참가학생 정보 */}
            <div className="bg-white p-8 md:p-12 rounded-[2rem] border border-stone-200/60 shadow-sm">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-10 h-10 rounded-xl bg-brand/5 flex items-center justify-center text-brand">
                  <User size={20} />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-stone-900">캠프 참가학생 정보</h2>
                  <p className="text-xs text-stone-400 font-medium">학생의 기본 정보를 입력해주세요.</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-x-6 gap-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-stone-600 ml-1">참가학생 이름</label>
                  <input 
                    type="text" 
                    required
                    placeholder="이름을 입력해주세요"
                    className="w-full px-5 py-3.5 rounded-xl bg-stone-50 border border-stone-200 focus:border-brand focus:ring-4 focus:ring-brand/5 outline-none transition-all font-medium placeholder:text-stone-300"
                    value={formData.studentName}
                    onChange={(e) => setFormData({...formData, studentName: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-stone-600 ml-1">생년월일</label>
                  <input 
                    type="date" 
                    required
                    className="w-full px-5 py-3.5 rounded-xl bg-stone-50 border border-stone-200 focus:border-brand focus:ring-4 focus:ring-brand/5 outline-none transition-all font-medium"
                    value={formData.birthDate}
                    onChange={(e) => setFormData({...formData, birthDate: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-stone-600 ml-1">성별</label>
                  <div className="grid grid-cols-2 gap-4">
                    {['남', '여'].map((s) => (
                      <label key={s} className={`flex items-center justify-center p-3.5 rounded-xl border-2 cursor-pointer transition-all ${formData.gender === s ? 'border-brand bg-brand/5 text-brand font-bold shadow-sm' : 'border-stone-100 bg-stone-50 text-stone-400 hover:border-stone-200'}`}>
                        <input type="radio" name="gender" className="sr-only" onChange={() => setFormData({...formData, gender: s})} checked={formData.gender === s} required />
                        {s}
                      </label>
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-stone-600 ml-1">여권 영문이름</label>
                  <input 
                    type="text" 
                    placeholder="GILDONG HONG"
                    className="w-full px-5 py-3.5 rounded-xl bg-stone-50 border border-stone-200 focus:border-brand focus:ring-4 focus:ring-brand/5 outline-none transition-all font-medium uppercase placeholder:text-stone-300"
                    value={formData.passportName}
                    onChange={(e) => setFormData({...formData, passportName: e.target.value})}
                  />
                </div>
              </div>
            </div>

            {/* 보호자 정보 */}
            <div className="bg-white p-8 md:p-12 rounded-[2rem] border border-stone-200/60 shadow-sm">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-10 h-10 rounded-xl bg-brand/5 flex items-center justify-center text-brand">
                  <Users size={20} />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-stone-900">보호자 정보</h2>
                  <p className="text-xs text-stone-400 font-medium">비상 연락망 및 예약 확인을 위한 정보입니다.</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-x-6 gap-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-stone-600 ml-1">어머니 휴대폰</label>
                  <input 
                    type="tel" 
                    placeholder="010-0000-0000"
                    className="w-full px-5 py-3.5 rounded-xl bg-stone-50 border border-stone-200 focus:border-brand focus:ring-4 focus:ring-brand/5 outline-none transition-all font-medium placeholder:text-stone-300"
                    value={formData.motherPhone}
                    onChange={(e) => setFormData({...formData, motherPhone: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-stone-600 ml-1">아버지 휴대폰</label>
                  <input 
                    type="tel" 
                    placeholder="010-0000-0000"
                    className="w-full px-5 py-3.5 rounded-xl bg-stone-50 border border-stone-200 focus:border-brand focus:ring-4 focus:ring-brand/5 outline-none transition-all font-medium placeholder:text-stone-300"
                    value={formData.fatherPhone}
                    onChange={(e) => setFormData({...formData, fatherPhone: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-stone-600 ml-1">예약 관련 통화</label>
                  <div className="grid grid-cols-2 gap-4">
                    {['어머니', '아버지'].map((p) => (
                      <label key={p} className={`flex items-center justify-center p-3.5 rounded-xl border-2 cursor-pointer transition-all ${formData.preferredContact === p ? 'border-brand bg-brand/5 text-brand font-bold shadow-sm' : 'border-stone-100 bg-stone-50 text-stone-400 hover:border-stone-200'}`}>
                        <input type="radio" name="preferredContact" className="sr-only" onChange={() => setFormData({...formData, preferredContact: p})} checked={formData.preferredContact === p} />
                        {p}
                      </label>
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-stone-600 ml-1">대표 이메일</label>
                  <input 
                    type="email" 
                    required
                    placeholder="example@email.com"
                    className="w-full px-5 py-3.5 rounded-xl bg-stone-50 border border-stone-200 focus:border-brand focus:ring-4 focus:ring-brand/5 outline-none transition-all font-medium placeholder:text-stone-300"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
              </div>
            </div>

            {/* 기타 정보 */}
            <div className="bg-white p-8 md:p-12 rounded-[2rem] border border-stone-200/60 shadow-sm">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-10 h-10 rounded-xl bg-brand/5 flex items-center justify-center text-brand">
                  <Info size={20} />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-stone-900">기타 정보</h2>
                  <p className="text-xs text-stone-400 font-medium">프로그램 선택 및 추가 요청사항입니다.</p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-stone-600 ml-1">전공/희망 악기</label>
                  <input 
                    type="text" 
                    placeholder="예: 바이올린, 첼로, 피아노 등"
                    className="w-full px-5 py-3.5 rounded-xl bg-stone-50 border border-stone-200 focus:border-brand focus:ring-4 focus:ring-brand/5 outline-none transition-all font-medium placeholder:text-stone-300"
                    value={formData.instrument}
                    onChange={(e) => setFormData({...formData, instrument: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-stone-600 ml-1">프로그램 선택</label>
                  <div className="grid grid-cols-2 gap-4">
                    {['2주 캠프', '4주 캠프'].map((p) => (
                      <label key={p} className={`flex items-center justify-center p-3.5 rounded-xl border-2 cursor-pointer transition-all ${formData.program === p ? 'border-brand bg-brand/5 text-brand font-bold shadow-sm' : 'border-stone-100 bg-stone-50 text-stone-400 hover:border-stone-200'}`}>
                        <input type="radio" name="program" className="sr-only" onChange={() => setFormData({...formData, program: p})} checked={formData.program === p} />
                        {p}
                      </label>
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-stone-600 ml-1">숙소 선택</label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      { id: 'dorm', label: '기숙사 (아이만 참여)' },
                      { id: 'individual', label: '개별숙소 (엄마동반시)' }
                    ].map((acc) => (
                      <label key={acc.id} className={`flex items-center justify-center p-3.5 rounded-xl border-2 cursor-pointer transition-all ${formData.accommodation === acc.label ? 'border-brand bg-brand/5 text-brand font-bold shadow-sm' : 'border-stone-100 bg-stone-50 text-stone-400 hover:border-stone-200'}`}>
                        <input type="radio" name="accommodation" className="sr-only" onChange={() => setFormData({...formData, accommodation: acc.label})} checked={formData.accommodation === acc.label} />
                        <span className="text-sm">{acc.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-stone-600 ml-1">추가 프로그램</label>
                  <label className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${formData.rcmCertification ? 'border-brand bg-brand/5 text-brand shadow-sm' : 'border-stone-100 bg-stone-50 text-stone-400 hover:border-stone-200'}`}>
                    <input 
                      type="checkbox" 
                      className="w-5 h-5 rounded border-stone-300 text-brand focus:ring-brand"
                      checked={formData.rcmCertification}
                      onChange={(e) => setFormData({...formData, rcmCertification: e.target.checked})}
                    />
                    <span className="font-bold">RCM 자격증 과정 신청</span>
                  </label>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-stone-600 ml-1">알게된 경로</label>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
                    {['포털검색', '지인추천', '재참가', '기업임직원', '기타'].map((r) => (
                      <label key={r} className={`flex items-center justify-center p-2.5 rounded-xl border-2 cursor-pointer transition-all text-xs md:text-sm ${formData.referral === r ? 'border-brand bg-brand/5 text-brand font-bold shadow-sm' : 'border-stone-100 bg-stone-50 text-stone-400 hover:border-stone-200'}`}>
                        <input type="radio" name="referral" className="sr-only" onChange={() => setFormData({...formData, referral: r})} checked={formData.referral === r} />
                        {r}
                      </label>
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-stone-600 ml-1">남기실 말 (255자 이내)</label>
                  <textarea 
                    rows={4}
                    maxLength={255}
                    placeholder="궁금하신 점이나 요청사항을 입력해주세요"
                    className="w-full px-5 py-4 rounded-xl bg-stone-50 border border-stone-200 focus:border-brand focus:ring-4 focus:ring-brand/5 outline-none transition-all font-medium resize-none placeholder:text-stone-300"
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                  ></textarea>
                </div>
              </div>
            </div>

            {/* 자동등록방지 */}
            <div className="bg-white p-6 md:p-8 rounded-[1.5rem] border border-stone-200/60 shadow-sm max-w-2xl mx-auto w-full">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 rounded-lg bg-brand/5 flex items-center justify-center text-brand">
                  <ShieldAlert size={16} />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-stone-900">자동등록방지</h2>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch gap-4">
                <div className="flex items-center gap-4 bg-stone-100/80 p-4 rounded-xl border border-stone-200">
                  <span className="text-2xl font-mono font-black tracking-[0.3em] text-stone-400 select-none italic drop-shadow-sm">
                    {captchaCode}
                  </span>
                  <div className="flex flex-col gap-2 border-l border-stone-200 pl-4">
                    <button type="button" onClick={generateCaptcha} className="p-1.5 hover:bg-white hover:text-brand rounded-lg transition-all text-stone-400 shadow-sm hover:shadow-md" title="새로고침">
                      <RefreshCw size={16} />
                    </button>
                    <button type="button" className="p-1.5 hover:bg-white hover:text-brand rounded-lg transition-all text-stone-400 shadow-sm hover:shadow-md" title="음성듣기">
                      <Volume2 size={16} />
                    </button>
                  </div>
                </div>
                <div className="flex-1 space-y-1.5">
                  <label className="text-xs font-bold text-stone-600 ml-1">보안 숫자 입력</label>
                  <input 
                    type="text" 
                    required
                    maxLength={4}
                    placeholder="숫자 4자리"
                    className="w-full h-[60px] px-6 rounded-xl bg-stone-50 border border-stone-200 focus:border-brand focus:ring-4 focus:ring-brand/5 outline-none transition-all font-mono text-2xl font-bold tracking-[0.4em] placeholder:text-stone-200 placeholder:tracking-normal"
                    value={formData.captcha}
                    onChange={(e) => setFormData({...formData, captcha: e.target.value})}
                  />
                </div>
              </div>
            </div>

            <div className="pt-4 max-w-2xl mx-auto w-full">
              <button 
                type="submit"
                disabled={isSubmitting}
                className={`w-full bg-brand hover:bg-brand-dark text-white py-5 md:py-6 rounded-2xl font-bold text-lg md:text-xl transition-all shadow-xl shadow-brand/20 active:scale-[0.99] flex items-center justify-center gap-4 group ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
              >
                {isSubmitting ? (
                  <>신청 처리 중... <RefreshCw size={20} className="animate-spin" /></>
                ) : (
                  <>캠프 예약 신청 완료하기 <ClipboardCheck size={24} className="group-hover:scale-110 transition-transform" /></>
                )}
              </button>
              <p className="text-center text-stone-400 text-xs mt-4 font-medium">
                입력하신 정보는 보안 서버를 통해 안전하게 전달됩니다.
              </p>
            </div>
          </motion.form>
        </div>
      </section>
    </div>
  );
};
