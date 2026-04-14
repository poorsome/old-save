import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">颐</span>
              </div>
              <span className="text-white font-bold text-lg">颐安乐居</span>
            </div>
            <p className="text-sm leading-relaxed mb-4">
              专注于帮助老年人及其家属找到最合适的养老机构，整合北上广深优质养老资源，提供智能匹配与对比服务。
            </p>
            <p className="text-xs text-gray-500">
              服务热线：400-800-9999 &nbsp;|&nbsp; 工作时间：周一至周日 9:00-21:00
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-medium mb-3 text-sm">平台功能</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/search" className="hover:text-white transition-colors">找机构</Link></li>
              <li><Link to="/recommend" className="hover:text-white transition-colors">AI智能推荐</Link></li>
              <li><Link to="/compare" className="hover:text-white transition-colors">机构对比</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-medium mb-3 text-sm">服务城市</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/search?city=北京" className="hover:text-white transition-colors">北京</Link></li>
              <li><Link to="/search?city=上海" className="hover:text-white transition-colors">上海</Link></li>
              <li><Link to="/search?city=广州" className="hover:text-white transition-colors">广州</Link></li>
              <li><Link to="/search?city=深圳" className="hover:text-white transition-colors">深圳</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-600">© 2024 颐安乐居 版权所有</p>
          <p className="text-xs text-gray-600">本平台信息仅供参考，请以机构实际情况为准</p>
        </div>
      </div>
    </footer>
  );
}
