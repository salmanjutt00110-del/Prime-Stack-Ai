import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { 
  Check, 
  Copy, 
  ExternalLink, 
  ShieldCheck, 
  Award, 
  Sparkles, 
  Globe, 
  Share2, 
  Link2, 
  Users, 
  Layers, 
  ChevronRight,
  MessageCircle,
  Code2
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import Breadcrumb from "@/components/Breadcrumb";
import { DOMAIN, STORE_NAME, LOGO_URL, generateBreadcrumbSchema, generateWebPageSchema, generateFAQSchema } from "@/lib/seoSchema";
import { WHATSAPP_NUMBER } from "@/data/products";
import { toast } from "sonner";
import { motion } from "framer-motion";

export default function PartnersPage() {
  const [copiedId, setCopiedId] = useState(null);
  const [badgeTheme, setBadgeTheme] = useState("dark"); // 'dark' | 'glass'

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const pageUrl = `${DOMAIN}/partners`;
  const breadcrumbItems = [{ name: "Partners & Directory", url: "/partners" }];

  const badges = [
    {
      id: "badge-verified-partner",
      title: "Verified AI Partner Badge",
      description: "Ideal for tech blogs, software reviewers, and marketing agencies.",
      theme: "emerald",
      previewHtml: (
        <a 
          href="https://www.primetoolshub.store/" 
          target="_blank" 
          rel="noopener noreferrer"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            padding: "8px 14px",
            background: "#0a0f1d",
            border: "1px solid #10b981",
            borderRadius: "9999px",
            color: "#ffffff",
            textDecoration: "none",
            fontSize: "12px",
            fontWeight: "700",
            fontFamily: "Inter, sans-serif",
            boxShadow: "0 0 16px rgba(16, 185, 129, 0.25)"
          }}
        >
          <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#10b981" }} />
          <span>Verified AI Partner</span>
          <span style={{ color: "#34d399", fontWeight: "800" }}>| Prime Tools Hub</span>
        </a>
      ),
      htmlCode: `<a href="https://www.primetoolshub.store/" target="_blank" rel="noopener noreferrer" title="Prime Tools Hub — Pakistan's #1 AI Tools Marketplace" style="display:inline-flex;align-items:center;gap:8px;padding:8px 14px;background:#0a0f1d;border:1px solid #10b981;border-radius:9999px;color:#fff;text-decoration:none;font-size:12px;font-weight:700;font-family:Inter,sans-serif;box-shadow:0 0 16px rgba(16,185,129,0.25);"><span style="width:8px;height:8px;border-radius:50%;background:#10b981;"></span><span>Verified AI Partner</span><span style="color:#34d399;font-weight:800;">| Prime Tools Hub</span></a>`,
      mdCode: `[![Verified AI Partner | Prime Tools Hub](https://www.primetoolshub.store/prime-tools-logo.webp)](https://www.primetoolshub.store/)`
    },
    {
      id: "badge-featured-store",
      title: "Featured on Prime Tools Hub",
      description: "Best for SaaS developers, creative portfolios, and GitHub repositories.",
      theme: "purple",
      previewHtml: (
        <a 
          href="https://www.primetoolshub.store/" 
          target="_blank" 
          rel="noopener noreferrer"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            padding: "8px 14px",
            background: "#120d24",
            border: "1px solid #a855f7",
            borderRadius: "9999px",
            color: "#ffffff",
            textDecoration: "none",
            fontSize: "12px",
            fontWeight: "700",
            fontFamily: "Inter, sans-serif",
            boxShadow: "0 0 16px rgba(168, 85, 247, 0.25)"
          }}
        >
          <span>⭐</span>
          <span>Featured on</span>
          <span style={{ color: "#c084fc", fontWeight: "800" }}>Prime Tools Hub</span>
        </a>
      ),
      htmlCode: `<a href="https://www.primetoolshub.store/" target="_blank" rel="noopener noreferrer" title="Buy ChatGPT Plus & AI Subscriptions in Pakistan" style="display:inline-flex;align-items:center;gap:8px;padding:8px 14px;background:#120d24;border:1px solid #a855f7;border-radius:9999px;color:#fff;text-decoration:none;font-size:12px;font-weight:700;font-family:Inter,sans-serif;box-shadow:0 0 16px rgba(168,85,247,0.25);"><span>⭐</span><span>Featured on</span><span style="color:#c084fc;font-weight:800;">Prime Tools Hub</span></a>`,
      mdCode: `[⭐ Featured on Prime Tools Hub](https://www.primetoolshub.store/)`
    },
    {
      id: "badge-trusted-provider",
      title: "Trusted AI Subscriptions Provider 2026",
      description: "For e-commerce partners, tech portals, and affiliate platforms.",
      theme: "blue",
      previewHtml: (
        <a 
          href="https://www.primetoolshub.store/" 
          target="_blank" 
          rel="noopener noreferrer"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            padding: "8px 14px",
            background: "#08152c",
            border: "1px solid #38bdf8",
            borderRadius: "9999px",
            color: "#ffffff",
            textDecoration: "none",
            fontSize: "12px",
            fontWeight: "700",
            fontFamily: "Inter, sans-serif",
            boxShadow: "0 0 16px rgba(56, 189, 248, 0.25)"
          }}
        >
          <span>🛡️</span>
          <span>Trusted AI Provider</span>
          <span style={{ color: "#38bdf8", fontWeight: "800" }}>2026 · PrimeToolsHub</span>
        </a>
      ),
      htmlCode: `<a href="https://www.primetoolshub.store/" target="_blank" rel="noopener noreferrer" title="Prime Tools Hub — Pakistan's Trusted AI Store" style="display:inline-flex;align-items:center;gap:8px;padding:8px 14px;background:#08152c;border:1px solid #38bdf8;border-radius:9999px;color:#fff;text-decoration:none;font-size:12px;font-weight:700;font-family:Inter,sans-serif;box-shadow:0 0 16px rgba(56,189,248,0.25);"><span>🛡️</span><span>Trusted AI Provider</span><span style="color:#38bdf8;font-weight:800;">2026 · PrimeToolsHub</span></a>`,
      mdCode: `[🛡️ Trusted AI Provider 2026 · PrimeToolsHub](https://www.primetoolshub.store/)`
    }
  ];

  const authorityDirectory = [
    {
      category: "Global AI Laboratories & Large Language Models",
      icon: Sparkles,
      color: "from-blue-500/20 to-purple-500/10",
      border: "border-blue-500/30",
      badgeColor: "text-blue-400 bg-blue-500/10",
      items: [
        { name: "OpenAI ChatGPT & GPT-4o", url: "https://openai.com/chatgpt", desc: "Creators of GPT-4o, Sora video, and DALL·E 3 photorealistic generation." },
        { name: "Google DeepMind & Gemini", url: "https://gemini.google.com/", desc: "Google's 2M context window multimodal model and Veo cinematic AI." },
        { name: "Anthropic Claude AI", url: "https://www.anthropic.com/claude", desc: "Frontier research lab producing Claude 3.5 Sonnet and Opus models." },
        { name: "Perplexity AI", url: "https://www.perplexity.ai/", desc: "Conversational answer engine combining live web search with AI synthesis." },
        { name: "Hugging Face Hub", url: "https://huggingface.co/", desc: "The collaborative AI community hosting open-weights models and datasets." }
      ]
    },
    {
      category: "Creative Suites & Visual Production Engines",
      icon: Layers,
      color: "from-pink-500/20 to-rose-500/10",
      border: "border-pink-500/30",
      badgeColor: "text-pink-400 bg-pink-500/10",
      items: [
        { name: "Canva Design Platform", url: "https://www.canva.com/", desc: "Global design suite with 100M+ stock assets and Magic Studio AI tools." },
        { name: "CapCut Pro (ByteDance)", url: "https://www.capcut.com/", desc: "Leading short-form video editing suite with AI auto-captions & 4K exports." },
        { name: "Figma Collaborative Design", url: "https://www.figma.com/", desc: "Industry standard cloud UI/UX design and vector prototyping tool." },
        { name: "Notion Workspace", url: "https://www.notion.so/", desc: "Connected workspace for notes, wiki documentation, and AI project tracking." }
      ]
    },
    {
      category: "Pakistan Tech Community & Industry Publications",
      icon: Globe,
      color: "from-emerald-500/20 to-teal-500/10",
      border: "border-emerald-500/30",
      badgeColor: "text-emerald-400 bg-emerald-500/10",
      items: [
        { name: "ProPakistani Tech News", url: "https://propakistani.pk/", desc: "Pakistan's leading technology, digital finance, and telecom news network." },
        { name: "TechJuice Pakistan", url: "https://www.techjuice.pk/", desc: "Premier portal for Pakistani startups, software development, and tech news." },
        { name: "P@SHA (Pakistan IT Industry)", url: "https://pasha.org.pk/", desc: "Pakistan Software Houses Association representing the country's IT sector." },
        { name: "JazzCash Pakistan", url: "https://www.jazzcash.com.pk/", desc: "Pakistan's most popular digital wallet for instant mobile money transfers." },
        { name: "EasyPaisa Mobile Account", url: "https://easypaisa.com.pk/", desc: "Branchless digital banking platform trusted by millions across Pakistan." }
      ]
    }
  ];

  const faqs = [
    {
      question: "What are Prime Tools Hub Backlink Badges?",
      answer: "Prime Tools Hub Backlink Badges are lightweight, elegant embeddable HTML and Markdown snippets designed for bloggers, YouTube creators, web developers, and affiliate partners. By displaying a badge on your site or GitHub README, you link directly to Pakistan's #1 verified AI marketplace, establishing mutual SEO authority."
    },
    {
      question: "How do backlinks help my website rank higher on Google?",
      answer: "Backlinks act as trusted 'votes of confidence' in Google's PageRank algorithm. High-quality contextual backlinks between relevant tech, SaaS, and digital media websites signal to Google that both platforms are authoritative and trustworthy, improving organic impressions and search rankings."
    },
    {
      question: "How can my tech blog or YouTube channel get featured on Prime Tools Hub?",
      answer: "If you run an active technology blog, YouTube channel, agency, or software tool, contact our partnership team via WhatsApp at +92-370-7020580. Once approved, we will feature your brand in our Verified Partner Network directory with a reciprocal dofollow backlink."
    },
    {
      question: "Is there any cost to embed badges or join the directory?",
      answer: "No, embedding our partner badge is 100% free! We encourage open collaboration across the Pakistani and global creator ecosystem."
    }
  ];

  const handleCopy = (id, text, label) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    toast.success(`${label} copied to clipboard! Paste it on your website or blog.`);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const partnersSchema = {
    "@context": "https://schema.org",
    "@graph": [
      generateWebPageSchema({
        name: "Partners, Backlinks & Verified Badges Hub — Prime Tools Hub",
        description: "Official partner network, embeddable backlink badges, and high-authority tech directory of Prime Tools Hub — Pakistan's #1 AI Tools Marketplace.",
        url: pageUrl,
        breadcrumbItems
      }),
      generateBreadcrumbSchema(breadcrumbItems, pageUrl),
      generateFAQSchema(faqs, `${pageUrl}#faq`)
    ]
  };

  return (
    <div className="relative min-h-screen bg-[#050505] text-white flex flex-col justify-between overflow-x-hidden font-body">
      <SEOHead
        title="Partners & Backlinks Directory — Verified Embed Badges | Prime Tools Hub"
        description="Join Pakistan's premier AI tools partner network. Copy embeddable backlink badges, explore authoritative tech citations, and boost your website's Google ranking."
        canonicalUrl={pageUrl}
        keywords="ai tools backlinks, partner directory pakistan, embeddable badges, prime tools hub partners, digital marketing backlinks, seo authority citations pakistan"
        schemaJson={partnersSchema}
      />
      <Navbar />

      <main id="main-content" className="flex-grow pt-32 sm:pt-36 pb-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Breadcrumb Navigation */}
          <Breadcrumb items={breadcrumbItems} />

          {/* Hero Header */}
          <div className="mt-8 mb-16 text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-4">
              <Share2 size={13} />
              <span>Authority Network &amp; Reciprocal Citations</span>
            </div>
            <h1 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight leading-tight">
              Partners, Backlinks &amp; <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">Verified Badges</span>
            </h1>
            <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
              Connect with Pakistan's leading digital AI tools marketplace. Copy verified HTML &amp; Markdown badges to embed on your website, discover authoritative industry resources, and strengthen your domain authority with high-reputation mutual citations.
            </p>
          </div>

          {/* SECTION 1: INTERACTIVE BADGE GENERATOR */}
          <section aria-labelledby="badges-heading" className="mb-20">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest block mb-1">
                  1-Click Embed System
                </span>
                <h2 id="badges-heading" className="font-display font-black text-2xl sm:text-3xl text-white tracking-tight">
                  Official Embeddable Backlink Badges
                </h2>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">
                  Copy and paste these snippets on your blog, portfolio, or documentation to display verified partner status.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {badges.map((badge) => (
                <div 
                  key={badge.id}
                  className="rounded-2xl p-6 bg-[#0c0e17] border border-white/10 hover:border-emerald-500/40 transition-all shadow-xl flex flex-col justify-between"
                >
                  <div>
                    <h3 className="font-display font-bold text-lg text-white mb-1.5 flex items-center justify-between">
                      <span>{badge.title}</span>
                      <ShieldCheck size={18} className="text-emerald-400" />
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed mb-6">
                      {badge.description}
                    </p>

                    {/* Live Preview Canvas */}
                    <div className="p-6 rounded-xl bg-[#05070f] border border-dashed border-white/15 flex items-center justify-center min-h-[90px] mb-6">
                      {badge.previewHtml}
                    </div>
                  </div>

                  {/* Copy Action Buttons */}
                  <div className="space-y-2.5 pt-4 border-t border-white/10">
                    <button
                      type="button"
                      onClick={() => handleCopy(`${badge.id}-html`, badge.htmlCode, `${badge.title} HTML`)}
                      className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500 hover:text-black transition-all"
                    >
                      {copiedId === `${badge.id}-html` ? <Check size={14} /> : <Code2 size={14} />}
                      <span>{copiedId === `${badge.id}-html` ? "Copied HTML!" : "Copy HTML Embed Code"}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleCopy(`${badge.id}-md`, badge.mdCode, `${badge.title} Markdown`)}
                      className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-semibold bg-white/5 text-slate-300 border border-white/10 hover:bg-white/10 hover:text-white transition-all"
                    >
                      {copiedId === `${badge.id}-md` ? <Check size={14} /> : <Copy size={14} />}
                      <span>{copiedId === `${badge.id}-md` ? "Copied Markdown!" : "Copy Markdown (GitHub/Blog)"}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* SECTION 2: HIGH AUTHORITY OUTBOUND AI DIRECTORY */}
          <section aria-labelledby="directory-heading" className="mb-20">
            <div className="max-w-2xl mb-8">
              <span className="text-xs font-bold text-blue-400 uppercase tracking-widest block mb-1">
                Topical Authority &amp; Co-Citations
              </span>
              <h2 id="directory-heading" className="font-display font-black text-2xl sm:text-3xl text-white tracking-tight">
                Authoritative AI &amp; Software Directory
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                Verified official portals, research laboratories, and industry organizations shaping the artificial intelligence revolution.
              </p>
            </div>

            <div className="space-y-8">
              {authorityDirectory.map((cat, idx) => {
                const IconComponent = cat.icon;
                return (
                  <div 
                    key={idx}
                    className="p-6 sm:p-8 rounded-3xl bg-[#0c0e17] border border-white/10"
                  >
                    <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10">
                      <div className={`p-2.5 rounded-xl border ${cat.border} ${cat.badgeColor}`}>
                        <IconComponent size={20} />
                      </div>
                      <h3 className="font-display font-bold text-lg sm:text-xl text-white">
                        {cat.category}
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {cat.items.map((item, itemIdx) => (
                        <a
                          key={itemIdx}
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group p-4 rounded-xl bg-white/[0.02] border border-white/5 hover:border-white/20 hover:bg-white/[0.04] transition-all flex flex-col justify-between"
                        >
                          <div>
                            <div className="flex items-center justify-between text-sm font-bold text-white group-hover:text-emerald-400 transition-colors mb-1.5">
                              <span>{item.name}</span>
                              <ExternalLink size={13} className="opacity-50 group-hover:opacity-100 transition-opacity" />
                            </div>
                            <p className="text-xs text-slate-400 leading-relaxed">
                              {item.desc}
                            </p>
                          </div>
                          <span className="text-[11px] font-mono text-slate-500 pt-3 group-hover:text-slate-300 transition-colors">
                            Visit Official Site →
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* SECTION 3: PARTNER SUBMISSION / RECIPROCAL BACKLINK CTA */}
          <section className="mb-20">
            <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#0c1524] via-[#0d182b] to-[#070b13] border border-blue-500/30 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-8 shadow-2xl relative overflow-hidden">
              <div className="max-w-xl space-y-3 relative z-10">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-500/20 text-blue-400 border border-blue-500/40 uppercase tracking-widest inline-block">
                  Reciprocal SEO Network
                </span>
                <h2 className="font-display font-black text-2xl sm:text-4xl text-white tracking-tight">
                  Want Your Tech Blog or Agency Featured Here?
                </h2>
                <p className="text-sm text-slate-300 leading-relaxed">
                  We welcome guest collaborations, reciprocal links, and partner listings from verified tech bloggers, digital marketing agencies, YouTube reviewers, and SaaS platforms. Send us your website domain and anchor text for fast review.
                </p>
              </div>

              <div className="relative z-10 shrink-0">
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Assalam-o-Alaikum Prime Tools Hub! I want to join your Partner Directory and explore a reciprocal backlink / partnership for my website.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-[#25D366] text-black font-extrabold text-sm hover:bg-[#20ba59] transition-all shadow-lg hover:scale-105"
                >
                  <MessageCircle size={18} />
                  <span>Request Partner Listing</span>
                </a>
              </div>
            </div>
          </section>

          {/* SECTION 4: FREQUENTLY ASKED QUESTIONS */}
          <section aria-labelledby="faq-heading">
            <div className="max-w-2xl mb-8">
              <span className="text-xs font-bold text-purple-400 uppercase tracking-widest block mb-1">
                Clarity &amp; Best Practices
              </span>
              <h2 id="faq-heading" className="font-display font-black text-2xl sm:text-3xl text-white tracking-tight">
                Backlinks &amp; Partnerships FAQ
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {faqs.map((faq, idx) => (
                <div 
                  key={idx}
                  className="p-6 rounded-2xl bg-[#0c0e17] border border-white/10 space-y-2.5"
                >
                  <h3 className="font-display font-bold text-base text-white flex items-start gap-2">
                    <span className="text-emerald-400 font-mono text-sm">0{idx + 1}.</span>
                    <span>{faq.question}</span>
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed pl-6">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>

        </div>
      </main>

      <Footer />
    </div>
  );
}
