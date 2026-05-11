import React, { useState } from 'react';
import {
    Home, FileText, BarChart2, User, Settings,
    ChevronRight, Edit3, Search, ArrowLeft, CheckCircle2,
    Bell, Check
} from 'lucide-react';

// --- [Components] ---W

// 1. Home View Component
const HomeView = ({ setView }) => (
    <div className="flex-1 overflow-y-auto bg-gray-50 pb-20">
        {/* Header */}
        <div className="flex justify-between items-center p-5 bg-white">
            <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-teal-500 rounded-lg flex items-center justify-center text-white font-bold text-xl">P</div>
                <span className="font-bold text-lg tracking-tight">PREMIUM</span>
            </div>
            <button className="text-gray-500 hover:text-gray-800"><Settings size={24} /></button>
        </div>

        {/* Top Summary */}
        <div className="px-5 py-3 flex gap-4 bg-white">
            <div className="flex-1 text-center">
                <p className="text-xs text-gray-500 mb-1">수능(대학수학능력시험)</p>
                <p className="font-bold text-xl text-gray-800">D-170</p>
            </div>
            <div className="w-px bg-gray-200"></div>
            <div className="flex-1 text-center">
                <p className="text-xs text-gray-500 mb-1">이번 달 남은 모의고사</p>
                <p className="font-bold text-xl text-gray-800">0-2</p>
            </div>
        </div>

        {/* Main Banner */}
        <div className="p-5">
            <div className="bg-teal-500 rounded-2xl p-5 text-white shadow-md relative overflow-hidden">
                <div className="relative z-10">
                    <span className="inline-block px-2 py-1 bg-teal-600 rounded text-[10px] font-bold mb-2">D-45</span>
                    <h2 className="text-xl font-bold mb-1">[7월] 고3 THE PREMIUM<br />모의고사 답안 입력</h2>
                    <p className="text-teal-100 text-sm mt-2">지금 바로 가채점을 시작하세요!</p>
                </div>
                {/* Decorative elements */}
                <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-teal-400 rounded-full opacity-50"></div>
                <FileText className="absolute right-4 bottom-4 text-white opacity-80" size={48} />
            </div>
        </div>

        {/* Quick Actions */}
        <div className="px-5 flex gap-4 mb-6">
            <button
                onClick={() => setView('examList')}
                className="flex-1 bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex flex-col items-center justify-center gap-3 active:scale-95 transition-transform"
            >
                <div className="w-12 h-12 bg-teal-50 rounded-full flex items-center justify-center text-teal-600">
                    <Edit3 size={24} />
                </div>
                <div className="text-center">
                    <p className="font-bold text-gray-800">답안 입력</p>
                    <p className="text-[10px] text-gray-400 mt-1">OMR 답안을<br />빠르게 입력하세요</p>
                </div>
            </button>
            <button className="flex-1 bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex flex-col items-center justify-center gap-3 active:scale-95 transition-transform">
                <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-500">
                    <Search size={24} />
                </div>
                <div className="text-center">
                    <p className="font-bold text-gray-800">성적 조회</p>
                    <p className="text-[10px] text-gray-400 mt-1">나의 목표와 성적을<br />한눈에 확인하세요</p>
                </div>
            </button>
        </div>

        {/* Grade Cutoff Preview */}
        <div className="px-5 mb-6">
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="font-bold text-gray-800">등급컷 컷</h3>
                    <span className="text-xs text-gray-400 flex items-center">더보기 <ChevronRight size={14} /></span>
                </div>
                <p className="text-sm font-medium text-gray-700 mb-3">2026학년도 11월 고3 THE PREMIUM</p>
                <div className="flex gap-3">
                    <div className="flex-1 border border-teal-100 rounded-xl overflow-hidden">
                        <div className="bg-teal-500 text-white text-center py-2 text-xs font-bold">화법과 작문</div>
                        <div className="bg-white text-center py-3">
                            <div className="flex justify-between px-4 text-sm mb-1"><span className="text-gray-500">1등급</span><span className="font-bold text-teal-600">95</span></div>
                            <div className="flex justify-between px-4 text-sm mb-1"><span className="text-gray-500">2등급</span><span className="font-bold text-teal-600">88</span></div>
                            <div className="flex justify-between px-4 text-sm"><span className="text-gray-500">3등급</span><span className="font-bold text-teal-600">80</span></div>
                        </div>
                    </div>
                    <div className="flex-1 border border-teal-100 rounded-xl overflow-hidden">
                        <div className="bg-teal-500 text-white text-center py-2 text-xs font-bold">언어와 매체</div>
                        <div className="bg-white text-center py-3">
                            <div className="flex justify-between px-4 text-sm mb-1"><span className="text-gray-500">1등급</span><span className="font-bold text-teal-600">93</span></div>
                            <div className="flex justify-between px-4 text-sm mb-1"><span className="text-gray-500">2등급</span><span className="font-bold text-teal-600">86</span></div>
                            <div className="flex justify-between px-4 text-sm"><span className="text-gray-500">3등급</span><span className="font-bold text-teal-600">77</span></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        {/* Notices */}
        <div className="px-5 mb-8">
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="font-bold text-gray-800">공지사항</h3>
                    <span className="text-xs text-gray-400 flex items-center">더보기 <ChevronRight size={14} /></span>
                </div>
                <ul className="space-y-4">
                    <li className="flex justify-between items-start">
                        <div>
                            <p className="text-sm text-gray-800 font-medium truncate w-64">제 8회 더프 프리미엄 모의고사 빠른 정답</p>
                            <p className="text-xs text-gray-400 mt-1">2026.05.10</p>
                        </div>
                        <ChevronRight size={16} className="text-gray-300 mt-1" />
                    </li>
                    <div className="h-px bg-gray-100"></div>
                    <li className="flex justify-between items-start">
                        <div>
                            <p className="text-sm text-gray-800 font-medium truncate w-64">홈페이지 개인정보 수정 및 이용 약관 변경 안내</p>
                            <p className="text-xs text-gray-400 mt-1">2026.05.01</p>
                        </div>
                        <ChevronRight size={16} className="text-gray-300 mt-1" />
                    </li>
                </ul>
            </div>
        </div>
    </div>
);

// 2. Exam List View Component
const ExamListView = ({ setView }) => {
    const exams = [
        { id: 1, month: '3월', title: '고3 THE PREMIUM 모의고사', status: '입력완료', statusColor: 'bg-gray-400', date: '2026.03.24' },
        { id: 2, month: '4월', title: '고3 THE PREMIUM 모의고사', status: '채점결과', statusColor: 'bg-teal-500', date: '2026.04.17' },
        { id: 3, month: '6월', title: '고3 THE PREMIUM 모의고사', status: 'D-42', statusColor: 'bg-blue-500', date: '예정' },
        { id: 4, month: '7월', title: '고3 THE PREMIUM 모의고사', status: '진행중', statusColor: 'bg-teal-400', date: '예정' },
    ];

    return (
        <div className="flex-1 flex flex-col bg-gray-50 h-full">
            {/* Top App Bar */}
            <div className="bg-white px-5 py-4 flex items-center shadow-sm z-10 sticky top-0">
                <button onClick={() => setView('home')} className="mr-4 text-gray-800">
                    <ArrowLeft size={24} />
                </button>
                <h1 className="font-bold text-lg flex-1">답안 입력</h1>
            </div>

            <div className="p-5 overflow-y-auto pb-20">
                <p className="text-sm text-gray-500 mb-6 bg-blue-50 p-3 rounded-lg border border-blue-100 flex items-start gap-2">
                    <Bell size={16} className="text-blue-500 mt-0.5 flex-shrink-0" />
                    <span>OMR 리더기 기능 연결 안내<br />쉽게 답안을 스캔할 수 있습니다.</span>
                </p>

                <div className="bg-white rounded-xl shadow-sm border border-gray-200 mb-6 p-4 flex justify-between items-center">
                    <span className="font-medium text-gray-800">전체 시험 (년도별)</span>
                    <ChevronRight size={20} className="text-gray-400 rotate-90" />
                </div>

                <div className="space-y-4">
                    {exams.map((exam) => (
                        <div
                            key={exam.id}
                            onClick={() => exam.status === '채점결과' ? setView('omrInput') : null}
                            className={`bg-white rounded-2xl p-5 border shadow-sm transition-all ${exam.status === '채점결과' ? 'border-teal-400 cursor-pointer hover:shadow-md' : 'border-gray-100 opacity-70'}`}
                        >
                            <div className="flex justify-between items-center mb-2">
                                <span className={`px-2 py-0.5 rounded text-[10px] font-bold text-white ${exam.statusColor}`}>
                                    {exam.status}
                                </span>
                                <span className="text-xs text-gray-400">{exam.date}</span>
                            </div>
                            <h3 className="font-bold text-gray-800 text-lg">[{exam.month}] {exam.title}</h3>
                            {exam.status === '채점결과' && (
                                <div className="mt-4 flex justify-end">
                                    <span className="text-sm text-teal-600 font-medium flex items-center gap-1">
                                        답안지 보기 <ChevronRight size={16} />
                                    </span>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

// 3. OMR Input View Component
const OMRInputView = ({ setView }) => {
    // Mock answers state: { questionNumber: selectedOption }
    const [answers, setAnswers] = useState({});

    const handleSelect = (qNum, option) => {
        setAnswers(prev => ({ ...prev, [qNum]: option }));
    };

    // Generate 20 mock questions for demo
    const questions = Array.from({ length: 20 }, (_, i) => i + 1);

    return (
        <div className="flex-1 flex flex-col bg-gray-50 h-full">
            {/* Top App Bar */}
            <div className="bg-white px-5 py-4 flex items-center shadow-sm z-10 sticky top-0 border-b border-gray-100">
                <button onClick={() => setView('examList')} className="mr-4 text-gray-800">
                    <ArrowLeft size={24} />
                </button>
                <h1 className="font-bold text-lg flex-1 text-center pr-8">국어 OMR 입력</h1>
            </div>

            <div className="p-4 bg-white mb-2 shadow-sm text-center">
                <h2 className="text-sm font-bold text-gray-800">[4월] 고3 THE PREMIUM 모의고사</h2>
                <div className="flex justify-center gap-4 mt-3">
                    <div className="flex items-center gap-1"><div className="w-3 h-3 rounded-full bg-teal-500"></div><span className="text-xs text-gray-600">입력됨</span></div>
                    <div className="flex items-center gap-1"><div className="w-3 h-3 rounded-full border border-gray-300"></div><span className="text-xs text-gray-600">미입력</span></div>
                </div>
            </div>

            {/* OMR Grid Area */}
            <div className="flex-1 overflow-y-auto p-4 pb-24">
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-2">
                    {/* OMR Header Columns */}
                    <div className="grid grid-cols-2 gap-4 mb-2 border-b border-gray-100 pb-2">
                        <div className="text-center font-bold text-xs text-teal-700 bg-teal-50 py-1 rounded">공통과목</div>
                        <div className="text-center font-bold text-xs text-pink-700 bg-pink-50 py-1 rounded">선택과목</div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        {/* Column 1 (1-10) */}
                        <div className="space-y-3 border-r border-gray-100 pr-2">
                            {questions.slice(0, 10).map((qNum) => (
                                <div key={qNum} className="flex items-center justify-between">
                                    <span className="w-5 text-right text-sm font-bold text-gray-500 mr-2">{qNum}</span>
                                    <div className="flex gap-1">
                                        {[1, 2, 3, 4, 5].map((opt) => (
                                            <button
                                                key={opt}
                                                onClick={() => handleSelect(qNum, opt)}
                                                className={`w-7 h-7 rounded-full border flex items-center justify-center text-xs font-bold transition-colors
                          ${answers[qNum] === opt
                                                        ? 'bg-teal-500 border-teal-500 text-white'
                                                        : 'border-red-200 text-red-300 hover:bg-red-50'}`}
                                            >
                                                {answers[qNum] === opt ? <Check size={14} strokeWidth={3} /> : opt}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Column 2 (11-20) */}
                        <div className="space-y-3 pl-1">
                            {questions.slice(10, 20).map((qNum) => (
                                <div key={qNum} className="flex items-center justify-between">
                                    <span className="w-5 text-right text-sm font-bold text-gray-500 mr-2">{qNum}</span>
                                    <div className="flex gap-1">
                                        {[1, 2, 3, 4, 5].map((opt) => (
                                            <button
                                                key={opt}
                                                onClick={() => handleSelect(qNum, opt)}
                                                className={`w-7 h-7 rounded-full border flex items-center justify-center text-xs font-bold transition-colors
                          ${answers[qNum] === opt
                                                        ? 'bg-pink-500 border-pink-500 text-white'
                                                        : 'border-red-200 text-red-300 hover:bg-red-50'}`}
                                            >
                                                {answers[qNum] === opt ? <Check size={14} strokeWidth={3} /> : opt}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Floating Action Button area (Fixed Bottom) */}
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-200 shadow-[0_-10px_20px_rgba(0,0,0,0.05)]">
                <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-bold text-gray-600">빠른 입력</span>
                    <div className="flex gap-2">
                        {[1, 2, 3, 4, 5].map(num => (
                            <button key={`fast-${num}`} className="w-10 h-10 rounded-full border-2 border-teal-500 text-teal-600 font-bold flex items-center justify-center active:bg-teal-100">
                                {num}
                            </button>
                        ))}
                    </div>
                </div>
                <button
                    onClick={() => { alert('답안이 저장되었습니다.'); setView('examList'); }}
                    className="w-full bg-teal-500 text-white font-bold py-4 rounded-xl shadow-lg hover:bg-teal-600 active:scale-95 transition-all"
                >
                    답안 저장
                </button>
            </div>
        </div>
    );
};

// --- [Main App Layout] ---
export default function App() {
    const [currentView, setCurrentView] = useState('home'); // 'home', 'examList', 'omrInput'

    return (
        <div className="bg-gray-800 min-h-screen flex items-center justify-center p-4">
            {/* Mobile Device Mockup Container */}
            <div className="w-full max-w-[400px] h-[850px] max-h-[95vh] bg-white rounded-[40px] shadow-2xl relative overflow-hidden flex flex-col border-[8px] border-gray-900">

                {/* Dynamic View Area */}
                {currentView === 'home' && <HomeView setView={setCurrentView} />}
                {currentView === 'examList' && <ExamListView setView={setCurrentView} />}
                {currentView === 'omrInput' && <OMRInputView setView={setCurrentView} />}

                {/* Global Bottom Navigation (Visible only on Home/List roughly) */}
                {currentView !== 'omrInput' && (
                    <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-6 py-3 flex justify-between items-center z-50">
                        <button
                            onClick={() => setCurrentView('home')}
                            className={`flex flex-col items-center gap-1 ${currentView === 'home' ? 'text-teal-500' : 'text-gray-400'}`}
                        >
                            <Home size={24} />
                            <span className="text-[10px] font-medium">홈</span>
                        </button>
                        <button
                            onClick={() => setCurrentView('examList')}
                            className={`flex flex-col items-center gap-1 ${currentView === 'examList' ? 'text-teal-500' : 'text-gray-400'}`}
                        >
                            <CheckCircle2 size={24} />
                            <span className="text-[10px] font-medium">답안입력</span>
                        </button>
                        <button className="flex flex-col items-center gap-1 text-gray-400">
                            <BarChart2 size={24} />
                            <span className="text-[10px] font-medium">성적조회</span>
                        </button>
                        <button className="flex flex-col items-center gap-1 text-gray-400">
                            <FileText size={24} />
                            <span className="text-[10px] font-medium">오답노트</span>
                        </button>
                        <button className="flex flex-col items-center gap-1 text-gray-400">
                            <User size={24} />
                            <span className="text-[10px] font-medium">마이페이지</span>
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}