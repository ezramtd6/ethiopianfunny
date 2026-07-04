"use client";

import { useState, useEffect } from "react";
import {
  Users,
  Heart,
  MessageCircle,
  Bell,
  Search,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Star,
  Filter,
  Sparkles,
  TrendingUp,
  Zap,
  Eye,
} from "lucide-react";

const allProfiles = [
  { name: "Liya Kebede", age: 46, location: "Addis Ababa", image: "https://smartcdn.gprod.postmedia.digital/vancouversun/wp-content/uploads/2017/04/supermodel-liya-kebede-has-partnered-with-joe-fresh-for-a-li.jpeg", verified: true, bio: "Supermodel & fashion designer", bodyCount: 4, status: "Married" },
  { name: "Lidya Solomon", age: 28, location: "Addis Ababa", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxPtMig6jflVDXcfiwK5YkzntHgqg2b6-z66_LXZM-Xw&s=10", verified: true, bio: "Rising pop star & social media influencer", bodyCount: 2, status: "Single" },
  { name: "Ruth Negga", age: 44, location: "Addis Ababa", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDjQuGv1UQJJZEs8VZEIbxb8RM-mrhaxauAYaxpXU5TBooJyyzfxqPzznu&s=10", verified: true, bio: "Academy Award nominated actress", bodyCount: 2, status: "Single" },
  { name: "Aster Aweke", age: 67, location: "Gondar", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8bd3vt1rJXCDEdngFOIIoyDbQPnn0KXYhv25QVD41vcROdxVYyh1IXoY&s=10", verified: true, bio: "Jazz & soul legend", bodyCount: 9, status: "Married" },
  { name: "Tirunesh Dibaba", age: 40, location: "Bekoji", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQuuw_-bxUxBZmxTJTX2TLUr0JsB1AAYh-zJNA2BVMOX9ADR2D8LeZgx7Ug&s=10", verified: true, bio: "Three-time Olympic gold medalist", bodyCount: 2, status: "Married" },
  { name: "Genzebe Dibaba", age: 35, location: "Bekoji", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbkJZSfcAtTrDV0OJomU3EOWAJijISPJviq9FcQz3py9trse3e3zRk_3BL&s=10", verified: true, bio: "World record holder in 1500m", bodyCount: 1, status: "Single" },
  { name: "Meseret Defar", age: 41, location: "Addis Ababa", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrvj9hjB5ZM58RXj6KIzzuDNKRP-j1Ep--aA8RXZuuaAWADTIJ5Mhcbbc&s=10", verified: true, bio: "Double Olympic champion", bodyCount: 2, status: "Married" },
  { name: "Almaz Ayana", age: 34, location: "Addis Ababa", image: "https://s.wsj.net/public/resources/images/BN-PJ462_EVOLUT_J_20160812112756.jpg", verified: true, bio: "Olympic 10,000m champion & world record holder", bodyCount: 2, status: "Married" },
  { name: "Tamirat Tola", age: 34, location: "Addis Ababa", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=500&fit=crop", verified: true, bio: "Olympic marathon gold medalist", bodyCount: 2, status: "Married" },
  { name: "Helen Getachew", age: 42, location: "Dire Dawa", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=500&fit=crop", verified: true, bio: "Award-winning vocalist", bodyCount: 5, status: "Married" },
  { name: "Abeba Bekele", age: 45, location: "Bahir Dar", image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&h=500&fit=crop", verified: false, bio: "Legendary folk singer", bodyCount: 8, status: "Complicated" },
  { name: "Helen Meles", age: 40, location: "Asmara", image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&h=500&fit=crop", verified: true, bio: "Queen of Tigrinya music", bodyCount: 6, status: "Single" },
  { name: "Betelhem Desalegn", age: 26, location: "Addis Ababa", image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400&h=500&fit=crop", verified: true, bio: "Pop sensation & actress", bodyCount: 1, status: "Searching" },
  { name: "Mahlet Gebremedhin", age: 29, location: "Addis Ababa", image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&h=500&fit=crop", verified: false, bio: "International runway model", bodyCount: 2, status: "In a Relationship" },
  { name: "Kidist Yilma", age: 35, location: "Harar", image: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=400&h=500&fit=crop", verified: true, bio: "Veteran film actress", bodyCount: 4, status: "Single" },
  { name: "Rahel Getu", age: 33, location: "Jimma", image: "https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?w=400&h=500&fit=crop", verified: true, bio: "Rising pop star", bodyCount: 3, status: "Searching" },
  { name: "Sintayehu Tilahun", age: 38, location: "Mekelle", image: "https://images.unsplash.com/photo-1464865839670-d678af986e4e?w=400&h=500&fit=crop", verified: false, bio: "R&B powerhouse vocalist", bodyCount: 5, status: "Complicated" },
  { name: "Mimi Mulugeta", age: 31, location: "Addis Ababa", image: "https://images.unsplash.com/photo-1521146764736-56c929d59c83?w=400&h=500&fit=crop", verified: true, bio: "Actress & TV personality", bodyCount: 2, status: "Single" },
  { name: "Genet Bekele", age: 50, location: "Jimma", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=500&fit=crop", verified: true, bio: "Ethiopian cinema pioneer", bodyCount: 7, status: "Married" },
  { name: "Selam Tesfaye", age: 28, location: "Adama", image: "https://images.unsplash.com/photo-1542596768-5d1d21c1c4a6?w=400&h=500&fit=crop", verified: false, bio: "Dancehall & Afrobeat artist", bodyCount: 4, status: "Searching" },
  { name: "Netsanet Shifaw", age: 36, location: "Bahir Dar", image: "https://images.unsplash.com/photo-1496440737103-cd596325d314?w=400&h=500&fit=crop", verified: true, bio: "Gospel music star", bodyCount: 1, status: "Married" },
  { name: "Salem Mulugeta", age: 25, location: "Addis Ababa", image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&h=500&fit=crop", verified: true, bio: "Fashion model & influencer", bodyCount: 3, status: "Single" },
  { name: "Ermias Nega", age: 41, location: "Hawassa", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=500&fit=crop", verified: true, bio: "Award-winning actor", bodyCount: 5, status: "Married" },
  { name: "Rada Kassahun", age: 34, location: "Addis Ababa", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=500&fit=crop", verified: false, bio: "TV host & model", bodyCount: 6, status: "Complicated" },
  { name: "Tigist Girma", age: 30, location: "Debre Markos", image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&h=500&fit=crop", verified: true, bio: "Emerging soul singer", bodyCount: 2, status: "Single" },
  { name: "Fikre Tezera", age: 44, location: "Addis Ababa", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=500&fit=crop", verified: true, bio: "Jazz musician & composer", bodyCount: 4, status: "Married" },
  { name: "Meskerem Assegued", age: 32, location: "Addis Ababa", image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&h=500&fit=crop", verified: true, bio: "Runway & editorial model", bodyCount: 3, status: "In a Relationship" },
  { name: "Yohannes Yilma", age: 39, location: "Gondar", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop", verified: false, bio: "Ethiopian hip-hop pioneer", bodyCount: 5, status: "Single" },
  { name: "Tigrinya Abate", age: 27, location: "Addis Ababa", image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&h=500&fit=crop", verified: true, bio: "Afrobeat diva", bodyCount: 2, status: "Searching" },
  { name: "Dawit Nega", age: 36, location: "Dire Dawa", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=500&fit=crop", verified: true, bio: "Actor & producer", bodyCount: 4, status: "Married" },
  { name: "Hiwot Tadesse", age: 33, location: "Jimma", image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400&h=500&fit=crop", verified: false, bio: "Singer-songwriter", bodyCount: 3, status: "Single" },
  { name: "Meron Getachew", age: 29, location: "Addis Ababa", image: "https://images.unsplash.com/photo-1521146764736-56c929d59c83?w=400&h=500&fit=crop", verified: true, bio: "Fashion designer & model", bodyCount: 1, status: "Single" },
  { name: "Samuel Kifle", age: 43, location: "Hawassa", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=500&fit=crop", verified: true, bio: "Documentary filmmaker", bodyCount: 3, status: "Married" },
  { name: "Eleni Zewde", age: 31, location: "Addis Ababa", image: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=400&h=500&fit=crop", verified: true, bio: "Visual artist & curator", bodyCount: 2, status: "Searching" },
  { name: "Kalkidan Getaneh", age: 28, location: "Bahir Dar", image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=500&fit=crop", verified: false, bio: "Pop & R&B singer", bodyCount: 3, status: "Complicated" },
  { name: "Bereket Gebremedhin", age: 38, location: "Addis Ababa", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=500&fit=crop", verified: true, bio: "Marathon champion", bodyCount: 2, status: "Married" },
  { name: "Yared Shegute", age: 40, location: "Mekelle", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=500&fit=crop", verified: true, bio: "Actor & voice artist", bodyCount: 5, status: "Complicated" },
  { name: "Hana Gebremedhin", age: 26, location: "Addis Ababa", image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400&h=500&fit=crop", verified: false, bio: "Beauty queen & influencer", bodyCount: 1, status: "Searching" },
  { name: "Birhane Dibaba", age: 41, location: "Addis Ababa", image: "https://images.unsplash.com/photo-1496440737103-cd596325d314?w=400&h=500&fit=crop", verified: true, bio: "Marathon legend", bodyCount: 3, status: "Married" },
  { name: "Seble Feleke", age: 35, location: "Addis Ababa", image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=500&fit=crop", verified: false, bio: "TV presenter & actress", bodyCount: 4, status: "Complicated" },
  { name: "Mahder Assefa", age: 30, location: "Addis Ababa", image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&h=500&fit=crop", verified: true, bio: "Rising film actress", bodyCount: 3, status: "Single" },
  { name: "Liyew Kebede", age: 37, location: "Addis Ababa", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop", verified: false, bio: "Model & entrepreneur", bodyCount: 3, status: "Single" },
];

const CARDS_PER_PAGE = 24;
const TOTAL_PAGES = Math.ceil(allProfiles.length / CARDS_PER_PAGE);

export default function Dashboard() {
  const [currentPage, setCurrentPage] = useState(1);
  const [likedProfiles, setLikedProfiles] = useState<Set<number>>(new Set());
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
  }, []);

  const startIndex = (currentPage - 1) * CARDS_PER_PAGE;
  const currentProfiles = allProfiles.slice(startIndex, startIndex + CARDS_PER_PAGE);

  const toggleLike = (idx: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setLikedProfiles((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 selection:bg-pink-200/60">
      {/* Subtle background decoration */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-32 -right-32 w-[400px] h-[400px] rounded-full" style={{ background: "radial-gradient(circle, rgba(236,72,153,0.06), transparent 70%)", animation: "float 8s ease-in-out infinite" }} />
        <div className="absolute top-1/2 -left-32 w-[350px] h-[350px] rounded-full" style={{ background: "radial-gradient(circle, rgba(168,85,247,0.05), transparent 70%)", animation: "float 8s ease-in-out infinite 2.5s" }} />
        <div className="absolute -bottom-20 right-1/4 w-[350px] h-[350px] rounded-full" style={{ background: "radial-gradient(circle, rgba(244,63,94,0.04), transparent 70%)", animation: "float 8s ease-in-out infinite 5s" }} />
      </div>

      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/90 border-b border-gray-200/60" style={{ backdropFilter: "blur(16px)" }}>
        <div className="max-w-7xl mx-auto px-6 py-2.5 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "linear-gradient(135deg,#ec4899,#f43f5e)", boxShadow: "0 0 16px rgba(236,72,153,0.25)" }}>
                <Sparkles size={16} className="text-white" />
              </div>
              <h1 className="text-lg font-bold tracking-tight" style={{ background: "linear-gradient(90deg,#ec4899,#f43f5e,#fbbf24)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                Ethiopian Fun
              </h1>
            </div>
            <div className="hidden md:flex items-center gap-1">
              {["Dashboard", "Browse", "Messages", "Matches", "Settings"].map((item, i) => (
                <button
                  key={item}
                  className={`px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all duration-300 ${
                    i === 0
                      ? "bg-pink-50 text-pink-600"
                      : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="hidden lg:flex items-center gap-2 bg-gray-100 border border-gray-200 rounded-lg px-3.5 py-2 w-56 focus-within:border-pink-300 focus-within:shadow-[0_0_12px_rgba(236,72,153,0.08)] transition-all duration-300">
              <Search size={15} className="text-gray-400" />
              <input
                placeholder="Search profiles..."
                className="bg-transparent outline-none w-full text-sm text-gray-700 placeholder:text-gray-400"
              />
            </div>
            <button className="relative p-2 rounded-lg bg-gray-100 border border-gray-200 hover:bg-gray-200 hover:border-pink-300 transition-all duration-300">
              <Bell size={17} className="text-gray-500" />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full border-2 border-white" style={{ background: "#ec4899" }} />
            </button>
            <div className="flex items-center gap-2.5 pl-2.5 border-l border-gray-200">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&h=80&fit=crop"
                className="w-8 h-8 rounded-full object-cover"
                style={{ border: "2px solid rgba(236,72,153,0.25)" }}
                alt="User"
              />
              <div className="hidden sm:block">
                <p className="text-sm font-semibold text-gray-800">Alamudin Ali</p>
                <p className="text-[11px] font-medium text-pink-500">Premium</p>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Content - minimal gap from navbar */}
      <div className="relative max-w-7xl mx-auto px-6" style={{ paddingTop: "3px", paddingBottom: "2rem" }}>
        {/* Compact Hero bar */}
        <div className={`mb-1.5 transition-all duration-500 ${ready ? "opacity-100" : "opacity-0"}`}>
          <div className="flex items-center justify-between gap-3 py-2">
            <div className="flex items-center gap-3">
              <h2 className="text-xl font-bold tracking-tight text-gray-800">
                Discover
                <span className="ml-1.5 text-sm font-normal text-gray-400">Ethiopian celebrities on</span>
                <span className="ml-1 font-semibold text-pink-500">Ethiopian Fun</span>
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <button className="flex items-center gap-1.5 px-3.5 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:text-gray-800 hover:border-pink-300 hover:shadow-sm transition-all duration-300 hover:scale-105 active:scale-95">
                <Filter size={14} />
                Filters
              </button>
              <button className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:shadow-md hover:scale-105 active:scale-95" style={{ background: "linear-gradient(135deg,#ec4899,#f43f5e)" }}>
                <Zap size={14} />
                Quick Match
              </button>
            </div>
          </div>
        </div>

        {/* Stats row - compact */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 mb-3">
          {[
            { icon: Users, label: "Total Profiles", value: allProfiles.length, bg: "bg-pink-50", iconColor: "#ec4899", border: "border-pink-100" },
            { icon: Heart, label: "New Likes", value: 18, bg: "bg-rose-50", iconColor: "#f43f5e", border: "border-rose-100" },
            { icon: MessageCircle, label: "Unread Messages", value: 7, bg: "bg-purple-50", iconColor: "#a855f7", border: "border-purple-100" },
            { icon: TrendingUp, label: "Matches", value: 24, bg: "bg-amber-50", iconColor: "#f59e0b", border: "border-amber-100" },
          ].map(({ icon: Icon, label, value, bg, iconColor, border }, i) => (
            <div
              key={label}
              className={`group relative bg-white rounded-xl border ${border} p-3.5 transition-all duration-400 hover:shadow-md hover:-translate-y-0.5 cursor-default ${ready ? "opacity-100" : "opacity-0"}`}
              style={{ transitionDelay: `${(i + 1) * 60}ms` }}
            >
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${bg}`}>
                  <Icon size={17} style={{ color: iconColor }} />
                </div>
                <div>
                  <p className="text-lg font-bold text-gray-800">{value}</p>
                  <p className="text-[10px] text-gray-400 font-semibold uppercase tracking-widest">{label}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Profile Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
          {currentProfiles.map((profile, idx) => {
            const globalIdx = startIndex + idx;
            const isLiked = likedProfiles.has(globalIdx);
            return (
              <div
                key={`${profile.name}-${idx}`}
                className="group relative bg-white rounded-xl border border-gray-200/80 overflow-hidden transition-all duration-400 cursor-pointer hover:shadow-lg"
                style={{
                  animation: ready ? `cardEntrance 0.4s ease-out ${idx * 30}ms both` : "none",
                  transform: hoveredCard === globalIdx ? "translateY(-3px)" : "none",
                  boxShadow: isLiked
                    ? "0 0 20px rgba(236,72,153,0.12)"
                    : hoveredCard === globalIdx
                    ? "0 4px 20px rgba(0,0,0,0.06)"
                    : "0 1px 3px rgba(0,0,0,0.04)",
                  borderColor: hoveredCard === globalIdx
                    ? "rgba(236,72,153,0.35)"
                    : isLiked
                    ? "rgba(236,72,153,0.25)"
                    : "rgba(0,0,0,0.08)",
                }}
                onMouseEnter={() => setHoveredCard(globalIdx)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                {/* Image */}
                <div className="relative overflow-hidden" style={{ height: "13rem" }}>
                  <img
                    src={profile.image}
                    alt={profile.name}
                    className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(255,255,255,0.85), rgba(255,255,255,0.1), transparent)" }} />

                  {profile.verified && (
                    <div className="absolute top-2.5 left-2.5 flex items-center gap-1 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider" style={{ background: "linear-gradient(135deg,#ec4899,#f43f5e)", boxShadow: "0 2px 10px rgba(236,72,153,0.3)" }}>
                      <Star size={9} fill="currentColor" /> Verified
                    </div>
                  )}

                  <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5 rounded-full px-2 py-0.5" style={{ background: "rgba(255,255,255,0.85)", backdropFilter: "blur(4px)" }}>
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" style={{ animation: "pulse 2s ease-in-out infinite" }} />
                    <span className="text-[10px] text-gray-600 font-medium">Online</span>
                  </div>

                  {/* Hover actions */}
                  <div className={`absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between transition-all duration-400 ${hoveredCard === globalIdx ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"}`}>
                    <button className="flex items-center gap-1 bg-white/90 text-gray-800 text-xs font-semibold px-3 py-1.5 rounded-lg hover:bg-white transition-all duration-200 hover:scale-105 active:scale-95 shadow-sm">
                      <Eye size={13} /> View
                    </button>
                    <button
                      onClick={(e) => toggleLike(globalIdx, e)}
                      className={`p-1.5 rounded-lg transition-all duration-200 active:scale-90 ${
                        isLiked ? "text-white" : "text-gray-600 hover:text-pink-500"
                      }`}
                      style={{
                        background: isLiked ? "linear-gradient(135deg,#ec4899,#f43f5e)" : "rgba(255,255,255,0.85)",
                        backdropFilter: "blur(4px)",
                        boxShadow: isLiked ? "0 2px 12px rgba(236,72,153,0.4)" : "0 1px 4px rgba(0,0,0,0.08)",
                      }}
                    >
                      <Heart size={15} fill={isLiked ? "currentColor" : "none"} />
                    </button>
                  </div>
                </div>

                {/* Content */}
                <div className="p-3.5">
                  <div className="flex items-start justify-between mb-2.5">
                    <div className="min-w-0 flex-1">
                      <h3 className="font-bold text-gray-900 text-sm truncate group-hover:text-pink-600 transition-colors duration-200">
                        {profile.name}
                      </h3>
                      <p className="text-gray-400 text-xs flex items-center gap-1 mt-0.5">
                        <MapPin size={10} className="text-pink-400 shrink-0" /> {profile.location}
                      </p>
                    </div>
                    <span className="text-[11px] font-bold shrink-0 ml-2 rounded-md px-2 py-0.5" style={{ color: "#ec4899", background: "rgba(236,72,153,0.08)", border: "1px solid rgba(236,72,153,0.12)" }}>
                      {profile.age}
                    </span>
                  </div>

                  {/* Body Count & Status */}
                  <div className="grid grid-cols-2 gap-1.5 mb-2.5 p-2 rounded-lg bg-gray-50/80 border border-gray-100">
                    <div>
                      <span className="text-gray-400 text-[9px] uppercase tracking-widest font-semibold block">Body Count</span>
                      <span className="text-gray-900 font-extrabold text-sm mt-0.5 block">{profile.bodyCount}</span>
                    </div>
                    <div>
                      <span className="text-gray-400 text-[9px] uppercase tracking-widest font-semibold block">Status</span>
                      <span className="font-extrabold text-sm mt-0.5 block" style={{
                        color: profile.status === "Single" ? "#10b981"
                          : profile.status === "Married" ? "#f59e0b"
                          : profile.status === "Searching" ? "#3b82f6"
                          : profile.status === "Complicated" ? "#8b5cf6"
                          : "#6b7280"
                      }}>{profile.status}</span>
                    </div>
                  </div>

                  <p className="text-gray-400 text-[11px] leading-relaxed line-clamp-2">{profile.bio}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Pagination */}
        <div className="mt-8 flex flex-col items-center gap-3">
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-2 rounded-lg bg-white border border-gray-200 hover:bg-gray-50 hover:border-pink-200 disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200 hover:scale-105 active:scale-90"
            >
              <ChevronLeft size={16} className="text-gray-500" />
            </button>

            {Array.from({ length: TOTAL_PAGES }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`w-9 h-9 rounded-lg text-sm font-bold transition-all duration-200 hover:scale-105 active:scale-90 ${
                  currentPage === page
                    ? "text-white"
                    : "bg-white border border-gray-200 text-gray-500 hover:bg-gray-50 hover:text-gray-700"
                }`}
                style={
                  currentPage === page
                    ? { background: "linear-gradient(135deg,#ec4899,#f43f5e)", boxShadow: "0 2px 12px rgba(236,72,153,0.25)" }
                    : undefined
                }
              >
                {page}
              </button>
            ))}

            <button
              onClick={() => setCurrentPage((p) => Math.min(TOTAL_PAGES, p + 1))}
              disabled={currentPage === TOTAL_PAGES}
              className="p-2 rounded-lg bg-white border border-gray-200 hover:bg-gray-50 hover:border-pink-200 disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200 hover:scale-105 active:scale-90"
            >
              <ChevronRight size={16} className="text-gray-500" />
            </button>
          </div>

          <p className="text-xs text-gray-400 font-medium">
            Showing{" "}
            <span className="text-pink-500 font-semibold">{startIndex + 1}</span>
            &ndash;
            <span className="text-pink-500 font-semibold">
              {Math.min(startIndex + CARDS_PER_PAGE, allProfiles.length)}
            </span>{" "}
            of <span className="text-gray-500">{allProfiles.length}</span> profiles
          </p>
        </div>
      </div>
    </div>
  );
}
