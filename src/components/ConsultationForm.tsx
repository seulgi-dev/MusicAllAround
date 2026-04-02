import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export const ConsultationForm = () => {
  const location = useLocation();
  const [formData, setFormData] = React.useState({
    category: '',
    parentName: '',
    phone: '',
    grade: '',
    program: '',
    message: ''
  });

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const type = params.get('type');
    if (type) {
      setFormData(prev => ({ ...prev, category: type }));
    }
  }, [location.search]);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isSubmitted, setIsSubmitted] = React.useState(false);

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/send-consultation', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ formData }),
      });

      if (response.ok) {
        setIsSubmitted(true);
        setFormData({
          category: '',
          parentName: '',
          phone: '',
          grade: '',
          program: '',
          message: ''
        });
      } else {
        alert('상담 신청 중 오류가 발생했습니다. 다시 시도해주세요.');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('상담 신청 중 오류가 발생했습니다. 다시 시도해주세요.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="text-center py-12 space-y-6">
        <div className="w-20 h-20 bg-brand/10 text-brand rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-2xl font-bold text-stone-900">상담 신청이 완료되었습니다!</h3>
        <p className="text-stone-600">
          신청하신 연락처로 빠른 시일 내에 <br />
          상담 전화를 드리도록 하겠습니다.
        </p>
        <button 
          onClick={() => setIsSubmitted(false)}
          className="text-brand font-bold hover:underline"
        >
          새로운 상담 신청하기
        </button>
      </div>
    );
  }

  return (
    <form className="space-y-6" onSubmit={handleFormSubmit}>
      <div className="space-y-2">
        <label className="text-sm font-bold text-stone-900 ml-1">상담 구분</label>
        <select 
          required
          value={formData.category}
          onChange={(e) => setFormData({ ...formData, category: e.target.value })}
          className="w-full px-6 py-4 rounded-2xl bg-stone-50 border border-stone-200 focus:border-brand focus:ring-4 focus:ring-brand/5 outline-none transition-all font-medium appearance-none"
          disabled={isSubmitting}
        >
          <option value="">상담 구분을 선택해주세요</option>
          <option value="레벨진단">레벨 진단</option>
          <option value="RCM과정">RCM 과정</option>
          <option value="상담신청">상담 신청</option>
        </select>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-bold text-stone-900 ml-1">학부모 성함</label>
          <input 
            type="text" 
            required
            placeholder="성함을 입력해주세요"
            value={formData.parentName}
            onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
            className="w-full px-6 py-4 rounded-2xl bg-stone-50 border border-stone-200 focus:border-brand focus:ring-4 focus:ring-brand/5 outline-none transition-all font-medium"
            disabled={isSubmitting}
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-bold text-stone-900 ml-1">연락처</label>
          <input 
            type="tel" 
            required
            placeholder="010-0000-0000"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="w-full px-6 py-4 rounded-2xl bg-stone-50 border border-stone-200 focus:border-brand focus:ring-4 focus:ring-brand/5 outline-none transition-all font-medium"
            disabled={isSubmitting}
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-bold text-stone-900 ml-1">자녀 학년 (현재 기준)</label>
        <select 
          required
          value={formData.grade}
          onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
          className="w-full px-6 py-4 rounded-2xl bg-stone-50 border border-stone-200 focus:border-brand focus:ring-4 focus:ring-brand/5 outline-none transition-all font-medium appearance-none"
          disabled={isSubmitting}
        >
          <option value="">학년을 선택해주세요</option>
          <option value="초등 1-2학년">초등 1-2학년</option>
          <option value="초등 3-4학년">초등 3-4학년</option>
          <option value="초등 5-6학년">초등 5-6학년</option>
          <option value="중등 1-3학년">중등 1-3학년</option>
          <option value="고등 1-3학년">고등 1-3학년</option>
        </select>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-bold text-stone-900 ml-1">관심 프로그램</label>
        <div className="grid grid-cols-2 gap-4">
          <label className={`relative flex items-center justify-center p-4 rounded-2xl bg-stone-50 border cursor-pointer transition-all ${formData.program === '2주 캠프' ? 'border-brand bg-brand/5' : 'border-stone-200 hover:border-brand'} ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}>
            <input 
              type="radio" 
              name="program" 
              className="sr-only" 
              checked={formData.program === '2주 캠프'}
              onChange={() => !isSubmitting && setFormData({ ...formData, program: '2주 캠프' })}
              disabled={isSubmitting}
            />
            <span className="font-bold text-sm">2주 캠프</span>
          </label>
          <label className={`relative flex items-center justify-center p-4 rounded-2xl bg-stone-50 border cursor-pointer transition-all ${formData.program === '4주 캠프' ? 'border-brand bg-brand/5' : 'border-stone-200 hover:border-brand'} ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}>
            <input 
              type="radio" 
              name="program" 
              className="sr-only" 
              checked={formData.program === '4주 캠프'}
              onChange={() => !isSubmitting && setFormData({ ...formData, program: '4주 캠프' })}
              disabled={isSubmitting}
            />
            <span className="font-bold text-sm">4주 캠프</span>
          </label>
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-bold text-stone-900 ml-1">문의 내용 (선택)</label>
        <textarea 
          rows={4}
          placeholder="궁금하신 점을 자유롭게 남겨주세요"
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          className="w-full px-6 py-4 rounded-2xl bg-stone-50 border border-stone-200 focus:border-brand focus:ring-4 focus:ring-brand/5 outline-none transition-all font-medium resize-none"
          disabled={isSubmitting}
        ></textarea>
      </div>

      <button 
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-brand hover:bg-brand-dark text-white py-5 rounded-2xl font-bold text-lg transition-all shadow-xl shadow-brand/20 active:scale-[0.98] mt-4 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
      >
        {isSubmitting ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            처리 중...
          </>
        ) : '상담 신청 완료하기'}
      </button>
      <p className="text-center text-xs text-stone-400 font-medium">
        개인정보는 상담 목적으로만 사용되며 안전하게 보호됩니다.
      </p>
    </form>
  );
};
