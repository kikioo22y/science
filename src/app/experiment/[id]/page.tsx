"use client";

import { useParams, useRouter } from "next/navigation";
import { experiments } from "@/data/experiments";
import { useLearning } from "@/context/LearningContext";
import { ChevronLeft, Play, CheckCircle, Info, BookOpen } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function ExperimentPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const experiment = experiments.find((e) => e.id === id);
  const { addRecord, getRecord } = useLearning();
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    const record = getRecord(id);
    if (record && record.progress === 100) {
      setIsCompleted(true);
    }
  }, [id, getRecord]);

  if (!experiment) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">未找到该实验</h1>
          <Link href="/" className="text-blue-600 hover:underline">返回首页</Link>
        </div>
      </div>
    );
  }

  const handleComplete = () => {
    addRecord(id, 100);
    setIsCompleted(true);
    alert("恭喜！你已完成该实验的学习。记录已同步到个人中心。");
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* 顶部导航 */}
      <div className="bg-white border-b border-slate-100 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
          <button 
            onClick={() => router.back()}
            className="flex items-center text-slate-600 hover:text-teal-600 transition-colors font-medium"
          >
            <ChevronLeft className="h-5 w-5 mr-1" />
            返回列表
          </button>
          <div className="flex items-center space-x-2">
            <span className="px-2 py-0.5 bg-teal-50 text-teal-700 text-xs font-bold rounded uppercase">
              {experiment.category}
            </span>
            <span className="text-slate-300">|</span>
            <span className="text-sm font-bold text-slate-700">{experiment.title}</span>
          </div>
          <div className="w-20"></div> {/* 占位平衡 */}
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
          {/* 模拟实验播放器区域 */}
          <div className="aspect-video bg-slate-900 relative flex items-center justify-center group">
            <img 
              src={experiment.thumbnail} 
              alt={experiment.title} 
              className="absolute inset-0 w-full h-full object-cover opacity-40 blur-sm"
            />
            <div className="relative z-10 text-center text-white p-8">
              <div className="h-20 w-20 bg-teal-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl group-hover:scale-110 transition-transform cursor-pointer">
                <Play className="h-10 w-10 fill-current ml-1" />
              </div>
              <h2 className="text-3xl font-bold mb-2">正在准备实验环境...</h2>
              <p className="text-teal-100">点击中间按钮开始沉浸式模拟实验</p>
            </div>
          </div>

          <div className="p-8">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-8">
              <div className="flex-grow max-w-2xl">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="p-2 bg-teal-50 rounded-lg text-teal-600">
                    <Info className="h-5 w-5" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">实验简介</h3>
                </div>
                <p className="text-slate-600 leading-relaxed text-lg mb-8">
                  {experiment.description}
                </p>

                <div className="flex items-center space-x-3 mb-4">
                  <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
                    <BookOpen className="h-5 w-5" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">实验目标</h3>
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <li className="flex items-start p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <span className="h-6 w-6 bg-teal-500 text-white rounded-full flex items-center justify-center text-xs font-bold mr-3 flex-shrink-0 mt-0.5">1</span>
                    <span className="text-slate-700">理解{experiment.title}的基本科学原理。</span>
                  </li>
                  <li className="flex items-start p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <span className="h-6 w-6 bg-teal-500 text-white rounded-full flex items-center justify-center text-xs font-bold mr-3 flex-shrink-0 mt-0.5">2</span>
                    <span className="text-slate-700">掌握实验器材的正确操作方法。</span>
                  </li>
                </ul>
              </div>

              <div className="md:w-72 flex-shrink-0">
                <div className="bg-slate-50 rounded-3xl p-6 border border-slate-100">
                  <h4 className="font-bold text-slate-900 mb-4 text-center">学习进度</h4>
                  {isCompleted ? (
                    <div className="text-center py-4">
                      <div className="h-16 w-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-3">
                        <CheckCircle className="h-8 w-8" />
                      </div>
                      <p className="text-green-700 font-bold">已完成学习</p>
                      <p className="text-slate-400 text-xs mt-1">记录已同步</p>
                    </div>
                  ) : (
                    <div className="space-y-4 text-center">
                      <div className="h-16 w-16 bg-slate-200 text-slate-400 rounded-full flex items-center justify-center mx-auto mb-3">
                        <CheckCircle className="h-8 w-8" />
                      </div>
                      <p className="text-slate-500 font-medium">尚未完成</p>
                      <button 
                        onClick={handleComplete}
                        className="w-full py-3 bg-teal-600 text-white rounded-xl font-bold shadow-lg shadow-teal-600/20 hover:bg-teal-700 transition-all active:scale-95"
                      >
                        标记为已完成
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
