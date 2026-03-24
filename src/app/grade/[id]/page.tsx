"use client";

import Link from "next/link";
import { experiments, Subject } from "@/data/experiments";
import { ChevronLeft, PlayCircle, Filter, Star } from "lucide-react";
import { useState, useMemo } from "react";
import { useFavorites } from "@/context/FavoritesContext";

export default function GradePage({ params }: { params: { id: string } }) {
  const gradeId = parseInt(params.id);
  const [selectedSubjects, setSelectedSubjects] = useState<Subject[]>([]);
  const { favorites, toggleFavorite } = useFavorites();
  
  const subjects: Subject[] = ["物理", "化学", "生物", "地理"];

  const gradeNames: Record<number, string> = {
    3: "三年级",
    4: "四年级",
    5: "五年级",
    6: "六年级",
  };

  const gradeName = gradeNames[gradeId] || `${gradeId}年级`;

  // 过滤逻辑
  const filteredExperiments = useMemo(() => {
    let result = experiments.filter((exp) => exp.grade === gradeId);
    if (selectedSubjects.length > 0) {
      result = result.filter((exp) => selectedSubjects.includes(exp.subject));
    }
    return result;
  }, [gradeId, selectedSubjects]);

  const toggleSubject = (subject: Subject) => {
    setSelectedSubjects(prev => 
      prev.includes(subject) 
        ? prev.filter(s => s !== subject) 
        : [...prev, subject]
    );
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* 顶部横幅 */}
      <div className="bg-primary-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link 
            href="/" 
            className="inline-flex items-center text-primary-100 hover:text-white mb-6 transition-colors"
          >
            <ChevronLeft className="h-5 w-5 mr-1" />
            返回首页
          </Link>
          <h1 className="text-3xl md:text-4xl font-bold">{gradeName}科学实验</h1>
          <p className="mt-4 text-primary-100 text-lg">
            共有 {filteredExperiments.length} 个精彩的模拟实验等待你的探索
          </p>
        </div>
      </div>

      {/* 筛选栏目 */}
      <div className="bg-white border-b border-slate-200 sticky top-16 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row md:items-center space-y-4 md:space-y-0 md:space-x-8">
            <div className="flex items-center text-slate-700 font-semibold">
              <Filter className="h-5 w-5 mr-2 text-primary-600" />
              <span>科目筛选：</span>
            </div>
            <div className="flex flex-wrap gap-4">
              {subjects.map((subject) => (
                <label 
                  key={subject}
                  className={`
                    flex items-center space-x-2 px-4 py-2 rounded-full border cursor-pointer transition-all duration-200
                    ${selectedSubjects.includes(subject) 
                      ? 'bg-primary-50 border-primary-500 text-primary-700 shadow-sm' 
                      : 'bg-white border-slate-200 text-slate-600 hover:border-primary-300 hover:bg-slate-50'}
                  `}
                >
                  <input 
                    type="checkbox"
                    className="hidden"
                    checked={selectedSubjects.includes(subject)}
                    onChange={() => toggleSubject(subject)}
                  />
                  <span className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${selectedSubjects.includes(subject) ? 'bg-primary-500 border-primary-500' : 'bg-white border-slate-300'}`}>
                    {selectedSubjects.includes(subject) && (
                      <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </span>
                  <span className="font-medium">{subject}</span>
                </label>
              ))}
              {selectedSubjects.length > 0 && (
                <button 
                  onClick={() => setSelectedSubjects([])}
                  className="text-sm text-slate-400 hover:text-primary-600 underline underline-offset-4 transition-colors ml-2"
                >
                  重置筛选
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 实验列表 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {filteredExperiments.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredExperiments.map((exp) => (
              <div 
                key={exp.id} 
                className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden group hover:shadow-md transition-shadow flex flex-col h-full"
              >
                <div className="relative h-48 w-full overflow-hidden">
                  <img 
                    src={exp.thumbnail} 
                    alt={exp.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-primary-700 text-xs font-bold rounded-full shadow-sm">
                      {exp.category}
                    </span>
                    <span className="px-3 py-1 bg-primary-600 text-white text-xs font-bold rounded-full shadow-sm">
                      {exp.subject}
                    </span>
                  </div>
                </div>
                <div className="p-6 flex-grow flex flex-col">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-primary-600 transition-colors">
                      {exp.title}
                    </h3>
                    <button 
                      onClick={() => toggleFavorite(exp.id)}
                      className="p-1 hover:bg-slate-100 rounded-full transition-colors relative group/star"
                    >
                      <Star className={`h-5 w-5 ${favorites.includes(exp.id) ? 'fill-yellow-400 text-yellow-400' : 'text-slate-300'}`} />
                      {/* 自定义即时气泡 */}
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-slate-800 text-white text-[10px] rounded opacity-0 group-hover/star:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
                        {favorites.includes(exp.id) ? "已收藏" : "收藏"}
                        {/* 小箭头 */}
                        <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-800"></div>
                      </div>
                    </button>
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed mb-6 line-clamp-2">
                    {exp.description}
                  </p>
                  <div className="mt-auto">
                    <Link 
                      href={`/experiment/${exp.id}`}
                      className="w-full py-3 px-4 bg-primary-50 text-primary-700 font-semibold rounded-lg flex items-center justify-center space-x-2 hover:bg-primary-600 hover:text-white transition-all"
                    >
                      <PlayCircle className="h-5 w-5" />
                      <span>开始实验</span>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-2xl border-2 border-dashed border-slate-200">
            <div className="text-6xl mb-4">🔬</div>
            <h3 className="text-xl font-medium text-slate-900">暂无匹配实验</h3>
            <p className="text-slate-500 mt-2">试试调整筛选条件，或者查看其他科目的实验吧！</p>
            <button 
              onClick={() => setSelectedSubjects([])}
              className="mt-6 px-6 py-2 bg-primary-600 text-white rounded-full hover:bg-primary-700 transition-colors"
            >
              显示全部实验
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
