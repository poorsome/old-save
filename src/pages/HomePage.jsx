import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { institutions, stats, CITIES } from '../data/institutions';
import InstitutionCard from '../components/InstitutionCard';

const CITY_STATS = CITIES.map((city) => ({
  city,
  count: institutions.filter((i) => i.city === city).length,
}));

const TOP_INSTITUTIONS = institutions
  .sort((a, b) => b.rating - a.rating)
  .slice(0, 4);

const FEATURES = [
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    ),
    title: '智能搜索',
    desc: '按城市、类型、价格、评分多维度筛选，快速锁定合适机构',
    color: 'bg-blue-100 text-blue-600',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    title: '多维对比',
    desc: '最多同时对比3家机构，价格、服务、设施一目了然',
    color: 'bg-orange-100 text-orange-600',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: 'AI个性化推荐',
    desc: '根据老人健康状况、预算和偏好，5秒生成专属推荐方案',
    color: 'bg-purple-100 text-purple-600',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: '认证信息透明',
    desc: '每家机构均展示官方许可证号、评级资质和真实用户评分',
    color: 'bg-green-100 text-green-600',
  },
];

export default function HomePage() {
  const [keyword, setKeyword] = useState('');
  const [city, setCity] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (keyword) params.set('keyword', keyword);
    if (city) params.set('city', city);
    navigate(`/search?${params.toString()}`);
  };

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 text-white py-20 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 mb-6">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
            <span className="text-sm">覆盖北上广深 · 实时空位查询</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-bold mb-4 leading-tight">
            为父母找到<br className="sm:hidden" />
            <span className="text-yellow-300">最合适的养老机构</span>
          </h1>
          <p className="text-blue-100 text-lg mb-10 max-w-2xl mx-auto">
            整合一线城市 {stats.totalInstitutions} 家优质养老机构，智能匹配个性化需求，让选择不再困难
          </p>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="max-w-3xl mx-auto">
            <div className="bg-white rounded-2xl p-2 flex flex-col sm:flex-row gap-2 shadow-2xl">
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="text-gray-700 text-sm px-4 py-3 rounded-xl bg-gray-50 border-0 outline-none sm:w-32 flex-shrink-0"
              >
                <option value="">全部城市</option>
                {CITIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
              <input
                type="text"
                placeholder="搜索机构名称、地址、特色服务..."
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                className="flex-1 text-gray-800 text-sm px-4 py-3 rounded-xl outline-none bg-gray-50"
              />
              <button
                type="submit"
                className="bg-blue-600 text-white font-semibold px-8 py-3 rounded-xl hover:bg-blue-700 transition-colors whitespace-nowrap"
              >
                搜索机构
              </button>
            </div>
          </form>

          {/* Quick city links */}
          <div className="flex items-center justify-center gap-3 mt-6 flex-wrap">
            <span className="text-blue-300 text-sm">热门城市：</span>
            {CITIES.map((c) => (
              <button
                key={c}
                onClick={() => navigate(`/search?city=${c}`)}
                className="text-sm text-white/80 hover:text-white border border-white/20 hover:border-white/50 px-4 py-1.5 rounded-full transition-colors"
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: '合作机构', value: stats.totalInstitutions + '+', sub: '持续增加中' },
            { label: '覆盖城市', value: stats.totalCities, sub: '一线城市全覆盖' },
            { label: '平均评分', value: stats.averageRating + '分', sub: '用户真实评价' },
            { label: '总床位数', value: stats.totalBeds + '+', sub: '实时空位查询' },
          ].map((item) => (
            <div key={item.label} className="bg-white rounded-2xl shadow-md p-5 text-center border border-gray-50">
              <p className="text-3xl font-bold text-blue-600 mb-1">{item.value}</p>
              <p className="text-gray-900 font-medium text-sm">{item.label}</p>
              <p className="text-gray-400 text-xs mt-0.5">{item.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">为什么选择颐安乐居</h2>
          <p className="text-gray-500">让养老机构选择变得简单、透明、放心</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map((f) => (
            <div key={f.title} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-4 ${f.color}`}>
                {f.icon}
              </div>
              <h3 className="font-bold text-gray-900 mb-2">{f.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* City cards */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">按城市浏览</h2>
            <p className="text-gray-500">覆盖北京、上海、广州、深圳四大一线城市优质资源</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {CITY_STATS.map(({ city, count }) => (
              <button
                key={city}
                onClick={() => navigate(`/search?city=${city}`)}
                className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md hover:border-blue-200 transition-all text-left group"
              >
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-3 group-hover:bg-blue-100 transition-colors">
                  <span className="text-blue-600 font-bold text-lg">{city[0]}</span>
                </div>
                <h3 className="font-bold text-gray-900 text-lg">{city}</h3>
                <p className="text-gray-500 text-sm">{count} 家优质机构</p>
                <p className="text-blue-500 text-xs mt-2 font-medium group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                  查看全部
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Top rated institutions */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">口碑推荐机构</h2>
            <p className="text-gray-500 mt-1">根据用户评分和评价数量综合排序</p>
          </div>
          <button
            onClick={() => navigate('/search')}
            className="text-blue-600 text-sm font-medium hover:underline flex items-center gap-1"
          >
            查看全部
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TOP_INSTITUTIONS.map((inst) => (
            <InstitutionCard key={inst.id} institution={inst} />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-orange-500 to-orange-600 py-16 text-white text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">不知道如何选择？</h2>
          <p className="text-orange-100 mb-8 text-lg">
            填写老人的健康状况和需求，AI 为您推荐最匹配的 Top 5 机构
          </p>
          <button
            onClick={() => navigate('/recommend')}
            className="bg-white text-orange-600 font-bold px-8 py-4 rounded-xl hover:bg-orange-50 transition-colors text-lg shadow-lg"
          >
            立即获取 AI 推荐方案 →
          </button>
        </div>
      </section>
    </div>
  );
}
