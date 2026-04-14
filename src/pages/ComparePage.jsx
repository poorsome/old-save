import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { getById, institutions } from '../data/institutions';

const COMPARE_ROWS = [
  { label: '机构类型', key: 'type' },
  { label: '所在城市', render: (i) => `${i.city} · ${i.district}` },
  { label: '月费范围', render: (i) => `¥${i.priceMin.toLocaleString()} - ${i.priceMax.toLocaleString()}` },
  { label: '用户评分', render: (i) => `⭐ ${i.rating}（${i.reviewCount}条）` },
  { label: '总床位', render: (i) => `${i.capacity} 床` },
  { label: '当前空位', render: (i) => i.availability === 0 ? '暂无空位' : `${i.availability} 位` },
  { label: '成立年份', render: (i) => `${i.established} 年` },
  { label: '收住类型', render: (i) => i.careLevel.join('、') },
  { label: '24小时护理', render: (i) => i.services.includes('24小时护理') },
  { label: '医疗保健', render: (i) => i.services.includes('医疗保健') },
  { label: '康复训练', render: (i) => i.services.includes('康复训练') },
  { label: '中医调理', render: (i) => i.services.includes('中医调理') },
  { label: '营养配餐', render: (i) => i.services.includes('营养配餐') },
  { label: '心理疏导', render: (i) => i.services.includes('心理疏导') },
  { label: '认知症照护', render: (i) => i.services.includes('认知症照护') },
  { label: '定期体检', render: (i) => i.services.includes('定期体检') },
  { label: '上门服务', render: (i) => i.services.includes('上门服务') },
  { label: '许可证号', key: 'license' },
];

const TYPE_COLORS = {
  '综合型养老院': 'bg-blue-100 text-blue-700',
  '医养结合型': 'bg-green-100 text-green-700',
  '社区嵌入型': 'bg-orange-100 text-orange-700',
  '高端养老社区': 'bg-purple-100 text-purple-700',
  '认知症专护': 'bg-red-100 text-red-700',
};

function CellValue({ value }) {
  if (typeof value === 'boolean') {
    return value ? (
      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-green-100">
        <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
        </svg>
      </span>
    ) : (
      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-gray-100">
        <svg className="w-4 h-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </span>
    );
  }
  return <span className="text-sm text-gray-700">{value}</span>;
}

export default function ComparePage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const ids = (searchParams.get('ids') || '').split(',').filter(Boolean).map(Number);
  const selected = ids.map((id) => getById(id)).filter(Boolean);

  const topInst = institutions.sort((a, b) => b.rating - a.rating).slice(0, 6);

  if (selected.length === 0) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-12 h-12 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
              d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
        </div>
        <h2 className="text-xl font-bold text-gray-900 mb-2">暂无对比机构</h2>
        <p className="text-gray-500 mb-8">请先从搜索结果中选择 2-3 家机构加入对比</p>

        <h3 className="font-bold text-gray-700 mb-4 text-left">快速添加对比（点击添加）</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-left">
          {topInst.map((inst) => (
            <button
              key={inst.id}
              onClick={() => {
                const newIds = [...ids, inst.id].slice(0, 3);
                navigate(`/compare?ids=${newIds.join(',')}`);
              }}
              disabled={ids.includes(inst.id) || ids.length >= 3}
              className="bg-white border border-gray-200 rounded-xl p-4 text-left hover:border-blue-300 hover:shadow-sm transition-all disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <p className="font-medium text-gray-900 text-sm mb-1">{inst.name}</p>
              <p className="text-xs text-gray-500">{inst.city} · {inst.type}</p>
              <p className="text-xs text-orange-500 mt-1">¥{inst.priceMin.toLocaleString()}/月起</p>
            </button>
          ))}
        </div>
      </div>
    );
  }

  const removeInst = (id) => {
    const newIds = ids.filter((x) => x !== id);
    navigate(newIds.length > 0 ? `/compare?ids=${newIds.join(',')}` : '/compare');
  };

  const addSlots = 3 - selected.length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">机构对比</h1>
          <p className="text-gray-500 text-sm mt-1">最多同时对比 3 家机构</p>
        </div>
        <Link to="/search" className="text-blue-600 text-sm hover:underline flex items-center gap-1">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          继续添加机构
        </Link>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-gray-100 shadow-sm bg-white">
        <table className="w-full min-w-[640px]">
          <thead>
            <tr className="border-b border-gray-100">
              {/* Label column */}
              <th className="w-32 px-5 py-4 text-left bg-gray-50 rounded-tl-2xl">
                <span className="text-xs text-gray-400 font-medium uppercase tracking-wide">对比项目</span>
              </th>

              {/* Institution columns */}
              {selected.map((inst) => (
                <th key={inst.id} className="px-5 py-4 text-left bg-white">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${TYPE_COLORS[inst.type] || 'bg-gray-100 text-gray-600'}`}>
                        {inst.type}
                      </span>
                      <p className="font-bold text-gray-900 mt-1.5 text-base leading-tight">{inst.name}</p>
                    </div>
                    <button
                      onClick={() => removeInst(inst.id)}
                      className="text-gray-300 hover:text-gray-500 flex-shrink-0 mt-0.5"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                </th>
              ))}

              {/* Empty add slots */}
              {Array.from({ length: addSlots }).map((_, idx) => (
                <th key={`empty-${idx}`} className="px-5 py-4 bg-white">
                  <Link
                    to="/search"
                    className="flex flex-col items-center justify-center h-16 border-2 border-dashed border-gray-200 rounded-xl hover:border-blue-300 hover:bg-blue-50 transition-colors text-gray-400 hover:text-blue-500"
                  >
                    <svg className="w-5 h-5 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    <span className="text-xs">添加机构</span>
                  </Link>
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {COMPARE_ROWS.map((row, rowIdx) => {
              const isService = typeof (row.render ? row.render(selected[0]) : selected[0][row.key]) === 'boolean';
              return (
                <tr
                  key={row.label}
                  className={`border-b border-gray-50 last:border-0 ${rowIdx % 2 === 0 ? 'bg-white' : 'bg-gray-50/30'}`}
                >
                  <td className="px-5 py-3.5 bg-gray-50/80">
                    <span className="text-xs font-medium text-gray-500">{row.label}</span>
                  </td>
                  {selected.map((inst) => {
                    const val = row.render ? row.render(inst) : inst[row.key];
                    return (
                      <td key={inst.id} className="px-5 py-3.5">
                        <CellValue value={val} />
                      </td>
                    );
                  })}
                  {Array.from({ length: addSlots }).map((_, idx) => (
                    <td key={idx} className="px-5 py-3.5">
                      <span className="text-gray-200">—</span>
                    </td>
                  ))}
                </tr>
              );
            })}

            {/* CTA row */}
            <tr className="bg-gray-50/50">
              <td className="px-5 py-4 bg-gray-50/80">
                <span className="text-xs font-medium text-gray-500">操作</span>
              </td>
              {selected.map((inst) => (
                <td key={inst.id} className="px-5 py-4">
                  <Link
                    to={`/institution/${inst.id}`}
                    className="block w-full text-center bg-blue-600 text-white text-sm font-medium py-2 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    查看详情
                  </Link>
                </td>
              ))}
              {Array.from({ length: addSlots }).map((_, idx) => (
                <td key={idx} className="px-5 py-4" />
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      {/* Compare tip */}
      <div className="mt-6 bg-blue-50 border border-blue-100 rounded-xl p-4">
        <p className="text-sm text-blue-700">
          <span className="font-medium">对比提示：</span>
          以上数据仅供参考，具体收费标准、服务项目和床位情况请直接联系机构确认。建议实地考察后再做决定。
        </p>
      </div>
    </div>
  );
}
