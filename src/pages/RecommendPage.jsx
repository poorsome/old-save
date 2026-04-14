import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { getRecommendations, CITIES } from '../data/institutions';

const STEPS = [
  { id: 1, title: '基本情况', desc: '老人年龄与城市' },
  { id: 2, title: '健康状况', desc: '护理需求与疾病' },
  { id: 3, title: '预算偏好', desc: '费用与优先考虑' },
];

const CARE_NEEDS = ['生活自理', '半失能', '完全失能', '认知障碍'];
const HEALTH_CONDITIONS = ['高血压/心脏病', '糖尿病', '慢性病', '需康复', '认知障碍', '中医调理', '无特殊疾病'];
const PRIORITIES = ['医疗条件', '价格实惠', '环境品质', '交通便利', '专业护理'];

const TYPE_COLORS = {
  '综合型养老院': 'bg-blue-100 text-blue-700',
  '医养结合型': 'bg-green-100 text-green-700',
  '社区嵌入型': 'bg-orange-100 text-orange-700',
  '高端养老社区': 'bg-purple-100 text-purple-700',
  '认知症专护': 'bg-red-100 text-red-700',
};

function StepIndicator({ current }) {
  return (
    <div className="flex items-center justify-center gap-2 mb-8">
      {STEPS.map((step, idx) => (
        <div key={step.id} className="flex items-center gap-2">
          <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full transition-all ${
            step.id === current
              ? 'bg-blue-600 text-white'
              : step.id < current
              ? 'bg-green-100 text-green-700'
              : 'bg-gray-100 text-gray-400'
          }`}>
            {step.id < current ? (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
            ) : (
              <span className="w-4 h-4 flex items-center justify-center text-xs font-bold">{step.id}</span>
            )}
            <span className="text-xs font-medium hidden sm:block">{step.title}</span>
          </div>
          {idx < STEPS.length - 1 && (
            <div className={`w-8 h-0.5 ${step.id < current ? 'bg-green-300' : 'bg-gray-200'}`} />
          )}
        </div>
      ))}
    </div>
  );
}

function OptionButton({ label, selected, onClick, multi = false }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`text-sm px-4 py-2.5 rounded-xl border-2 transition-all font-medium ${
        selected
          ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
          : 'text-gray-700 border-gray-200 hover:border-blue-300 hover:bg-blue-50'
      }`}
    >
      {label}
    </button>
  );
}

export default function RecommendPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);

  const [form, setForm] = useState({
    city: '',
    elderAge: '',
    careNeeds: '',
    healthConditions: [],
    budget: '',
    priority: '',
  });

  const set = (key, val) => setForm((f) => ({ ...f, [key]: val }));
  const toggleArr = (key, val) => {
    setForm((f) => ({
      ...f,
      [key]: f[key].includes(val) ? f[key].filter((x) => x !== val) : [...f[key], val],
    }));
  };

  const canNext = () => {
    if (step === 1) return form.city && form.elderAge;
    if (step === 2) return form.careNeeds && form.healthConditions.length > 0;
    if (step === 3) return form.budget && form.priority;
    return false;
  };

  const handleSubmit = () => {
    setLoading(true);
    setTimeout(() => {
      const recs = getRecommendations({
        city: form.city,
        budget: parseInt(form.budget),
        careNeeds: form.careNeeds,
        healthConditions: form.healthConditions,
        priority: form.priority,
      });
      setResults(recs);
      setLoading(false);
    }, 1800);
  };

  const reset = () => {
    setStep(1);
    setResults(null);
    setForm({ city: '', elderAge: '', careNeeds: '', healthConditions: [], budget: '', priority: '' });
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <div className="relative w-20 h-20 mx-auto mb-6">
            <div className="absolute inset-0 border-4 border-blue-100 rounded-full" />
            <div className="absolute inset-0 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
            <div className="absolute inset-4 bg-blue-50 rounded-full flex items-center justify-center">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
          </div>
          <p className="text-gray-900 font-bold text-lg mb-1">AI 正在分析匹配中…</p>
          <p className="text-gray-500 text-sm">根据老人需求智能筛选最合适的机构</p>
        </div>
      </div>
    );
  }

  if (results) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Result header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">为您找到 {results.length} 家推荐机构</h1>
          <p className="text-gray-500">
            基于 <span className="font-medium text-gray-700">{form.city}</span>、
            <span className="font-medium text-gray-700">{form.careNeeds}</span>、
            预算 <span className="font-medium text-gray-700">¥{parseInt(form.budget).toLocaleString()}/月</span> 综合匹配
          </p>
        </div>

        <div className="space-y-5 mb-8">
          {results.map((inst, idx) => (
            <div key={inst.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
              <div className="flex">
                {/* Rank badge */}
                <div className={`flex-shrink-0 w-16 flex items-center justify-center ${
                  idx === 0 ? 'bg-gradient-to-b from-yellow-400 to-orange-400' :
                  idx === 1 ? 'bg-gradient-to-b from-gray-300 to-gray-400' :
                  idx === 2 ? 'bg-gradient-to-b from-amber-600 to-amber-700' :
                  'bg-gradient-to-b from-blue-100 to-blue-200'
                }`}>
                  <div className="text-center">
                    <p className={`font-black text-2xl leading-none ${idx < 3 ? 'text-white' : 'text-blue-600'}`}>
                      {idx + 1}
                    </p>
                    <p className={`text-xs font-medium mt-0.5 ${idx < 3 ? 'text-white/80' : 'text-blue-400'}`}>
                      {idx === 0 ? '最推荐' : idx === 1 ? '次推荐' : '推荐'}
                    </p>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 p-5">
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${TYPE_COLORS[inst.type] || 'bg-gray-100 text-gray-600'}`}>
                          {inst.type}
                        </span>
                      </div>
                      <h3 className="font-bold text-gray-900 text-base">{inst.name}</h3>
                      <p className="text-sm text-gray-500 mt-0.5">{inst.city} · {inst.district}</p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <div className="flex items-center gap-1 justify-end mb-0.5">
                        <svg className="w-4 h-4 text-amber-400 fill-amber-400" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                        <span className="font-bold text-gray-900">{inst.rating}</span>
                      </div>
                      <p className="text-xs text-gray-400">匹配度 {inst.score}分</p>
                    </div>
                  </div>

                  <p className="text-sm text-gray-600 line-clamp-2 mb-3">{inst.description}</p>

                  <div className="flex items-center justify-between">
                    <div className="flex flex-wrap gap-1">
                      {inst.careLevel.map((l) => (
                        <span key={l} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{l}</span>
                      ))}
                      {inst.tags.slice(0, 2).map((t) => (
                        <span key={t} className="text-xs text-blue-500 bg-blue-50 px-2 py-0.5 rounded-full">#{t}</span>
                      ))}
                    </div>
                    <div className="flex items-center gap-3 flex-shrink-0 ml-3">
                      <span className="text-orange-500 font-bold text-sm">
                        ¥{inst.priceMin.toLocaleString()}<span className="text-gray-400 font-normal">/月起</span>
                      </span>
                      <Link
                        to={`/institution/${inst.id}`}
                        className="bg-blue-600 text-white text-sm font-medium px-4 py-1.5 rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap"
                      >
                        查看详情
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={reset}
            className="border border-gray-200 text-gray-700 font-medium px-6 py-3 rounded-xl hover:bg-gray-50 transition-colors"
          >
            重新填写需求
          </button>
          <Link
            to={`/compare?ids=${results.slice(0, 3).map((r) => r.id).join(',')}`}
            className="bg-orange-500 text-white font-medium px-6 py-3 rounded-xl hover:bg-orange-600 transition-colors text-center"
          >
            对比推荐机构
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-14 h-14 bg-blue-100 rounded-2xl mb-4">
          <svg className="w-7 h-7 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">AI 个性化推荐</h1>
        <p className="text-gray-500">填写老人基本情况，3步获取专属推荐方案</p>
      </div>

      <StepIndicator current={step} />

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sm:p-8">
        {/* Step 1 */}
        {step === 1 && (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-gray-900 mb-3">
                期望所在城市 <span className="text-red-400">*</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {CITIES.map((c) => (
                  <OptionButton key={c} label={c} selected={form.city === c} onClick={() => set('city', c)} />
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-900 mb-3">
                老人年龄段 <span className="text-red-400">*</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {['60-70岁', '70-80岁', '80-90岁', '90岁以上'].map((age) => (
                  <OptionButton key={age} label={age} selected={form.elderAge === age} onClick={() => set('elderAge', age)} />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 2 */}
        {step === 2 && (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-gray-900 mb-3">
                护理需求 <span className="text-red-400">*</span>
              </label>
              <div className="grid grid-cols-2 gap-2">
                {CARE_NEEDS.map((need) => (
                  <button
                    key={need}
                    type="button"
                    onClick={() => set('careNeeds', need)}
                    className={`text-sm px-4 py-3 rounded-xl border-2 transition-all font-medium text-left ${
                      form.careNeeds === need
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'text-gray-700 border-gray-200 hover:border-blue-300 hover:bg-blue-50'
                    }`}
                  >
                    {need}
                  </button>
                ))}
              </div>
              <p className="text-xs text-gray-400 mt-2">自理：生活完全自理；半失能：部分需要帮助；完全失能：需全护理</p>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-900 mb-3">
                健康状况（可多选）<span className="text-red-400">*</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {HEALTH_CONDITIONS.map((cond) => (
                  <OptionButton
                    key={cond}
                    label={cond}
                    selected={form.healthConditions.includes(cond)}
                    onClick={() => toggleArr('healthConditions', cond)}
                    multi
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 3 */}
        {step === 3 && (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-gray-900 mb-3">
                月费预算上限 <span className="text-red-400">*</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {[
                  { label: '5000元以内', value: '5000' },
                  { label: '8000元以内', value: '8000' },
                  { label: '12000元以内', value: '12000' },
                  { label: '20000元以内', value: '20000' },
                  { label: '不限预算', value: '999999' },
                ].map((opt) => (
                  <OptionButton
                    key={opt.value}
                    label={opt.label}
                    selected={form.budget === opt.value}
                    onClick={() => set('budget', opt.value)}
                  />
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-900 mb-3">
                最看重的因素 <span className="text-red-400">*</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {PRIORITIES.map((p) => (
                  <OptionButton key={p} label={p} selected={form.priority === p} onClick={() => set('priority', p)} />
                ))}
              </div>
            </div>

            {/* Summary */}
            <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
              <p className="text-xs font-bold text-blue-700 mb-2">您的需求摘要</p>
              <div className="space-y-1 text-xs text-blue-600">
                <p>城市：{form.city} · 年龄：{form.elderAge}</p>
                <p>护理：{form.careNeeds} · 健康：{form.healthConditions.join('、')}</p>
                <p>预算：¥{parseInt(form.budget || 0).toLocaleString()}/月 · 优先：{form.priority}</p>
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="flex gap-3 mt-8">
          {step > 1 && (
            <button
              onClick={() => setStep(step - 1)}
              className="border border-gray-200 text-gray-600 font-medium px-6 py-3 rounded-xl hover:bg-gray-50 transition-colors"
            >
              上一步
            </button>
          )}
          {step < 3 ? (
            <button
              onClick={() => setStep(step + 1)}
              disabled={!canNext()}
              className="flex-1 bg-blue-600 text-white font-bold py-3 rounded-xl hover:bg-blue-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              下一步
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={!canNext()}
              className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-bold py-3 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              生成 AI 推荐方案
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
