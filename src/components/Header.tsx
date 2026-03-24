"use client";

import Link from "next/link";
import { Beaker, User, LogIn, UserPlus, ChevronDown, LogOut, Settings, History, Heart } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import AuthModal from "./AuthModal";

export default function Header() {
  const [isLoggedIn, setIsLoggedIn] = useState(true); // 默认设置为 true 以便演示
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "register">("login");
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const openAuthModal = (mode: "login" | "register") => {
    setAuthMode(mode);
    setIsAuthModalOpen(true);
  };

  // 点击外部关闭菜单
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsUserMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      <header className="bg-science-blue-green text-white sticky top-0 z-50 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center space-x-10">
              <Link href="/" className="flex items-center space-x-2 hover:opacity-90 transition-opacity">
                <div className="bg-white/20 p-1.5 rounded-lg text-white backdrop-blur-sm">
                  <Beaker className="h-6 w-6" />
                </div>
                <span className="text-xl font-bold tracking-tight">科学模拟实验</span>
              </Link>
            </div>

            <div className="flex items-center space-x-4">
              {!isLoggedIn ? (
                <>
                  <button 
                    onClick={() => openAuthModal("login")} 
                    className="flex items-center space-x-1 text-white/80 hover:text-white transition-colors font-medium text-sm"
                  >
                    <LogIn className="h-4 w-4" />
                    <span>登录</span>
                  </button>
                  <button 
                    onClick={() => openAuthModal("register")} 
                    className="bg-white text-teal-700 px-5 py-2 rounded-full text-sm font-bold hover:bg-teal-50 transition-all shadow-md hover:shadow-lg active:scale-95"
                  >
                    注册
                  </button>
                </>
              ) : (
                <div className="relative" ref={menuRef}>
                  <button 
                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                    className="flex items-center space-x-3 bg-white/10 p-1 pr-3 rounded-full border border-white/20 cursor-pointer hover:bg-white/20 transition-colors backdrop-blur-sm"
                  >
                    <div className="h-8 w-8 bg-white/20 text-white rounded-full flex items-center justify-center font-bold">
                      <User className="h-5 w-5" />
                    </div>
                    <span className="text-sm font-medium text-white">我的实验台</span>
                    <ChevronDown className={`h-4 w-4 text-white/60 transition-transform duration-200 ${isUserMenuOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {/* 用户下拉菜单 */}
                  {isUserMenuOpen && (
                    <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-slate-100 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                      <div className="px-4 py-3 border-b border-slate-50 mb-1">
                        <p className="text-sm text-slate-500">当前账户</p>
                        <p className="text-base font-bold text-slate-800 truncate">实验小小家</p>
                      </div>
                      
                      <Link 
                        href="/profile" 
                        onClick={() => setIsUserMenuOpen(false)}
                        className="flex items-center space-x-3 px-4 py-2 text-slate-600 hover:bg-slate-50 hover:text-teal-600 transition-colors"
                      >
                        <User className="h-4 w-4" />
                        <span className="text-sm font-medium">个人中心</span>
                      </Link>
                      
                      <Link 
                        href="/profile?tab=records" 
                        onClick={() => setIsUserMenuOpen(false)}
                        className="flex items-center space-x-3 px-4 py-2 text-slate-600 hover:bg-slate-50 hover:text-teal-600 transition-colors"
                      >
                        <History className="h-4 w-4" />
                        <span className="text-sm font-medium">实验记录</span>
                      </Link>
                      
                      <Link 
                        href="/profile?tab=favorites" 
                        onClick={() => setIsUserMenuOpen(false)}
                        className="flex items-center space-x-3 px-4 py-2 text-slate-600 hover:bg-slate-50 hover:text-teal-600 transition-colors"
                      >
                        <Heart className="h-4 w-4" />
                        <span className="text-sm font-medium">我的收藏</span>
                      </Link>
                      
                      <div className="border-t border-slate-50 mt-2 pt-2">
                        <button 
                          onClick={() => {
                            setIsLoggedIn(false);
                            setIsUserMenuOpen(false);
                          }}
                          className="flex items-center space-x-3 px-4 py-2 w-full text-left text-red-500 hover:bg-red-50 transition-colors"
                        >
                          <LogOut className="h-4 w-4" />
                          <span className="text-sm font-medium">退出登录</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
        initialMode={authMode} 
      />
    </>
  );
}
