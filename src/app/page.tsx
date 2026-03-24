"use client";

import Link from "next/link";
import { BookOpen, GraduationCap, Microscope, Rocket, ArrowRight, PlayCircle, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { experiments } from "@/data/experiments";
import { useFavorites } from "@/context/FavoritesContext";

export default function Home() {
  const [selectedGradeId, setSelectedGradeId] = useState(3);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const { favorites, toggleFavorite } = useFavorites();
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const handleToggleFavorite = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(id);
  };

  // 当年级选择变化时，5秒后自动折叠并回到顶部
  useEffect(() => {
    // 滚动到页面顶部
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // 清除之前的定时器
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    // 如果当前是展开状态，则设置定时器
    if (!isCollapsed) {
      timerRef.current = setTimeout(() => {
        setIsCollapsed(true);
      }, 5000);
    }

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [selectedGradeId]);

  const toggleSidebar = () => {
    // 手动切换时清除定时器，避免干扰
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    setIsCollapsed(!isCollapsed);
  };

  const grades = [
    {
      id: 3,
      name: "三年级",
      icon: <BookOpen className="h-8 w-8 text-teal-600" />,
      description: "探索身边的科学，认识动植物和水资源",
      color: "from-teal-50 to-emerald-100",
      borderColor: "border-teal-200",
      activeColor: "bg-teal-500",
    },
    {
      id: 4,
      name: "四年级",
      icon: <Microscope className="h-8 w-8 text-cyan-600" />,
      description: "研究天气变化，学习电路和声音的奥秘",
      color: "from-cyan-50 to-blue-100",
      borderColor: "border-cyan-200",
      activeColor: "bg-cyan-500",
    },
    {
      id: 5,
      name: "五年级",
      icon: <GraduationCap className="h-8 w-8 text-sky-600" />,
      description: "深入了解人体系统，探索光与影的世界",
      color: "from-sky-50 to-indigo-100",
      borderColor: "border-sky-200",
      activeColor: "bg-sky-500",
    },
    {
      id: 6,
      name: "六年级",
      icon: <Rocket className="h-8 w-8 text-blue-600" />,
      description: "仰望星空探索宇宙，研究微小世界与能量",
      color: "from-blue-50 to-slate-100",
      borderColor: "border-blue-200",
      activeColor: "bg-blue-500",
    },
  ];

  const selectedGrade = grades.find(g => g.id === selectedGradeId) || grades[0];
  const gradeExperiments = experiments.filter(exp => exp.grade === selectedGradeId);

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* 主体内容布局 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* 左侧：年级选择板块 */}
          <aside className={`sticky top-24 transition-all duration-500 ease-in-out z-30 ${isCollapsed ? 'lg:w-20' : 'lg:w-1/4'}`}>
            <div>
              <div className="mb-6 flex items-center justify-between">
                {!isCollapsed && (
                  <div className="flex items-center">
                    <div className="h-6 w-1 bg-teal-500 rounded-full mr-3"></div>
                    <h2 className="text-xl font-bold text-slate-900">选择年级</h2>
                  </div>
                )}
                <button 
                  onClick={toggleSidebar}
                  className={`p-2 hover:bg-slate-200 rounded-lg transition-colors text-slate-500 ${isCollapsed ? 'mx-auto' : ''}`}
                  title={isCollapsed ? "展开" : "收起"}
                >
                  {isCollapsed ? <ChevronRight className="h-5 w-5" /> : <ChevronLeft className="h-5 w-5" />}
                </button>
              </div>

              <div className="space-y-3">
                {grades.map((grade) => (
                  <button
                    key={grade.id}
                    onClick={() => {
                      setSelectedGradeId(grade.id);
                      // 如果当前是收起状态，点击后自动展开，并重新计时
                      if (isCollapsed) {
                        setIsCollapsed(false);
                      }
                    }}
                    className={`w-full group text-left bg-white rounded-xl border transition-all duration-300 relative overflow-hidden flex items-center
                      ${isCollapsed ? 'p-3 justify-center' : 'p-4'}
                      ${selectedGradeId === grade.id 
                        ? `shadow-md ${grade.borderColor} ring-1 ring-offset-0 ring-opacity-50 ring-teal-500` 
                        : 'border-slate-100 hover:border-slate-300 shadow-sm'}`}
                  >
                    <div className={`absolute top-0 left-0 w-1.5 h-full transition-colors ${selectedGradeId === grade.id ? grade.activeColor : 'bg-slate-100'}`}></div>
                    <div className={`rounded-lg shadow-sm group-hover:scale-105 transition-transform duration-300 ${isCollapsed ? '' : 'mr-4'} ${selectedGradeId === grade.id ? 'bg-slate-50' : 'bg-white'} ${isCollapsed ? 'p-1' : 'p-2'}`}>
                      {grade.icon}
                    </div>
                    {!isCollapsed && (
                      <>
                        <div>
                          <h3 className={`font-bold transition-colors ${selectedGradeId === grade.id ? 'text-slate-900' : 'text-slate-600'}`}>
                            {grade.name}
                          </h3>
                          <p className="text-xs text-slate-400 mt-0.5">
                            {experiments.filter(e => e.grade === grade.id).length} 个实验
                          </p>
                        </div>
                        {selectedGradeId === grade.id && (
                          <div className="ml-auto text-teal-600">
                            <ArrowRight className="h-5 w-5" />
                          </div>
                        )}
                      </>
                    )}
                    {/* 折叠时悬浮显示名称 */}
                    {isCollapsed && (
                      <div className="absolute left-full ml-2 px-2 py-1 bg-slate-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50">
                        {grade.name}
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* 右侧：实验列表 */}
          <main className="flex-grow">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden mb-8">
              <div className={`h-2 w-full bg-gradient-to-r ${selectedGrade.color}`}></div>
              <div className="p-8">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold text-white ${selectedGrade.activeColor.replace('bg-', 'bg-')}`}>
                        {selectedGrade.name}
                      </span>
                      <h2 className="text-2xl font-bold text-slate-900">课程目录</h2>
                    </div>
                    <p className="text-slate-500">{selectedGrade.description}</p>
                  </div>
                  <Link 
                    href={`/grade/${selectedGrade.id}`}
                    className="inline-flex items-center text-teal-600 hover:text-teal-700 font-semibold transition-colors"
                  >
                    查看全部详情 <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {gradeExperiments.map((exp) => (
                    <Link 
                      key={exp.id}
                      href={`/experiment/${exp.id}`}
                      className="group flex flex-col bg-slate-50 rounded-xl border border-slate-100 hover:border-teal-200 hover:shadow-md transition-all duration-300 overflow-hidden h-full"
                    >
                      <div className="aspect-video w-full overflow-hidden relative">
                        <img 
                          src={exp.thumbnail} 
                          alt={exp.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                          <PlayCircle className="h-12 w-12 text-white" />
                        </div>
                        <div className="absolute top-3 left-3">
                          <span className="px-2 py-1 bg-white/90 backdrop-blur-sm rounded text-[10px] font-bold text-slate-700 shadow-sm uppercase">
                            {exp.category}
                          </span>
                        </div>
                      </div>
                      <div className="p-5 flex-grow flex flex-col">
                        <div className="flex items-center gap-2 mb-2">
                          <span className={`w-2 h-2 rounded-full ${exp.subject === '生物' ? 'bg-green-500' : exp.subject === '化学' ? 'bg-blue-500' : exp.subject === '地理' ? 'bg-orange-500' : 'bg-purple-500'}`}></span>
                          <span className="text-xs font-medium text-slate-400">{exp.subject}</span>
                        </div>
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="text-lg font-bold text-slate-800 group-hover:text-teal-600 transition-colors">
                            {exp.title}
                          </h3>
                          <button 
                            onClick={(e) => handleToggleFavorite(e, exp.id)}
                            className="p-1 hover:bg-slate-200 rounded-full transition-colors relative group/star"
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
                        <p className="text-sm text-slate-500 line-clamp-2 leading-relaxed mb-6">
                          {exp.description}
                        </p>
                        
                        <div className="mt-auto">
                          <div className="w-full py-2.5 bg-white border border-slate-200 text-slate-700 font-bold rounded-lg flex items-center justify-center space-x-2 group-hover:bg-teal-600 group-hover:text-white group-hover:border-teal-600 transition-all">
                            <PlayCircle className="h-4 w-4" />
                            <span>开始实验</span>
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
