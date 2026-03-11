import { Bell, Activity, BrainCircuit, Zap, Clock, CloudSun, Scale, Cloud } from 'lucide-react';
import FadeInUp from '../../components/common/FadeInUp';

const APP_FEATURES = [
    {
        title: 'InBody Report',
        desc: '결과를 한눈에 보고, 이해하기 쉽게 설명해드립니다.',
        icon: Activity,
    },
    {
        title: 'Device Linking',
        desc: '워치 연동 및 데이터 자동 동기화로 언제든지 쉽게 측정하고 기록하세요.',
        icon: BrainCircuit,
    },
    {
        title: 'Instant Feedback',
        desc: '신체 변화에 대한 즉각적인 피드백을 받아보세요.',
        icon: Zap,
    },
    {
        title: 'Track Progress',
        desc: '시간에 따른 건강 데이터를 추적하여 개인화된 관리를 시작하세요.',
        icon: Clock,
    }
];

const BODY_ROWS = [
    { label: '체중', val: '56.4', unit: 'kg', change: '-0.7', width: '45%' },
    { label: '골격근량', val: '23.4', unit: 'kg', change: '+0.3', width: '40%' },
    { label: '체지방량', val: '13.0', unit: 'kg', change: '-0.6', width: '42%' },
];

const AppSection = () => (
    <section id="app" className="py-32 px-6 bg-[var(--color-primary-bg)] relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
            <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-4">

                {/* Left: Device Mockups */}
                <div className="lg:w-[55%] relative flex items-center justify-center lg:justify-start mt-24 lg:mt-0 px-4 md:px-0 order-2 lg:order-1">
                    <div className="relative flex items-end gap-5 translate-x-12 lg:translate-x-0">
                        {/* Watch Mockup (Refined) */}
                        <FadeInUp delay={0.6}>
                            <div className="relative mb-[20px] scale-90 md:scale-90 z-30">
                                <div className="relative w-[190px] h-[230px] bg-gradient-to-br from-[#d1d1d1] via-[#ebebeb] to-[#c2c2c2] rounded-[2.8rem] p-[3px] shadow-[0_30px_60px_-12px_rgba(0,0,0,0.4)]">
                                    {/* Inner Bezel Shadow */}
                                    <div className="w-full h-full bg-[#0a0a0a] rounded-[2.6rem] p-2 flex flex-col items-center relative shadow-inner overflow-hidden">

                                        {/* Screen Glass Effect */}
                                        <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent rounded-[2.6rem] pointer-events-none z-10" />

                                        {/* Watch UI (Based on User Image) */}
                                        <div className="w-full h-full bg-black rounded-[2.2rem] p-3 flex flex-col text-white relative">

                                            {/* Header: Weather & Time */}
                                            <div className="flex justify-between items-start mb-1">
                                                <div className="w-10 h-10 rounded-full bg-slate-900/80 flex items-center justify-center">
                                                    <CloudSun className="w-5 h-5 text-yellow-400" />
                                                </div>
                                                <div className="text-right">
                                                    <div className="text-[10px] font-bold tracking-tight">
                                                        <span className="text-red-500 mr-1">WED</span>12
                                                    </div>
                                                    <div className="text-3xl font-light leading-none -mt-1 tracking-tighter">10:09</div>
                                                </div>
                                            </div>

                                            {/* InBody Analysis Section */}
                                            <div className="mb-2">
                                                <div className="flex justify-between items-end mb-1">
                                                    <span className="text-[10px] font-bold">인바디검사</span>
                                                    <span className="text-[7px] opacity-40">23.01.12</span>
                                                </div>
                                                <div className="space-y-1.5">
                                                    {[
                                                        { label: '체중', color: 'bg-teal-500', w: '55%' },
                                                        { label: '골격근량', color: 'bg-pink-500', w: '45%' },
                                                        { label: '체지방량', color: 'bg-rose-600', w: '75%' }
                                                    ].map((item) => (
                                                        <div key={item.label} className="flex items-center gap-2">
                                                            <span className="text-[7px] w-10 opacity-70">{item.label}</span>
                                                            <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden flex">
                                                                <div className={`h-full ${item.color}`} style={{ width: item.w }} />
                                                                <div className="h-full bg-white/20 w-px ml-2" />
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>

                                            {/* Bottom Widgets */}
                                            <div className="flex justify-between items-center px-1 mt-auto">
                                                {[
                                                    { icon: Scale, val: '58.8', color: 'text-white' },
                                                    { icon: Activity, val: '21.6', color: 'text-rose-500' },
                                                    { icon: Cloud, val: '31.6', color: 'text-orange-400' }
                                                ].map((widget, idx) => (
                                                    <div key={idx} className="flex flex-col items-center">
                                                        <div className="w-8 h-8 rounded-full bg-white/5 border border-white/5 flex items-center justify-center mb-0.5">
                                                            <widget.icon className={`w-3.5 h-3.5 ${widget.color}`} />
                                                        </div>
                                                        <span className="text-[8px] font-bold">{widget.val}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Digital Crown & Button */}
                                        <div className="absolute -right-[6px] top-[28%] w-[8px] h-[36px] bg-gradient-to-b from-[#b8b8b8] to-[#999] rounded-r-sm border-r border-white/20 shadow-sm" />
                                        <div className="absolute -right-[4px] top-[55%] w-[5px] h-[40px] bg-gradient-to-b from-[#a8a8a8] to-[#888] rounded-r-sm border-r border-white/20 opacity-80" />
                                    </div>

                                    {/* Straps (Refined) */}
                                    <div className="absolute left-1/2 -translate-x-1/2 -top-10 w-[140px] h-[40px] bg-[#1a1a1a] rounded-t-3xl z-[-1] opacity-90 shadow-lg" />
                                    <div className="absolute left-1/2 -translate-x-1/2 -bottom-10 w-[140px] h-[40px] bg-[#1a1a1a] rounded-b-3xl z-[-1] opacity-90 shadow-lg" />
                                </div>
                            </div>
                        </FadeInUp>

                        {/* Phone Mockup */}
                        <FadeInUp delay={0.4}>
                            <div className="relative w-[260px] md:w-[300px] h-[540px] md:h-[620px] bg-white rounded-[3rem] border-[10px] md:border-[12px] border-[#111] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)] overflow-hidden flex flex-col z-20">
                                {/* Notch */}
                                <div className="absolute top-0 inset-x-0 h-6 flex justify-center z-50">
                                    <div className="w-20 md:w-28 h-5 bg-[#111] rounded-b-3xl" />
                                </div>
                                {/* Screen */}
                                <div className="w-full h-full bg-white flex flex-col overflow-hidden text-[#222] pt-4 md:pt-6">
                                    {/* Top Bar */}
                                    <div className="px-5 pt-6 pb-3 flex items-center justify-between bg-white">
                                        <img src="/images/logo.png" alt="InBody" className="h-4 md:h-5 object-contain" />
                                        <div className="flex items-center space-x-2">
                                            <span className="text-[10px] border border-gray-200 rounded-full px-2 py-1 text-gray-600">Kate K님</span>
                                            <span className="text-[10px] font-bold border border-gray-200 rounded-full px-2 py-1">TOUCH</span>
                                            <Bell className="w-5 h-5 text-gray-600" />
                                        </div>
                                    </div>
                                    {/* Tabs */}
                                    <div className="flex border-b border-gray-100 px-2 text-sm font-medium text-gray-400">
                                        {['대시보드', '상세', '변화', '랭킹'].map((tab) => (
                                            <div
                                                key={tab}
                                                className={`flex-1 text-center py-3 ${tab === '상세' ? 'text-black border-b-[3px] border-black font-bold' : ''}`}
                                            >
                                                {tab}
                                            </div>
                                        ))}
                                    </div>
                                    {/* Content */}
                                    <div className="flex-1 overflow-y-auto bg-gray-50/50 p-4 space-y-4 pb-10">
                                        <div className="flex items-center justify-between bg-white border border-gray-100 rounded-full px-4 py-2 shadow-sm">
                                            <span className="text-[10px] font-medium text-gray-400 text-center flex-1">2024.05.08 (수) 08:07</span>
                                        </div>

                                        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-50">
                                            <div className="flex justify-between items-center mb-4">
                                                <span className="font-bold text-gray-800 text-xs">인바디점수</span>
                                                <div className="flex items-baseline">
                                                    <span className="text-3xl font-bold text-[#1E2B4D]">78</span>
                                                    <span className="text-sm text-gray-500 ml-1 font-medium">점</span>
                                                </div>
                                            </div>
                                            <div className="h-1.5 bg-gray-50 rounded-full overflow-hidden">
                                                <div className="h-full bg-gradient-to-r from-[#42B883] to-[#34d399] w-[78%]" />
                                            </div>
                                        </div>

                                        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-50">
                                            <h3 className="font-bold text-gray-800 mb-6 text-sm">골격근, 지방분석</h3>
                                            <div className="space-y-6">
                                                {BODY_ROWS.map((row) => (
                                                    <div key={row.label}>
                                                        <div className="flex justify-between items-end mb-1">
                                                            <div className="w-16">
                                                                <div className="text-xs text-gray-500 mb-0.5">{row.label}</div>
                                                                <div className="flex items-baseline">
                                                                    <span className="text-lg font-bold text-[#1E2B4D]">{row.val}</span>
                                                                    <span className="text-[10px] text-gray-400 ml-0.5">{row.unit}</span>
                                                                </div>
                                                                <div className="text-[10px] bg-gray-100 text-gray-500 px-1 py-0.5 rounded inline-block mt-0.5">{row.change}</div>
                                                            </div>
                                                            <div className="flex-1 ml-4 relative">
                                                                <div className="flex text-[8px] text-gray-400 mb-1 justify-between px-2">
                                                                    <span>표준이하</span><span>표준</span><span>표준이상</span>
                                                                </div>
                                                                <div className="h-2 bg-gray-100 rounded-full overflow-hidden flex">
                                                                    <div className="h-full bg-[#42B883] rounded-r-full border-r-2 border-white" style={{ width: row.width }} />
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </FadeInUp>
                    </div>
                </div>

                {/* Right: Text Section */}
                <div className="lg:w-1/2 mb-16 lg:mb-0 z-10 order-1 lg:order-2">
                    <FadeInUp>
                        <h2 className="text-4xl md:text-6xl font-serif mb-8 leading-tight">
                            Wellness in your <br />
                            <span className="italic text-[var(--color-highlight)]">pocket.</span>
                        </h2>
                        <p className="text-xl text-[var(--color-sub-text)] mb-12 max-w-md font-light">
                            인바디 결과지를 따로 보관할 필요 없이 APP에서 자세한 설명과 데이터를 쉽게 확인할 수 있습니다.
                        </p>
                    </FadeInUp>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-12">
                        {APP_FEATURES.map((feature, i) => (
                            <FadeInUp key={feature.title} delay={0.2 + i * 0.1}>
                                <div className="flex items-start group">
                                    <div className="mt-1 mr-4 text-[var(--color-highlight)] w-10 h-10 rounded-xl bg-[var(--color-highlight)]/10 flex items-center justify-center">
                                        <feature.icon className="w-5 h-5" />
                                    </div>
                                    <div className='flex-1'>
                                        <h4 className="text-lg font-medium mb-2 group-hover:text-[var(--color-highlight)] transition-colors">{feature.title}</h4>
                                        <p className="text-[var(--color-sub-text)] text-sm leading-relaxed">{feature.desc}</p>
                                    </div>
                                </div>
                            </FadeInUp>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    </section>
);

export default AppSection;
