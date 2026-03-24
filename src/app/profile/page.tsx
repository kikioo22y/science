"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { User, History, Heart, BookOpen, Calendar, Mail, GraduationCap, PlayCircle, Clock, Edit, Save, X as CloseIcon } from "lucide-react";
import Link from "next/link";
import { experiments } from "@/data/experiments";
import { useFavorites } from "@/context/FavoritesContext";
import { useLearning } from "@/context/LearningContext";

export default function ProfilePage() {
  const searchParams = useSearchParams();
  const initialTab = searchParams.get("tab") || "info";
  const [activeTab, setActiveTab] = useState(initialTab);
  const [isEditing, setIsEditing] = useState(false);
  const { favorites } = useFavorites();
  const { records } = useLearning();

  useEffect(() => {
    setActiveTab(searchParams.get("tab") || "info");
  }, [searchParams]);

  // 模拟数据
  const [user, setUser] = useState({
    name: "实验小小家",
    email: "student@science.edu",
    grade: "四年级",
    joinDate: "2026-01-15",
    avatar: null
  });

  const [editForm, setEditForm] = useState({ ...user });

  const handleSave = () => {
    setUser({ ...editForm });
    setIsEditing(false);
  };

  const learningRecords = records;

  const favoriteIds = favorites;

  const tabs = [
    { id: "info", label: "个人信息", icon: User },
    { id: "records", label: "实验记录", icon: History },
    { id: "favorites", label: "我的收藏", icon: Heart },
  ];

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row gap-8 items-stretch">
          {/* 左侧导航 */}
          <aside className="md:w-1/4 lg:w-1/5 xl:w-1/4">
            <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden h-full flex flex-col">
              <div className="p-6 bg-gradient-to-br from-teal-500 to-teal-600 text-white text-center">
                <div className="h-20 w-20 bg-white/20 backdrop-blur-md rounded-full mx-auto mb-4 flex items-center justify-center border-2 border-white/30">
                  <User className="h-10 w-10 text-white" />
                </div>
                <h2 className="text-xl font-bold">{user.name}</h2>
                <p className="text-teal-100 text-sm">{user.grade}</p>
              </div>
              
              <nav className="p-2 flex-grow">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 mb-1
                      ${activeTab === tab.id 
                        ? 'bg-teal-50 text-teal-600 font-bold' 
                        : 'text-slate-600 hover:bg-slate-50'}`}
                  >
                    <tab.icon className={`h-5 w-5 ${activeTab === tab.id ? 'text-teal-600' : 'text-slate-400'}`} />
                    <span>{tab.label}</span>
                  </button>
                ))}
              </nav>
            </div>
          </aside>

          {/* 右侧内容 */}
          <main className="md:w-3/4 lg:w-4/5 xl:w-3/4">
            <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8 h-full min-h-[500px]">
              {activeTab === "info" && (
                <div className="animate-in fade-in slide-in-from-right-4 duration-300">
                  <div className="flex justify-between items-center mb-8">
                    <h3 className="text-2xl font-bold text-slate-900 flex items-center">
                      <span className="w-1.5 h-8 bg-teal-500 rounded-full mr-3"></span>
                      基本信息
                    </h3>
                    {!isEditing ? (
                      <button 
                        onClick={() => {
                          setEditForm({ ...user });
                          setIsEditing(true);
                        }}
                        className="flex items-center space-x-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl transition-all font-medium text-sm"
                      >
                        <Edit className="h-4 w-4" />
                        <span>编辑资料</span>
                      </button>
                    ) : (
                      <div className="flex items-center space-x-2">
                        <button 
                          onClick={handleSave}
                          className="flex items-center space-x-2 px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-xl transition-all font-medium text-sm shadow-sm"
                        >
                          <Save className="h-4 w-4" />
                          <span>保存</span>
                        </button>
                        <button 
                          onClick={() => setIsEditing(false)}
                          className="flex items-center space-x-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl transition-all font-medium text-sm"
                        >
                          <CloseIcon className="h-4 w-4" />
                          <span>取消</span>
                        </button>
                      </div>
                    )}
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-6">
                      <div className="flex items-center space-x-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                        <div className="h-12 w-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-teal-600">
                          <User className="h-6 w-6" />
                        </div>
                        <div className="flex-grow">
                          <p className="text-xs text-slate-400 font-medium">昵称</p>
                          {isEditing ? (
                            <input 
                              type="text" 
                              value={editForm.name}
                              onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                              className="w-full bg-white border border-slate-200 rounded-lg px-2 py-1 mt-1 text-slate-800 font-bold focus:ring-2 focus:ring-teal-500 outline-none"
                            />
                          ) : (
                            <p className="text-slate-800 font-bold">{user.name}</p>
                          )}
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-4 p-4 bg-slate-50 rounded-2xl border border-slate-100 opacity-80">
                        <div className="h-12 w-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-blue-600">
                          <Mail className="h-6 w-6" />
                        </div>
                        <div>
                          <p className="text-xs text-slate-400 font-medium">注册邮箱 (不可更改)</p>
                          <p className="text-slate-800 font-bold">{user.email}</p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-6">
                      <div className="flex items-center space-x-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                        <div className="h-12 w-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-purple-600">
                          <GraduationCap className="h-6 w-6" />
                        </div>
                        <div className="flex-grow">
                          <p className="text-xs text-slate-400 font-medium">当前年级</p>
                          {isEditing ? (
                            <select 
                              value={editForm.grade}
                              onChange={(e) => setEditForm({ ...editForm, grade: e.target.value })}
                              className="w-full bg-white border border-slate-200 rounded-lg px-2 py-1 mt-1 text-slate-800 font-bold focus:ring-2 focus:ring-teal-500 outline-none"
                            >
                              <option value="三年级">三年级</option>
                              <option value="四年级">四年级</option>
                              <option value="五年级">五年级</option>
                              <option value="六年级">六年级</option>
                            </select>
                          ) : (
                            <p className="text-slate-800 font-bold">{user.grade}</p>
                          )}
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-4 p-4 bg-slate-50 rounded-2xl border border-slate-100 opacity-80">
                        <div className="h-12 w-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-orange-600">
                          <Calendar className="h-6 w-6" />
                        </div>
                        <div>
                          <p className="text-xs text-slate-400 font-medium">加入时间</p>
                          <p className="text-slate-800 font-bold">{user.joinDate}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-12 p-6 bg-teal-50 rounded-2xl border border-teal-100">
                    <h4 className="font-bold text-teal-900 mb-2 flex items-center">
                      <span className="mr-2">📈</span> 学习进度统计
                    </h4>
                    <div className="grid grid-cols-3 gap-4 mt-4 text-center">
                      <div>
                        <p className="text-2xl font-black text-teal-600">{learningRecords.length}</p>
                        <p className="text-xs text-teal-700 font-medium">已学实验</p>
                      </div>
                      <div>
                        <p className="text-2xl font-black text-blue-600">{favoriteIds.length}</p>
                        <p className="text-xs text-blue-700 font-medium">收藏实验</p>
                      </div>
                      <div>
                        <p className="text-2xl font-black text-purple-600">
                          {learningRecords.length > 0 
                            ? Math.round(learningRecords.reduce((acc, r) => acc + r.progress, 0) / learningRecords.length)
                            : 0}%
                        </p>
                        <p className="text-xs text-purple-700 font-medium">平均进度</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "records" && (
                <div className="animate-in fade-in slide-in-from-right-4 duration-300">
                  <h3 className="text-2xl font-bold text-slate-900 mb-8 flex items-center">
                    <span className="w-1.5 h-8 bg-blue-500 rounded-full mr-3"></span>
                    实验学习记录
                  </h3>
                  
                  <div className="space-y-4">
                    {learningRecords.length > 0 ? (
                      learningRecords.map((record) => {
                        const exp = experiments.find(e => e.id === record.id);
                        if (!exp) return null;
                        return (
                          <div key={record.id} className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100 group hover:border-blue-200 transition-all">
                            <div className="h-16 w-24 rounded-lg overflow-hidden flex-shrink-0">
                              <img src={exp.thumbnail} alt={exp.title} className="w-full h-full object-cover" />
                            </div>
                            <div className="flex-grow">
                              <h4 className="font-bold text-slate-800 group-hover:text-blue-600 transition-colors">{exp.title}</h4>
                              <div className="flex items-center text-xs text-slate-400 mt-1 space-x-4">
                                <span className="flex items-center"><Clock className="h-3 w-3 mr-1" /> {record.date}</span>
                                <span className="flex items-center"><BookOpen className="h-3 w-3 mr-1" /> {exp.category}</span>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-sm font-bold text-blue-600">{record.progress}%</div>
                              <div className="w-20 h-1.5 bg-slate-200 rounded-full mt-1 overflow-hidden">
                                <div className="h-full bg-blue-500" style={{ width: `${record.progress}%` }}></div>
                              </div>
                            </div>
                            <Link href={`/experiment/${exp.id}`} className="p-2 bg-white rounded-full shadow-sm text-slate-400 hover:text-blue-600 transition-colors">
                              <PlayCircle className="h-6 w-6" />
                            </Link>
                          </div>
                        );
                      })
                    ) : (
                      <div className="text-center py-20 bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200">
                        <div className="text-5xl mb-4">🧪</div>
                        <h4 className="text-lg font-bold text-slate-900">暂无实验记录</h4>
                        <p className="text-slate-500 mt-2">快去选择一个实验开始探索吧！</p>
                        <Link 
                          href="/"
                          className="mt-6 inline-flex items-center px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors"
                        >
                          前往实验大厅
                        </Link>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {activeTab === "favorites" && (
                <div className="animate-in fade-in slide-in-from-right-4 duration-300">
                  <h3 className="text-2xl font-bold text-slate-900 mb-8 flex items-center">
                    <span className="w-1.5 h-8 bg-pink-500 rounded-full mr-3"></span>
                    我的收藏
                  </h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {favoriteIds.map((id) => {
                      const exp = experiments.find(e => e.id === id);
                      if (!exp) return null;
                      return (
                        <Link 
                          key={exp.id}
                          href={`/experiment/${exp.id}`}
                          className="group flex flex-col bg-slate-50 rounded-2xl border border-slate-100 hover:border-pink-200 hover:shadow-md transition-all overflow-hidden"
                        >
                          <div className="aspect-video relative overflow-hidden">
                            <img src={exp.thumbnail} alt={exp.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                            <div className="absolute top-3 right-3 p-1.5 bg-white/90 backdrop-blur-sm rounded-full text-pink-500 shadow-sm">
                              <Heart className="h-4 w-4 fill-current" />
                            </div>
                          </div>
                          <div className="p-4">
                            <h4 className="font-bold text-slate-800 group-hover:text-pink-600 transition-colors">{exp.title}</h4>
                            <p className="text-xs text-slate-400 mt-1">{exp.category} · {exp.grade}年级</p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
