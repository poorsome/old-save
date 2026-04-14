import { Link } from 'react-router-dom';

const TYPE_COLORS = {
  '综合型养老院': 'bg-blue-100 text-blue-700',
  '医养结合型': 'bg-green-100 text-green-700',
  '社区嵌入型': 'bg-orange-100 text-orange-700',
  '高端养老社区': 'bg-purple-100 text-purple-700',
  '认知症专护': 'bg-red-100 text-red-700',
};

const CARE_LEVEL_COLORS = {
  '自理': 'bg-emerald-50 text-emerald-700 border border-emerald-200',
  '半自理': 'bg-yellow-50 text-yellow-700 border border-yellow-200',
  '失能': 'bg-red-50 text-red-700 border border-red-200',
  '认知症': 'bg-purple-50 text-purple-700 border border-purple-200',
};

function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-1">
      <svg className="w-4 h-4 text-amber-400 fill-amber-400" viewBox="0 0 20 20">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
      <span className="text-sm font-semibold text-gray-800">{rating}</span>
    </div>
  );
}

export default function InstitutionCard({ institution, onCompare, compareList = [] }) {
  const isInCompare = compareList.includes(institution.id);
  const canAdd = compareList.length < 3 || isInCompare;

  const availabilityColor =
    institution.availability === 0
      ? 'text-red-500'
      : institution.availability <= 10
      ? 'text-orange-500'
      : 'text-green-600';

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-200 overflow-hidden flex flex-col">
      {/* Image / Placeholder */}
      <div className="h-44 bg-gradient-to-br from-blue-50 to-blue-100 relative flex-shrink-0">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-200 rounded-full flex items-center justify-center mx-auto mb-2">
              <svg className="w-8 h-8 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                  d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
            </div>
            <p className="text-blue-400 text-xs">{institution.city} · {institution.district}</p>
          </div>
        </div>
        {/* Type badge */}
        <div className="absolute top-3 left-3">
          <span className={`text-xs font-medium px-2 py-1 rounded-full ${TYPE_COLORS[institution.type] || 'bg-gray-100 text-gray-600'}`}>
            {institution.type}
          </span>
        </div>
        {/* Availability */}
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-full px-2 py-1">
          <span className={`text-xs font-medium ${availabilityColor}`}>
            {institution.availability === 0 ? '暂无空位' : `余${institution.availability}位`}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="font-bold text-gray-900 text-base leading-tight line-clamp-2">{institution.name}</h3>
          <StarRating rating={institution.rating} />
        </div>

        <p className="text-xs text-gray-500 mb-3 flex items-center gap-1">
          <svg className="w-3 h-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span className="truncate">{institution.address}</span>
        </p>

        {/* Price */}
        <div className="mb-3">
          <span className="text-orange-500 font-bold text-base">
            ¥{institution.priceMin.toLocaleString()}
          </span>
          <span className="text-gray-400 text-sm"> - {institution.priceMax.toLocaleString()} 元/月</span>
        </div>

        {/* Care levels */}
        <div className="flex flex-wrap gap-1 mb-3">
          {institution.careLevel.map((level) => (
            <span key={level} className={`text-xs px-2 py-0.5 rounded-full ${CARE_LEVEL_COLORS[level] || 'bg-gray-100 text-gray-600'}`}>
              {level}
            </span>
          ))}
        </div>

        {/* Services preview */}
        <div className="flex flex-wrap gap-1 mb-4">
          {institution.services.slice(0, 4).map((s) => (
            <span key={s} className="text-xs bg-gray-50 text-gray-600 px-2 py-0.5 rounded border border-gray-100">
              {s}
            </span>
          ))}
          {institution.services.length > 4 && (
            <span className="text-xs text-gray-400">+{institution.services.length - 4}</span>
          )}
        </div>

        {/* Tags */}
        {institution.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-4">
            {institution.tags.map((tag) => (
              <span key={tag} className="text-xs text-blue-500 bg-blue-50 px-2 py-0.5 rounded">#{tag}</span>
            ))}
          </div>
        )}

        {/* Actions */}
        <div className="mt-auto flex gap-2">
          <Link
            to={`/institution/${institution.id}`}
            className="flex-1 bg-blue-600 text-white text-sm font-medium py-2 rounded-lg text-center hover:bg-blue-700 transition-colors"
          >
            查看详情
          </Link>
          {onCompare && (
            <button
              onClick={() => onCompare(institution.id)}
              disabled={!canAdd && !isInCompare}
              className={`px-3 py-2 rounded-lg text-sm font-medium border transition-colors ${
                isInCompare
                  ? 'bg-orange-50 text-orange-600 border-orange-200 hover:bg-orange-100'
                  : canAdd
                  ? 'text-gray-600 border-gray-200 hover:bg-gray-50'
                  : 'text-gray-300 border-gray-100 cursor-not-allowed'
              }`}
              title={isInCompare ? '取消对比' : '加入对比'}
            >
              {isInCompare ? (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              ) : (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
