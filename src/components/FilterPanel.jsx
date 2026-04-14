import { CITIES, INSTITUTION_TYPES, SERVICES } from '../data/institutions';

const PRICE_RANGES = [
  { label: '不限', min: 0, max: Infinity },
  { label: '3000以下', min: 0, max: 3000 },
  { label: '3000-5000', min: 3000, max: 5000 },
  { label: '5000-8000', min: 5000, max: 8000 },
  { label: '8000-15000', min: 8000, max: 15000 },
  { label: '15000以上', min: 15000, max: Infinity },
];

const CARE_LEVELS = ['自理', '半自理', '失能', '认知症'];
const RATING_OPTIONS = [
  { label: '不限', value: 0 },
  { label: '4.5分以上', value: 4.5 },
  { label: '4.8分以上', value: 4.8 },
];

export default function FilterPanel({ filters, onChange }) {
  const update = (key, value) => onChange({ ...filters, [key]: value });

  const toggleArray = (key, value) => {
    const arr = filters[key] || [];
    onChange({
      ...filters,
      [key]: arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value],
    });
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 space-y-6">
      <h3 className="font-bold text-gray-900 text-base">筛选条件</h3>

      {/* City */}
      <div>
        <p className="text-sm font-medium text-gray-700 mb-2">城市</p>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => update('city', '')}
            className={`text-sm px-3 py-1.5 rounded-lg border transition-colors ${
              !filters.city ? 'bg-blue-600 text-white border-blue-600' : 'text-gray-600 border-gray-200 hover:border-blue-300'
            }`}
          >全部</button>
          {CITIES.map((city) => (
            <button
              key={city}
              onClick={() => update('city', city)}
              className={`text-sm px-3 py-1.5 rounded-lg border transition-colors ${
                filters.city === city ? 'bg-blue-600 text-white border-blue-600' : 'text-gray-600 border-gray-200 hover:border-blue-300'
              }`}
            >{city}</button>
          ))}
        </div>
      </div>

      {/* Type */}
      <div>
        <p className="text-sm font-medium text-gray-700 mb-2">机构类型</p>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => update('type', '')}
            className={`text-sm px-3 py-1.5 rounded-lg border transition-colors ${
              !filters.type ? 'bg-blue-600 text-white border-blue-600' : 'text-gray-600 border-gray-200 hover:border-blue-300'
            }`}
          >全部</button>
          {INSTITUTION_TYPES.map((type) => (
            <button
              key={type}
              onClick={() => update('type', type)}
              className={`text-sm px-3 py-1.5 rounded-lg border transition-colors ${
                filters.type === type ? 'bg-blue-600 text-white border-blue-600' : 'text-gray-600 border-gray-200 hover:border-blue-300'
              }`}
            >{type}</button>
          ))}
        </div>
      </div>

      {/* Price */}
      <div>
        <p className="text-sm font-medium text-gray-700 mb-2">价格区间（月）</p>
        <div className="flex flex-wrap gap-2">
          {PRICE_RANGES.map((range) => {
            const active = filters.minPrice === range.min && filters.maxPrice === range.max;
            return (
              <button
                key={range.label}
                onClick={() => onChange({ ...filters, minPrice: range.min, maxPrice: range.max })}
                className={`text-sm px-3 py-1.5 rounded-lg border transition-colors ${
                  active ? 'bg-blue-600 text-white border-blue-600' : 'text-gray-600 border-gray-200 hover:border-blue-300'
                }`}
              >{range.label}</button>
            );
          })}
        </div>
      </div>

      {/* Rating */}
      <div>
        <p className="text-sm font-medium text-gray-700 mb-2">评分要求</p>
        <div className="flex flex-wrap gap-2">
          {RATING_OPTIONS.map((opt) => (
            <button
              key={opt.label}
              onClick={() => update('minRating', opt.value)}
              className={`text-sm px-3 py-1.5 rounded-lg border transition-colors ${
                filters.minRating === opt.value ? 'bg-blue-600 text-white border-blue-600' : 'text-gray-600 border-gray-200 hover:border-blue-300'
              }`}
            >{opt.label}</button>
          ))}
        </div>
      </div>

      {/* Care Level */}
      <div>
        <p className="text-sm font-medium text-gray-700 mb-2">护理类型</p>
        <div className="flex flex-wrap gap-2">
          {CARE_LEVELS.map((level) => {
            const selected = (filters.careLevel || []).includes(level);
            return (
              <button
                key={level}
                onClick={() => toggleArray('careLevel', level)}
                className={`text-sm px-3 py-1.5 rounded-lg border transition-colors ${
                  selected ? 'bg-blue-600 text-white border-blue-600' : 'text-gray-600 border-gray-200 hover:border-blue-300'
                }`}
              >{level}</button>
            );
          })}
        </div>
      </div>

      {/* Key Services */}
      <div>
        <p className="text-sm font-medium text-gray-700 mb-2">必须提供的服务</p>
        <div className="flex flex-wrap gap-2">
          {SERVICES.slice(0, 8).map((svc) => {
            const selected = (filters.services || []).includes(svc);
            return (
              <button
                key={svc}
                onClick={() => toggleArray('services', svc)}
                className={`text-sm px-3 py-1.5 rounded-lg border transition-colors ${
                  selected ? 'bg-orange-500 text-white border-orange-500' : 'text-gray-600 border-gray-200 hover:border-orange-300'
                }`}
              >{svc}</button>
            );
          })}
        </div>
      </div>

      {/* Reset */}
      <button
        onClick={() => onChange({ city: '', type: '', minPrice: 0, maxPrice: Infinity, minRating: 0, careLevel: [], services: [] })}
        className="w-full text-sm text-gray-500 border border-gray-200 py-2 rounded-lg hover:bg-gray-50 transition-colors"
      >
        重置筛选
      </button>
    </div>
  );
}
