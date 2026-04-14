import { useState, useEffect, useCallback } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { searchInstitutions } from '../data/institutions';
import FilterPanel from '../components/FilterPanel';
import InstitutionCard from '../components/InstitutionCard';

const DEFAULT_FILTERS = {
  city: '',
  type: '',
  minPrice: 0,
  maxPrice: Infinity,
  minRating: 0,
  careLevel: [],
  services: [],
};

const SORT_OPTIONS = [
  { label: '综合排序', value: 'default' },
  { label: '评分最高', value: 'rating' },
  { label: '价格最低', value: 'priceAsc' },
  { label: '价格最高', value: 'priceDesc' },
  { label: '空位最多', value: 'availability' },
];

function sortResults(list, sort) {
  const arr = [...list];
  switch (sort) {
    case 'rating': return arr.sort((a, b) => b.rating - a.rating);
    case 'priceAsc': return arr.sort((a, b) => a.priceMin - b.priceMin);
    case 'priceDesc': return arr.sort((a, b) => b.priceMax - a.priceMax);
    case 'availability': return arr.sort((a, b) => b.availability - a.availability);
    default: return arr.sort((a, b) => (b.rating * 10 + b.reviewCount / 30) - (a.rating * 10 + a.reviewCount / 30));
  }
}

export default function SearchPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [keyword, setKeyword] = useState(searchParams.get('keyword') || '');
  const [inputVal, setInputVal] = useState(searchParams.get('keyword') || '');
  const [filters, setFilters] = useState({
    ...DEFAULT_FILTERS,
    city: searchParams.get('city') || '',
  });
  const [sort, setSort] = useState('default');
  const [compareList, setCompareList] = useState([]);
  const [showFilters, setShowFilters] = useState(false);

  const results = useCallback(() => {
    const raw = searchInstitutions({ ...filters, keyword });
    return sortResults(raw, sort);
  }, [filters, keyword, sort]);

  const institutions = results();

  const handleSearch = (e) => {
    e.preventDefault();
    setKeyword(inputVal);
  };

  const handleCompare = (id) => {
    setCompareList((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : prev.length < 3 ? [...prev, id] : prev
    );
  };

  const goCompare = () => {
    navigate(`/compare?ids=${compareList.join(',')}`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Search bar */}
      <form onSubmit={handleSearch} className="flex gap-3 mb-6">
        <input
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          placeholder="搜索机构名称、地址、特色服务..."
          className="flex-1 border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-3 rounded-xl text-sm font-medium hover:bg-blue-700 transition-colors flex-shrink-0"
        >
          搜索
        </button>
        <button
          type="button"
          onClick={() => setShowFilters(!showFilters)}
          className="md:hidden border border-gray-200 text-gray-600 px-4 py-3 rounded-xl text-sm hover:bg-gray-50 flex items-center gap-1"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L13 13.414V19a1 1 0 01-.553.894l-4 2A1 1 0 017 21v-7.586L3.293 6.707A1 1 0 013 6V4z" />
          </svg>
          筛选
        </button>
      </form>

      <div className="flex gap-6">
        {/* Filter panel - Desktop */}
        <aside className={`w-72 flex-shrink-0 ${showFilters ? 'block' : 'hidden'} md:block`}>
          <FilterPanel filters={filters} onChange={setFilters} />
        </aside>

        {/* Results */}
        <div className="flex-1 min-w-0">
          {/* Result header */}
          <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
            <div>
              <span className="text-gray-900 font-bold">找到 {institutions.length} 家</span>
              {filters.city && <span className="text-gray-500 text-sm ml-1">· {filters.city}</span>}
              {keyword && <span className="text-gray-500 text-sm ml-1">· 包含"{keyword}"</span>}
            </div>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="text-sm border border-gray-200 rounded-lg px-3 py-2 outline-none text-gray-700"
            >
              {SORT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>

          {institutions.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-10 h-10 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <p className="text-gray-500 text-lg mb-2">未找到符合条件的机构</p>
              <p className="text-gray-400 text-sm">请尝试调整筛选条件</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {institutions.map((inst) => (
                <InstitutionCard
                  key={inst.id}
                  institution={inst}
                  onCompare={handleCompare}
                  compareList={compareList}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Compare floating bar */}
      {compareList.length > 0 && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-gray-900 text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-4 z-50">
          <span className="text-sm">
            已选 <span className="text-blue-400 font-bold">{compareList.length}</span>/3 家机构
          </span>
          <button
            onClick={goCompare}
            disabled={compareList.length < 2}
            className="bg-blue-600 text-white text-sm font-medium px-5 py-2 rounded-xl hover:bg-blue-500 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            开始对比
          </button>
          <button
            onClick={() => setCompareList([])}
            className="text-gray-400 hover:text-white text-sm"
          >
            清空
          </button>
        </div>
      )}
    </div>
  );
}
