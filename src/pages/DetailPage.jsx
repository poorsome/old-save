import { useParams, useNavigate } from 'react-router-dom';
import { getById, institutions } from '../data/institutions';
import InstitutionCard from '../components/InstitutionCard';

const MOCK_REVIEWS = [
  { name: '李女士', date: '2024-03-12', rating: 5, content: '父亲住进去三个月了，护理人员非常专业，态度也好。每天都会视频通话，父亲看起来气色很好，比在家还开心。强烈推荐给有需要的家庭。' },
  { name: '王先生', date: '2024-02-28', rating: 5, content: '选了好几家最终定了这里，主要是因为医疗资源丰富，母亲有高血压和糖尿病，这里的医护人员都能处理，不用频繁往医院跑。' },
  { name: '张阿姨', date: '2024-01-15', rating: 4, content: '整体还不错，饮食方面很用心，老人吃得好睡得好。就是停车有点不方便，探视时间段也稍微受限制，其他都满意。' },
];

function RatingBar({ label, value }) {
  return (
    <div className="flex items-center gap-3 text-sm">
      <span className="text-gray-500 w-16 text-right flex-shrink-0">{label}</span>
      <div className="flex-1 bg-gray-100 rounded-full h-2">
        <div className="bg-yellow-400 h-2 rounded-full" style={{ width: `${(value / 5) * 100}%` }} />
      </div>
      <span className="text-gray-700 font-medium w-8">{value}</span>
    </div>
  );
}

export default function DetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const institution = getById(id);

  if (!institution) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <p className="text-gray-500 text-lg">未找到该机构信息</p>
        <button onClick={() => navigate('/search')} className="mt-4 text-blue-600 hover:underline">
          返回搜索
        </button>
      </div>
    );
  }

  const similar = institutions
    .filter((i) => i.id !== institution.id && i.city === institution.city)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-500 mb-6 flex items-center gap-2">
        <button onClick={() => navigate('/')} className="hover:text-blue-600">首页</button>
        <span>/</span>
        <button onClick={() => navigate('/search')} className="hover:text-blue-600">找机构</button>
        <span>/</span>
        <span className="text-gray-900">{institution.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Hero Card */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            {/* Image placeholder */}
            <div className="h-64 bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center">
              <div className="text-center">
                <div className="w-20 h-20 bg-blue-300/50 rounded-full flex items-center justify-center mx-auto mb-3">
                  <svg className="w-10 h-10 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                      d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                </div>
                <p className="text-blue-400">{institution.city} · {institution.district}</p>
              </div>
            </div>

            <div className="p-6">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs bg-blue-100 text-blue-700 font-medium px-2 py-0.5 rounded-full">
                      {institution.type}
                    </span>
                    {institution.tags.map((tag) => (
                      <span key={tag} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">#{tag}</span>
                    ))}
                  </div>
                  <h1 className="text-2xl font-bold text-gray-900">{institution.name}</h1>
                </div>
                <div className="text-right flex-shrink-0">
                  <div className="flex items-center gap-1 mb-1">
                    <svg className="w-5 h-5 text-amber-400 fill-amber-400" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span className="text-2xl font-bold text-gray-900">{institution.rating}</span>
                  </div>
                  <p className="text-xs text-gray-400">{institution.reviewCount} 条评价</p>
                </div>
              </div>

              <p className="text-gray-600 leading-relaxed mb-4">{institution.description}</p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
                <div className="bg-gray-50 rounded-xl p-3 text-center">
                  <p className="text-gray-400 mb-1">成立年份</p>
                  <p className="font-bold text-gray-900">{institution.established}年</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-3 text-center">
                  <p className="text-gray-400 mb-1">总床位</p>
                  <p className="font-bold text-gray-900">{institution.capacity}床</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-3 text-center">
                  <p className="text-gray-400 mb-1">当前空位</p>
                  <p className={`font-bold ${institution.availability === 0 ? 'text-red-500' : 'text-green-600'}`}>
                    {institution.availability === 0 ? '已满' : `${institution.availability}位`}
                  </p>
                </div>
                <div className="bg-gray-50 rounded-xl p-3 text-center">
                  <p className="text-gray-400 mb-1">月费起</p>
                  <p className="font-bold text-orange-500">¥{institution.priceMin.toLocaleString()}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Services */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-bold text-gray-900 text-lg mb-4">服务项目</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {institution.services.map((svc) => (
                <div key={svc} className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-sm text-gray-700">{svc}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Facilities */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-bold text-gray-900 text-lg mb-4">设施配套</h2>
            <div className="flex flex-wrap gap-2">
              {institution.facilities.map((f) => (
                <span key={f} className="bg-blue-50 text-blue-700 text-sm px-3 py-1.5 rounded-full border border-blue-100">
                  {f}
                </span>
              ))}
            </div>
          </div>

          {/* Care levels */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-bold text-gray-900 text-lg mb-4">收住类型</h2>
            <div className="flex flex-wrap gap-3">
              {institution.careLevel.map((level) => (
                <div key={level} className="flex items-center gap-2 bg-gray-50 rounded-xl px-4 py-3 border border-gray-100">
                  <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  <span className="text-sm font-medium text-gray-700">{level}老人</span>
                </div>
              ))}
            </div>
          </div>

          {/* Reviews */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-bold text-gray-900 text-lg">用户评价</h2>
              <div className="text-right">
                <span className="text-3xl font-bold text-gray-900">{institution.rating}</span>
                <span className="text-gray-400 text-sm ml-1">/ 5.0</span>
                <p className="text-xs text-gray-400">{institution.reviewCount} 条评价</p>
              </div>
            </div>

            <div className="space-y-2 mb-6">
              <RatingBar label="服务质量" value={4.9} />
              <RatingBar label="饮食营养" value={4.7} />
              <RatingBar label="环境设施" value={4.6} />
              <RatingBar label="医疗保障" value={institution.type === '医养结合型' ? 4.9 : 4.5} />
              <RatingBar label="性价比" value={4.5} />
            </div>

            <div className="space-y-4">
              {MOCK_REVIEWS.map((review, idx) => (
                <div key={idx} className="border-t border-gray-50 pt-4 first:border-0 first:pt-0">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-blue-600 font-medium text-sm">{review.name[0]}</span>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">{review.name}</p>
                        <p className="text-xs text-gray-400">{review.date}</p>
                      </div>
                    </div>
                    <div className="flex">
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <svg key={i} className="w-4 h-4 text-amber-400 fill-amber-400" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">{review.content}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-5">
          {/* Contact card */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sticky top-24">
            <h3 className="font-bold text-gray-900 mb-4">联系预约</h3>

            <div className="space-y-3 mb-5">
              <div className="flex items-start gap-3">
                <svg className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <div>
                  <p className="text-xs text-gray-400">咨询电话</p>
                  <p className="text-sm font-bold text-gray-900">{institution.phone}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <svg className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <div>
                  <p className="text-xs text-gray-400">地址</p>
                  <p className="text-sm text-gray-700">{institution.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <svg className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <div>
                  <p className="text-xs text-gray-400">许可证号</p>
                  <p className="text-sm text-gray-700">{institution.license}</p>
                </div>
              </div>
            </div>

            <div className="bg-orange-50 border border-orange-100 rounded-xl p-3 mb-4">
              <p className="text-orange-700 text-sm font-medium mb-1">月费参考</p>
              <p className="text-orange-600 font-bold text-lg">
                ¥{institution.priceMin.toLocaleString()} - {institution.priceMax.toLocaleString()}
              </p>
              <p className="text-orange-400 text-xs mt-0.5">具体费用以实际评估为准</p>
            </div>

            <button className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl hover:bg-blue-700 transition-colors mb-3">
              预约参观
            </button>
            <button className="w-full border border-gray-200 text-gray-700 font-medium py-3 rounded-xl hover:bg-gray-50 transition-colors">
              电话咨询
            </button>
          </div>
        </div>
      </div>

      {/* Similar institutions */}
      {similar.length > 0 && (
        <section className="mt-12">
          <h2 className="text-xl font-bold text-gray-900 mb-6">同城相似机构</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {similar.map((inst) => (
              <InstitutionCard key={inst.id} institution={inst} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
