import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'framer-motion';

// 导入图片
import ZPJ1 from '/src/assets/ZPJ-1.jpg';
import ZPJ3 from '/src/assets/ZPJ-3.jpg';
import ZPJ31 from '/src/assets/ZPJ-3-1.jpg';
import ZPJ4 from '/src/assets/ZPJ-4.jpg';
import ZPJ41 from '/src/assets/ZPJ-4-1.jpg';
import ZPJ5 from '/src/assets/ZPJ-5.jpg';
import ZPJ51 from '/src/assets/ZPJ-5-1.jpg';
import Logo1 from '/src/assets/logo-1.jpg';
import Logo2 from '/src/assets/logo-2.jpg';
import Logo3 from '/src/assets/logo-3.jpg';
import Logo4 from '/src/assets/logo-4.jpg';
import Logo5 from '/src/assets/logo-5.jpg';
import Logo6 from '/src/assets/logo-6.jpg';
import Logo7 from '/src/assets/logo-7.jpg';
import Logo8 from '/src/assets/logo-8.jpg';
import Logo9 from '/src/assets/logo-9.jpg';
import LogoFengmian from '/src/assets/logo-fengmian.png';
import Ip1 from '/src/assets/ip-1.jpg';
import Ip12 from '/src/assets/ip-1-2.jpg';
import Ip13 from '/src/assets/ip-1-3.jpg';
import Ip14 from '/src/assets/ip-1-4.jpg';
import Ip15 from '/src/assets/ip-1-5.jpg';
import Ip2 from '/src/assets/ip-2.jpg';
import Ip22 from '/src/assets/ip-2-2.jpg';
import IpCover from '/src/assets/ip.png';
import Haibao1 from '/src/assets/haibao1.jpg';
import Haibao2 from '/src/assets/haibao2.jpg';
import Haibao3 from '/src/assets/haibao3.jpg';
import Haibao4 from '/src/assets/haibao4.jpg';
import Haibao5 from '/src/assets/haibao5.jpg';
import Haibao6 from '/src/assets/haibao6.jpg';
import Haibao7 from '/src/assets/haibao7.jpg';
import Haibao8 from '/src/assets/haibao8.jpg';
import Haibao9 from '/src/assets/haibao9.jpg';
import Haibao10 from '/src/assets/haibao10.jpg';
import Haibao11 from '/src/assets/haibao11.jpg';
import Haibao12 from '/src/assets/haibao12.jpg';
import Haibao13 from '/src/assets/haibao13.jpg';
import HbCover from '/src/assets/hb.png';
import Ds1 from '/src/assets/ds-1.jpg';
import Ds2 from '/src/assets/ds-2.jpg';
import Ds3 from '/src/assets/ds-3.jpg';
import DsCover from '/src/assets/ds.png';
import Bz1 from '/src/assets/bz-1.jpg';
import Bz2 from '/src/assets/bz-2.jpg';
import Bz3 from '/src/assets/bz-3.jpg';
import Bz4 from '/src/assets/bz-4.jpg';
import Bz5 from '/src/assets/bz-5.jpg';
import BzCover from '/src/assets/bz.png';
import HdCover from '/src/assets/hd.png';

// --- Gemini API 集成逻辑 ---
const apiKey = ""; // 运行时环境自动填充

async function callGemini(prompt, systemInstruction = "") {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`;
  
  let retries = 0;
  const maxRetries = 5;
  
  while (retries <= maxRetries) {
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          systemInstruction: { parts: [{ text: systemInstruction }] }
        })
      });
      const data = await response.json();
      return data.candidates?.[0]?.content?.parts?.[0]?.text || "抱歉，灵感暂时断线了...";
    } catch (error) {
      if (retries === maxRetries) throw error;
      const delay = Math.pow(2, retries) * 1000;
      await new Promise(res => setTimeout(res, delay));
      retries++;
    }
  }
}

// --- 数据定义 ---
const CATEGORIES = [
  { 
    id: 'intro', 
    title: '个人介绍', 
    sub: 'INTRODUCTION', 
    desc: '贾海博 / 1997 / 178cm。设计方向：VI、海报、画册、活动、IP、包装、AIGC。核心标签：乐观、热情、专业、细节。', 
    images: [ZPJ1], 
    coverImage: ZPJ1, 
    hasAI: true 
  },
  { 
    id: 'logo', 
    title: 'LOGO 案例', 
    sub: 'LOGO CASE', 
    desc: '商业品牌视觉探索。通过极简的符号语言传递核心价值。', 
    images: [
      {
        thumb: ZPJ3,
        fullList: [
          ZPJ31
        ]
      },
      {
        thumb: ZPJ4,
        fullList: [
          ZPJ41
        ]
      },
      {
        thumb: ZPJ5,
        fullList: [
          ZPJ51
        ]
      },
      {
        thumb: Logo1,
        full: Logo1
      },
      {
        thumb: Logo2,
        full: Logo2
      },
      {
        thumb: Logo3,
        full: Logo3
      },
      {
        thumb: Logo4,
        full: Logo4
      },
      {
        thumb: Logo5,
        full: Logo5
      },
      {
        thumb: Logo6,
        full: Logo6
      },
      {
        thumb: Logo7,
        full: Logo7
      },
      {
        thumb: Logo8,
        full: Logo8
      },
      {
        thumb: Logo9,
        full: Logo9
      }
    ],
    coverImage: LogoFengmian 
  },
  { 
    id: 'ip', 
    title: 'IP 形象', 
    sub: 'IP CHARACTER', 
    desc: '品牌人格化的情感探索。以"IP"为载体，通过温暖治愈的视觉语言建立深度的用户连接。', 
    images: [
      {
        thumb: Ip1,
        fullList: [
          Ip1,
          Ip12,
          Ip13,
          Ip14,
          Ip15
        ]
      },
      {
        thumb: Ip2,
        fullList: [
          Ip2,
          Ip22
        ]
      }
    ],
    coverImage: IpCover
  },
  { 
    id: 'poster', 
    title: '海报设计', 
    sub: 'POSTERS', 
    desc: '视觉张力与排版节奏的实验。捕捉瞬间的品牌情绪。', 
    images: [
      Haibao1,
      Haibao2,
      Haibao3,
      Haibao4,
      Haibao5,
      Haibao6,
      Haibao7,
      Haibao8,
      Haibao9,
      Haibao10,
      Haibao11,
      Haibao12,
      Haibao13
    ],
    coverImage: HbCover
  },
  { 
    id: 'ecom', 
    title: '电商设计', 
    sub: 'E-COMMERCE', 
    desc: '强化转化率的商业美感探索。结合产品特质进行深度视觉拆解。', 
    images: [
      Ds1,
      Ds2,
      Ds3
    ],
    coverImage: DsCover
  },
  { 
    id: 'pkg', 
    title: '包装设计', 
    sub: 'PACKAGING', 
    desc: '环保结构与极简设计的融合。探索材质、触感与品牌温度的连接。', 
    images: [
      Bz1,
      Bz2,
      Bz3,
      Bz4,
      Bz5
    ],
    coverImage: BzCover
  },
  { 
    id: 'campaign', 
    title: '活动设计', 
    sub: 'CAMPAIGNS', 
    desc: '沉浸式的品牌空间体验物料。从线上预热到线下落地的全链路视觉执行。', 
    images: ['[PDF Page 22]'],
    coverImage: HdCover
  },
];

// --- 鼠标样式组件 ---
const CustomCursor = () => {
  const [mousePos, setMousePos] = useState({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
  const [isHovering, setIsHovering] = useState(false);
  const mouseRef = useRef({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
  const animationFrameRef = useRef(null);
  const isHoveringRef = useRef(isHovering);
  const lastHoverTargetRef = useRef(null);

  useEffect(() => {
    isHoveringRef.current = isHovering;
  }, [isHovering]);

  useEffect(() => {
    const handleMove = (e) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
      if (!animationFrameRef.current) {
        animationFrameRef.current = requestAnimationFrame(() => {
          setMousePos(mouseRef.current);
          animationFrameRef.current = null;
        });
      }
    };
    const handleMouseEnter = (e) => {
      const target = e.target.closest('.interactive');
      if (target && target !== lastHoverTargetRef.current) {
        lastHoverTargetRef.current = target;
        setIsHovering(true);
      }
    };
    const handleMouseLeave = (e) => {
      const target = e.target.closest('.interactive');
      if (target && target === lastHoverTargetRef.current) {
        lastHoverTargetRef.current = null;
        setIsHovering(false);
      }
    };
    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('mouseenter', handleMouseEnter, { passive: true, capture: true });
    window.addEventListener('mouseleave', handleMouseLeave, { passive: true, capture: true });
    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mouseenter', handleMouseEnter, { capture: true });
      window.removeEventListener('mouseleave', handleMouseLeave, { capture: true });
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 w-3 h-3 bg-black rounded-full pointer-events-none z-[9999]"
        animate={{ x: mousePos.x - 6, y: mousePos.y - 6, scale: isHovering ? 0 : 1 }}
        transition={{ type: 'spring', damping: 40, stiffness: 400, mass: 0.5 }}
      />
      <motion.div
        className="fixed top-0 left-0 w-10 h-10 border border-black rounded-full pointer-events-none z-[9998]"
        animate={{ 
          x: mousePos.x - 20, 
          y: mousePos.y - 20, 
          scale: isHovering ? 2 : 1,
          backgroundColor: isHovering ? "rgba(0,0,0,0.05)" : "transparent" 
        }}
        transition={{ type: 'spring', damping: 35, stiffness: 300, mass: 0.5 }}
      />
    </>
  );
};

// --- ✨ AI 面试助手组件 ---
const InterviewAISpace = () => {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const suggestionTags = [
    "你在酒店行业的设计经验如何？",
    "谈谈 Stable Diffusion 怎么结合设计？",
    "介绍下 0-1 的物料管理流程",
    "你抗压能力和迭代速度如何？"
  ];

  const handleGen = async (customPrompt = null) => {
    const finalInput = customPrompt || input;
    if (!finalInput || loading) return;
    setLoading(true);
    
    const system = `你现在是平面设计师"贾海博(Jia Haibo)"的数字化智慧大脑，负责在作品集网页中回答招聘方的面试提问。`;

    const res = await callGemini(finalInput, system);
    setResult(res);
    setLoading(false);
  };

  return (
    <div className="mt-16 relative">
      <div className="flex items-center gap-2 mb-6">
        <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
        <h4 className="text-[11px] tracking-[0.2em] text-zinc-400 font-medium uppercase">
          数字化人才大脑 / Digitized Talent Brain
        </h4>
      </div>
      
      <div className="relative group">
        <textarea 
          className="w-full bg-zinc-50 border border-zinc-200 p-5 pb-14 text-sm text-zinc-800 placeholder:text-zinc-300 rounded-2xl outline-none focus:border-black/20 focus:bg-white transition-all shadow-sm resize-none"
          placeholder="例如：你在芭迪美容期间是如何管理 0-1 物料的？"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          rows={3}
        />
        
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => handleGen()}
          disabled={loading}
          className="absolute bottom-4 right-4 w-10 h-10 flex items-center justify-center rounded-full bg-black text-white shadow-lg interactive transition-colors group/btn"
        >
          {loading ? (
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
          ) : (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
            </svg>
          )}
        </motion.button>
      </div>

      <div className="flex flex-wrap gap-2 mt-4">
        {suggestionTags.map(tag => (
          <button 
            key={tag}
            onClick={() => handleGen(tag)}
            className="text-[10px] px-3 py-1.5 rounded-full border border-zinc-100 bg-white text-zinc-400 hover:border-blue-400 hover:text-blue-500 transition-all interactive shadow-sm"
          >
            {tag}
          </button>
        ))}
      </div>

      <AnimatePresence>
        {result && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }} 
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 p-6 bg-gradient-to-br from-zinc-50 to-white shadow-xl shadow-zinc-200/50 border border-zinc-100 rounded-2xl text-sm leading-relaxed text-zinc-600 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-4 opacity-5">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor"><path d="M14.017 21L14.017 18C14.017 16.8954 13.1216 16 12.017 16C10.9124 16 10.017 16.8954 10.017 18L10.017 21H4.01703V5C4.01703 3.89543 4.91246 3 6.01703 3H18.017C19.1216 3 20.017 3.89543 20.017 5V21H14.017Z"/></svg>
            </div>
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-black flex items-center justify-center text-[8px] text-white">HB</div>
                <div className="text-[10px] uppercase tracking-widest text-black font-bold">贾海博的回复 / Response</div>
              </div>
            </div>
            <div className="font-light whitespace-pre-line border-l-2 border-zinc-100 pl-4 ml-1">{result}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// --- 二级详情页组件 ---
const DetailView = ({ item, onClose }) => {
  const [expandedIndex, setExpandedIndex] = useState(null);

  return (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] flex items-center justify-center p-6 md:p-12"
    >
      <div className="absolute inset-0 bg-white/60 backdrop-blur-2xl" onClick={onClose} />
      
      <motion.div 
        layoutId={`card-${item.id}`}
        className="bg-white/90 w-full max-w-6xl h-full md:h-[85vh] shadow-2xl overflow-hidden relative flex flex-col md:flex-row border border-zinc-100"
      >
        <button onClick={onClose} className="absolute top-8 right-8 z-50 text-black interactive p-2 hover:rotate-90 transition-transform">
          <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M6 18L18 6M6 6l12 12"/></svg>
        </button>

        <div className="w-full md:w-2/5 p-12 flex flex-col justify-start overflow-y-auto bg-zinc-50/50">
          <div className="mt-10">
            <motion.span initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="text-[10px] font-mono tracking-[0.4em] text-zinc-400 mb-4 uppercase">{item.sub}</motion.span>
            <motion.h2 initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="text-5xl font-light tracking-tighter mb-8">{item.title}</motion.h2>
            <motion.p initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="text-zinc-500 leading-relaxed text-sm mb-10">{item.desc}</motion.p>
            <div className="w-10 h-[1px] bg-black" />
            
            {item.id === 'intro' && <InterviewAISpace />}
          </div>
        </div>

        <div className="w-full md:w-3/5 overflow-y-auto p-4 md:p-12 space-y-12 bg-white/50">
          {item.images && item.images.map((img, i) => {
            const isObject = typeof img === 'object';
            const isExpanded = expandedIndex === i;

            if (isObject && img.fullList) {
              return (
                <div key={i} className="space-y-4">
                  <div 
                    className="w-full rounded-xl overflow-hidden shadow-lg border border-zinc-100 bg-zinc-50 group/img relative interactive"
                    onClick={() => setExpandedIndex(isExpanded ? null : i)}
                  >
                    <img src={img.thumb} alt="Work" className="w-full h-auto object-cover" />
                    {!isExpanded && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover/img:opacity-100 transition-opacity">
                         <div className="bg-black/60 text-white text-[10px] px-4 py-1.5 rounded-full backdrop-blur-sm border border-white/20 uppercase tracking-widest">点击查看完整系列 ({img.fullList.length})</div>
                      </div>
                    )}
                  </div>
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div 
                        initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                        className="space-y-6 overflow-hidden pt-2"
                      >
                        {img.fullList.map((fullUrl, idx) => (
                          <img key={idx} src={fullUrl} alt="Detail" className="w-full h-auto rounded-lg shadow-md border border-zinc-100" />
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            if (isObject && img.full) {
              const isLogoExpanded = expandedIndex === i;
              return (
                <div key={i} className="w-full rounded-xl overflow-hidden shadow-lg border border-zinc-100 bg-zinc-50 group/img relative">
                  <img 
                    src={isLogoExpanded ? img.full : img.thumb} 
                    alt="Work" 
                    className={`w-full h-auto object-cover transition-all duration-500 cursor-pointer ${isLogoExpanded ? '' : 'hover:brightness-95'}`}
                    onClick={() => setExpandedIndex(isLogoExpanded ? null : i)}
                  />
                  {!isLogoExpanded && (
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/img:opacity-100 pointer-events-none transition-opacity">
                      <div className="bg-black/60 text-white text-[10px] px-4 py-1.5 rounded-full backdrop-blur-sm border border-white/20">查看完整设计</div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <div key={i} className="w-full rounded-xl overflow-hidden shadow-lg border border-zinc-100 bg-zinc-50">
                {(typeof img === 'string' && (img.startsWith('http') || img.endsWith('.jpg') || img.endsWith('.png'))) ? (
                  <img src={img} alt="Work" className="w-full h-auto object-cover" />
                ) : (
                  <div className="w-full aspect-video flex items-center justify-center text-zinc-300 text-xs p-10 border border-dashed border-zinc-200">
                    <div className="text-center italic opacity-50">作品展示区块: {img}</div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </motion.div>
    </motion.div>
  );
};

// --- 主板块列表项组件 ---
const ProjectRow = ({ cat, index, onClick }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 40, damping: 20, mass: 0.8 });
  const textY = useTransform(smoothProgress, [0, 1], [80, -80]);
  const imgY = useTransform(smoothProgress, [0, 1], [-25, 25]);
  
  const isEven = index % 2 === 0;

  return (
    <motion.div 
      ref={ref}
      initial={{ opacity: 0, y: 80, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      className={`flex flex-col ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-10 py-32 interactive group`}
      onClick={onClick}
    >
      <motion.div 
        style={{ y: imgY }}
        className="w-full md:w-3/5 overflow-hidden bg-zinc-50 aspect-[16/9] relative rounded-2xl border border-zinc-100 shadow-sm transition-all duration-700 group-hover:shadow-2xl"
      >
        {cat.coverImage ? (
          <img src={cat.coverImage} alt={cat.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-zinc-50 border-2 border-dashed border-zinc-100">
            <span className="text-[10px] uppercase tracking-[0.5em] opacity-30 font-bold mb-2">{cat.title}</span>
          </div>
        )}
        
        {cat.id === 'intro' && (
          <div className="absolute top-4 right-4 bg-blue-600 backdrop-blur-md text-white text-[8px] px-3 py-1 tracking-widest rounded-full z-10 font-bold shadow-lg animate-pulse">✨ AI BRAIN CONNECTED</div>
        )}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500" />
      </motion.div>
      
      <motion.div style={{ y: textY }} className="w-full md:w-2/5 p-6">
        <span className="text-[10px] font-mono tracking-widest text-zinc-300 block mb-2 uppercase font-bold">0{index + 1} / {cat.sub}</span>
        <h3 className="text-5xl md:text-7xl font-light tracking-tighter mb-6">{cat.title}</h3>
        <p className="text-sm text-zinc-400 max-w-xs leading-relaxed">{cat.desc}</p>
        <div className="mt-8 w-8 h-[1px] bg-zinc-200 group-hover:w-16 transition-all duration-500" />
      </motion.div>
    </motion.div>
  );
};

export default function App() {
  const [selectedItem, setSelectedItem] = useState(null);

  return (
    <div className="bg-white text-black min-h-screen selection:bg-black selection:text-white font-sans overflow-x-hidden">
      <CustomCursor />

      {/* 顶部导航 */}
      <nav className="fixed top-0 left-0 w-full p-10 flex justify-between items-start z-[100] mix-blend-difference text-white pointer-events-none">
        <div className="text-lg font-bold tracking-tighter pointer-events-auto interactive">J.HB</div>
        <div className="flex flex-col items-end pointer-events-auto text-[10px] tracking-widest uppercase opacity-70">
          <a href="#" className="hover:line-through interactive">Work</a>
          <a href="#" className="hover:line-through interactive">About</a>
        </div>
      </nav>

      <motion.main 
        animate={{ 
          scale: selectedItem ? 0.92 : 1,
          filter: selectedItem ? "blur(20px)" : "blur(0px)",
          opacity: selectedItem ? 0.3 : 1
        }}
        transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        className="px-10"
      >
        {/* Hero Section */}
        <header className="h-[80vh] flex flex-col justify-end pb-20">
          <motion.h1 
            initial={{ y: 50, opacity: 0, filter: "blur(10px)" }} 
            animate={{ y: 0, opacity: 1, filter: "blur(0px)" }} 
            transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-[14vw] leading-[0.8] font-black tracking-tighter uppercase mb-10"
          >
            Visual<br/>Creation.
          </motion.h1>
          <motion.div 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col md:flex-row gap-10 md:gap-40"
          >
            <p className="text-xs uppercase tracking-[0.4em] text-zinc-300 font-mono">2026作品集 — JIA HAIBO</p>
            <div className="max-w-md">
              <p className="text-xl md:text-2xl text-zinc-800 font-light leading-snug tracking-tight">
                视觉是理性的诗意，<br />
                设计是逻辑的赋形。
              </p>
              <p className="mt-4 text-[10px] uppercase tracking-[0.3em] text-zinc-400 font-mono">
                Visual is rational poetry, design is logical shaping.
              </p>
            </div>
          </motion.div>
        </header>

        {/* 案例列表 */}
        <div className="py-20">
          {CATEGORIES.map((cat, i) => (
            <ProjectRow key={cat.id} cat={cat} index={i} onClick={() => setSelectedItem(cat)} />
          ))}
        </div>

        {/* 底部 Footer */}
        <footer className="py-40 border-t border-zinc-100">
          <div className="flex flex-col md:flex-row justify-between items-end gap-20">
            <div>
              <h2 className="text-7xl md:text-9xl font-light tracking-tighter mb-12">Let's Talk.</h2>
              <a 
                href="mailto:JIAHIABO1@163.COM" 
                className="text-2xl md:text-4xl border-b border-black pb-2 interactive hover:opacity-50 transition-all font-light"
              >
                JIAHIABO1@163.COM
              </a>
              <p className="mt-8 text-sm text-zinc-400 italic font-light">© 2026 JIA HAIBO. Portfolio Ecosystem</p>
            </div>
            <div className="text-[10px] font-mono uppercase tracking-[0.3em] text-zinc-400 text-right">
              <p>Location / Beijing, China</p>
              <p>Visual Strategy / J.HB</p>
            </div>
          </div>
        </footer>
      </motion.main>

      <AnimatePresence>
        {selectedItem && (
          <DetailView item={selectedItem} onClose={() => setSelectedItem(null)} />
        )}
      </AnimatePresence>

      <style>{`
        body { cursor: none !important; background: #fff; scroll-behavior: smooth; }
        .interactive { cursor: none !important; }
        ::-webkit-scrollbar { width: 0px; }
        * { -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; }
      `}</style>
    </div>
  );
}