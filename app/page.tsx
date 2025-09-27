"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Features } from "@/components/ui/features"
import RadialOrbitalTimeline from "@/components/ui/radial-orbital-timeline"
import {
  BookOpen,
  Brain,
  Trophy,
  Users,
  BarChart3,
  MessageCircle,
  Star,
  Play,
  ChevronDown,
  Smartphone,
  Zap,
  Target,
  Award,
  Heart,
  Check,
  X,
  HelpCircle,
  Lightbulb,
  Calendar,
  Code,
  FileText,
  User,
  Clock,
  Rocket,
} from "lucide-react"

export default function BookaLanding() {
  const [scrollY, setScrollY] = useState(0)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener("scroll", handleScroll)

    // Trigger animations on mount
    setTimeout(() => setIsVisible(true), 100)

    // Intersection Observer for scroll animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view")
          }
        })
      },
      { threshold: 0.1 },
    )

    const animateElements = document.querySelectorAll(".scroll-animate")
    animateElements.forEach((el) => observer.observe(el))

    return () => {
      window.removeEventListener("scroll", handleScroll)
      observer.disconnect()
    }
  }, [])

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md border-b border-gray-200 z-50 transition-all duration-300 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-[#8768f7] rounded-lg flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-[#8768f7]">بوکا</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-gray-600 hover:text-gray-900 transition-colors font-semibold">
                ویژگی‌ها
              </a>
              <a href="#comparison" className="text-gray-600 hover:text-gray-900 transition-colors font-semibold">
                مقایسه
              </a>
              <a href="#roadmap" className="text-gray-600 hover:text-gray-900 transition-colors font-semibold">
                مسیر آینده
              </a>
              <a href="#faq" className="text-gray-600 hover:text-gray-900 transition-colors font-semibold">
                سوالات متداول
              </a>
            </div>
            <div className="flex items-center gap-3">
              <Button size="default" className="bg-[#8768f7] text-white hover:bg-[#7c5ef0] hover:text-white px-6 py-2 cursor-pointer" onClick={() => window.open('http://141.11.45.205:3000', '_blank')}>
                شروع یادگیری
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <section className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255,255,255,0.1) 0%, transparent 50%)`,
            transform: `translateY(${scrollY * 0.3}px)`,
          }}
        />

        <div className="container mx-auto text-center relative z-10 max-w-4xl">
          {/* Main Content */}
          <div className={`transition-all duration-700 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-balance mb-16 text-foreground leading-tight">
              <div className="mb-4">یادگیری</div>
              <span className="relative">
                لذت‌بخش
              </span>{" "}
              کتاب‌ها
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground text-balance max-w-2xl mx-auto leading-relaxed mb-20">
              با بوکا، یادگیری از کتاب‌ها را به صورت سریع، موثر و لذت‌بخش تجربه کنید
            </p>

            {/* CTA Button */}
            <div className="flex justify-center items-center mb-24">
              <Button
                size="lg"
                variant="outline"
                className="px-8 py-6 text-lg rounded-2xl hover:bg-gray-50 hover:text-[#8768f7] hover:scale-105 transition-all duration-300 border-[#8768f7] text-[#8768f7] bg-white cursor-pointer"
                onClick={() => window.open('http://141.11.45.205:3000', '_blank')}
              >
                <Play className="w-5 h-5 ml-2" />
                مشاهده دمو
              </Button>
            </div>

          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 animate-bounce mt-12">
            <ChevronDown className="w-6 h-6 text-muted-foreground" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="bg-gray-50">
        <Features
          features={[
            {
              id: 1,
              icon: Brain,
              title: "هوش مصنوعی دانا",
              description: "دستیار هوشمند که سوالات شما را پاسخ می‌دهد و نکات مهم را خلاصه می‌کند.",
              image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&h=400&fit=crop&crop=center",
            },
            {
              id: 2,
              icon: Trophy,
              title: "یادگیری بازی‌وار",
              description: "با امتیاز XP، نشان‌ها، لیگ‌ها و ماموریت‌های روزانه، یادگیری را به یک بازی جذاب تبدیل کنید.",
              image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=600&h=400&fit=crop&crop=center",
            },
            {
              id: 3,
              icon: Lightbulb,
              title: "درس‌های تعاملی",
              description: "محتوای کتاب‌ها به صورت درس‌های کوتاه، جذاب و تعاملی با سوالات چندگزینه‌ای و بازخورد فوری.",
              image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&h=400&fit=crop&crop=center",
            },
            {
              id: 4,
              icon: Trophy,
              title: "رقابت و لیگ‌ها",
              description: "با دوستان و سایر کاربران رقابت کنید، در لیگ‌های مختلف شرکت کرده و رتبه خود را ارتقا دهید. سیستم امتیازدهی منحصر به فرد بوکا باعث می‌شود مطالعه تبدیل به یک بازی هیجان‌انگیز شود.",
              image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=600&h=400&fit=crop&crop=center",
            },
          ]}
        />
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 px-4 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-16 scroll-animate">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-balance text-gray-900">چگونه کار می‌کند؟</h2>
            <p className="text-xl text-gray-600 text-balance max-w-2xl mx-auto">
              در پنج قدم ساده به دنیای یادگیری لذت‌بخش وارد شوید
            </p>
          </div>

          <div className="grid md:grid-cols-5 gap-8">
            {[
              { icon: Smartphone, title: "ثبت نام", description: "ثبت نام سریع و آسان" },
              { icon: BookOpen, title: "انتخاب کتاب", description: "مرور کتابخانه و انتخاب" },
              { icon: Zap, title: "شروع یادگیری", description: "درس‌های تعاملی" },
              { icon: Target, title: "کسب امتیاز", description: "بازی‌سازی و پاداش" },
              { icon: Award, title: "رقابت", description: "پیوستن به لیگ‌ها" },
            ].map((step, index) => (
              <div key={index} className="text-center scroll-animate" style={{ animationDelay: `${index * 150}ms` }}>
                <div className="relative mb-6">
                  <div className="w-20 h-20 mx-auto bg-primary rounded-full flex items-center justify-center text-primary-foreground shadow-lg">
                    <step.icon className="w-10 h-10" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-accent rounded-full flex items-center justify-center text-sm font-bold text-primary">
                    {index + 1}
                  </div>
                </div>
                <h3 className="text-lg font-semibold mb-2 text-gray-900">{step.title}</h3>
                <p className="text-gray-600 text-sm">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section id="comparison" className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16 scroll-animate">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-balance text-foreground">
              چرا بوکا بهترین انتخاب است؟
            </h2>
            <p className="text-xl text-muted-foreground text-balance max-w-2xl mx-auto">
              مقایسه بوکا با سایر پلتفرم‌های یادگیری در ایران
            </p>
          </div>

          <div className="overflow-x-auto scroll-animate">
            <table className="w-full bg-card/50 backdrop-blur-sm rounded-2xl border border-border">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-right p-6 text-card-foreground font-semibold w-1/3">ویژگی</th>
                  <th className="text-center p-6 text-primary font-bold">بوکا</th>
                  <th className="text-center p-6 text-muted-foreground">فیدیبو</th>
                  <th className="text-center p-6 text-muted-foreground">طاقچه</th>
                  <th className="text-center p-6 text-muted-foreground">بوکاپو</th>
                </tr>
              </thead>
              <tbody>
                {[
                  {
                    feature: "یادگیری تطبیقی",
                    booka: true,
                    fidibo: false,
                    taaghche: false,
                    ketabrah: false,
                  },
                  {
                    feature: "بازی‌سازی و امتیازدهی",
                    booka: true,
                    fidibo: false,
                    taaghche: false,
                    ketabrah: false,
                  },
                  {
                    feature: "رقابت اجتماعی و لیگ‌ها",
                    booka: true,
                    fidibo: false,
                    taaghche: false,
                    ketabrah: false,
                  },
                  {
                    feature: "تعامل با دانا (دستیار AI)",
                    booka: true,
                    fidibo: false,
                    taaghche: false,
                    ketabrah: false,
                  },
                  {
                    feature: "پیگیری پیشرفت",
                    booka: true,
                    fidibo: false,
                    taaghche: false,
                    ketabrah: false,
                  },
                  {
                    feature: "کتاب‌های خلاصه شده",
                    booka: true,
                    fidibo: true,
                    taaghche: true,
                    ketabrah: true,
                  },
                  {
                    feature: "قیمت مناسب",
                    booka: true,
                    fidibo: false,
                    taaghche: true,
                    ketabrah: false,
                  },
                ].map((row, index) => (
                  <tr key={index} className="border-b border-border/50 hover:bg-accent/20 transition-colors">
                    <td className="p-6 text-card-foreground font-medium">{row.feature}</td>
                    <td className="p-6 text-center">
                      {row.booka ? (
                        <Check className="w-6 h-6 text-primary mx-auto" />
                      ) : (
                        <X className="w-6 h-6 text-muted-foreground mx-auto" />
                      )}
                    </td>
                    <td className="p-6 text-center">
                      {row.fidibo ? (
                        <Check className="w-6 h-6 text-muted-foreground mx-auto" />
                      ) : (
                        <X className="w-6 h-6 text-muted-foreground mx-auto" />
                      )}
                    </td>
                    <td className="p-6 text-center">
                      {row.taaghche ? (
                        <Check className="w-6 h-6 text-muted-foreground mx-auto" />
                      ) : (
                        <X className="w-6 h-6 text-muted-foreground mx-auto" />
                      )}
                    </td>
                    <td className="p-6 text-center">
                      {row.ketabrah ? (
                        <Check className="w-6 h-6 text-muted-foreground mx-auto" />
                      ) : (
                        <X className="w-6 h-6 text-muted-foreground mx-auto" />
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="text-center mt-12 scroll-animate">
            <p className="text-lg text-muted-foreground mb-6">
              بوکا تنها پلتفرمی است که یادگیری را با هوش مصنوعی و بازی‌سازی ترکیب می‌کند
            </p>
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground px-8 py-6 text-lg rounded-2xl cursor-pointer"
              onClick={() => window.open('http://141.11.45.205:3000', '_blank')}
            >
              همین حالا شروع کنید
            </Button>
          </div>
        </div>
      </section>

      {/* Roadmap Timeline Section */}
      <section id="roadmap" className="py-20 px-4 bg-card/30 relative">
        <div className="container mx-auto relative z-10">
          <div className="text-center mb-16 scroll-animate relative z-50">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-balance text-card-foreground relative z-50">
              مسیر آینده بوکا
            </h2>
            <p className="text-xl text-muted-foreground text-balance max-w-2xl mx-auto relative z-50">
              نقشه راه توسعه و ویژگی‌های آینده پلتفرم یادگیری هوشمند
            </p>
          </div>
          <RadialOrbitalTimeline
            timelineData={[
              {
                id: 1,
                title: "پلتفرم پایه",
                date: "بهمن ۱۴۰۲",
                content: "راه‌اندازی پلتفرم اولیه با ویژگی‌های یادگیری هوشمند و دستیار AI دانا",
                category: "Foundation",
                icon: Rocket,
                relatedIds: [2],
                status: "completed" as const,
                energy: 70,
              },
              {
                id: 2,
                title: "بازی‌سازی",
                date: "اسفند ۱۴۰۲",
                content: "اضافه کردن بخش مسابقات برای رقابت بین کاربران",
                category: "Gamification",
                icon: Trophy,
                relatedIds: [1, 3],
                status: "in-progress" as const,
                energy: 60,
              },
              {
                id: 3,
                title: "کتابخانه گسترده",
                date: "فروردین ۱۴۰۳",
                content: "افزایش کتاب‌ها به بیش از ۱۰۰۰ عنوان در موضوعات مختلف",
                category: "Content",
                icon: BookOpen,
                relatedIds: [2, 4],
                status: "in-progress" as const,
                energy: 75,
              },
              {
                id: 4,
                title: "اپلیکیشن موبایل",
                date: "خرداد ۱۴۰۳",
                content: "عرضه اپلیکیشن اندروید و iOS با تمام ویژگی‌های پلتفرم وب",
                category: "Mobile",
                icon: Smartphone,
                relatedIds: [3, 5],
                status: "pending" as const,
                energy: 40,
              },
              {
                id: 5,
                title: "هوش مصنوعی پیشرفته",
                date: "شهریور ۱۴۰۳",
                content: "ارتقای دانا با قابلیت‌های پیشرفته‌تر و شخصی‌سازی بیشتر",
                category: "AI Enhancement",
                icon: Brain,
                relatedIds: [4, 6],
                status: "pending" as const,
                energy: 25,
              },
              {
                id: 6,
                title: "محتوای چندرسانه‌ای",
                date: "آذر ۱۴۰۳",
                content: "اضافه کردن ویدیو، پادکست و محتوای تعاملی به کتاب‌ها",
                category: "Multimedia",
                icon: FileText,
                relatedIds: [5],
                status: "pending" as const,
                energy: 10,
              },
            ]}
          />
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 px-4 bg-white">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-16 scroll-animate">
            <div className="w-16 h-16 mx-auto mb-6 bg-primary/10 rounded-2xl flex items-center justify-center">
              <HelpCircle className="w-8 h-8 text-primary" />
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-balance text-gray-900">
              سوالات متداول
            </h2>
            <p className="text-xl text-gray-600 text-balance max-w-2xl mx-auto">
              پاسخ سوالات رایج کاربران درباره بوکا
            </p>
          </div>

          <div className="scroll-animate">
            <Accordion type="single" collapsible className="space-y-4 [&_svg]:text-white/80">
              <AccordionItem value="item-1" className="border border-[#8768f7]/40 rounded-2xl px-6 bg-[#8768f7] hover:bg-[#7c5ef0] transition-colors shadow-md">
                <AccordionTrigger className="text-right text-lg font-semibold text-white hover:no-underline py-6">
                  بوکا چگونه کار می‌کند؟
                </AccordionTrigger>
                <AccordionContent className="text-white/90 leading-relaxed pb-6">
                  بوکا یک پلتفرم یادگیری هوشمند است که با استفاده از هوش مصنوعی، محتوای کتاب‌ها را به صورت تعاملی و بازی‌وار ارائه می‌دهد. شما می‌توانید کتاب‌های مورد علاقه‌تان را انتخاب کنید، درس‌های کوتاه و جذاب را مطالعه کنید، در آزمون‌ها شرکت کنید و امتیاز کسب کنید.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2" className="border border-[#8768f7]/40 rounded-2xl px-6 bg-[#8768f7] hover:bg-[#7c5ef0] transition-colors shadow-md">
                <AccordionTrigger className="text-right text-lg font-semibold text-white hover:no-underline py-6">
                  آیا بوکا رایگان است؟
                </AccordionTrigger>
                <AccordionContent className="text-white/90 leading-relaxed pb-6">
                  بوکا دو نسخه دارد: نسخه رایگان با دسترسی محدود به کتاب‌ها و ویژگی‌ها، و نسخه پریمیوم با دسترسی کامل به تمام کتاب‌ها، ویژگی‌های پیشرفته هوش مصنوعی و امکانات اجتماعی. می‌توانید با نسخه رایگان شروع کنید و در صورت رضایت، به نسخه پریمیوم ارتقا دهید.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3" className="border border-[#8768f7]/40 rounded-2xl px-6 bg-[#8768f7] hover:bg-[#7c5ef0] transition-colors shadow-md">
                <AccordionTrigger className="text-right text-lg font-semibold text-white hover:no-underline py-6">
                  چه نوع کتاب‌هایی در بوکا موجود است؟
                </AccordionTrigger>
                <AccordionContent className="text-white/90 leading-relaxed pb-6">
                  بوکا مجموعه‌ای گسترده از کتاب‌ها در زمینه‌های مختلف دارد شامل: توسعه شخصی، کسب و کار، تاریخ، علوم، ادبیات، روانشناسی، فلسفه و بسیاری موضوعات دیگر. همچنین کتاب‌های جدید به طور مرتب اضافه می‌شوند.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-4" className="border border-[#8768f7]/40 rounded-2xl px-6 bg-[#8768f7] hover:bg-[#7c5ef0] transition-colors shadow-md">
                <AccordionTrigger className="text-right text-lg font-semibold text-white hover:no-underline py-6">
                  دانا (دستیار هوش مصنوعی) چگونه کمک می‌کند؟
                </AccordionTrigger>
                <AccordionContent className="text-white/90 leading-relaxed pb-6">
                  دانا دستیار هوشمند بوکا است که می‌تواند سوالات شما درباره محتوای کتاب‌ها را پاسخ دهد، نکات مهم را خلاصه کند و تمرین‌های اضافی پیشنهاد دهد. دانا همیشه در دسترس است و یادگیری شما را راهنمایی می‌کند.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-5" className="border border-[#8768f7]/40 rounded-2xl px-6 bg-[#8768f7] hover:bg-[#7c5ef0] transition-colors shadow-md">
                <AccordionTrigger className="text-right text-lg font-semibold text-white hover:no-underline py-6">
                  سیستم امتیازدهی و لیگ‌ها چگونه کار می‌کند؟
                </AccordionTrigger>
                <AccordionContent className="text-white/90 leading-relaxed pb-6">
                  در بوکا با مطالعه درس‌ها، پاسخ صحیح به سوالات و تکمیل ماموریت‌های روزانه، امتیاز XP کسب می‌کنید. این امتیازات شما را در لیگ‌های مختلف قرار می‌دهد و می‌توانید با دوستان و سایر کاربران رقابت کنید. همچنین نشان‌ها و جوایز مختلفی برای دستاوردهای خاص دریافت خواهید کرد.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-7" className="border border-[#8768f7]/40 rounded-2xl px-6 bg-[#8768f7] hover:bg-[#7c5ef0] transition-colors shadow-md">
                <AccordionTrigger className="text-right text-lg font-semibold text-white hover:no-underline py-6">
                  چگونه می‌توانم پیشرفت خود را پیگیری کنم؟
                </AccordionTrigger>
                <AccordionContent className="text-white/90 leading-relaxed pb-6">
                  بوکا داشبورد تحلیلی پیشرفته‌ای دارد که نشان می‌دهد چقدر مطالعه کرده‌اید، در چه زمینه‌هایی قوی‌تر هستید، چه مباحثی نیاز به تمرین بیشتر دارند و روند پیشرفت شما در طول زمان چگونه بوده است. همچنین گزارش‌های هفتگی و ماهانه دریافت خواهید کرد.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-8" className="border border-[#8768f7]/40 rounded-2xl px-6 bg-[#8768f7] hover:bg-[#7c5ef0] transition-colors shadow-md">
                <AccordionTrigger className="text-right text-lg font-semibold text-white hover:no-underline py-6">
                  آیا بوکا به اینترنت نیاز دارد؟
                </AccordionTrigger>
                <AccordionContent className="text-white/90 leading-relaxed pb-6">
                  بله، بوکا یک نرم‌افزار آنلاین است و برای استفاده از تمام ویژگی‌های آن به اتصال اینترنت نیاز دارد. این شامل دسترسی به کتاب‌ها، تعامل با دانا، همگام‌سازی پیشرفت و شرکت در رقابت‌های اجتماعی می‌شود.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>

          <div className="text-center mt-12 scroll-animate">
            <p className="text-lg text-gray-600 mb-6">
              سوال دیگری دارید؟ تیم پشتیبانی ما آماده کمک به شماست
            </p>
            <Button
              size="lg"
              variant="outline"
              className="px-8 py-6 text-lg rounded-2xl border-gray-300 text-gray-700 bg-transparent hover:bg-gray-100 hover:text-gray-700 cursor-pointer"
              onClick={() => window.open('mailto:amirhossiennamavar81@gmail.com', '_blank')}
            >
              تماس با پشتیبانی
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-white border-t border-gray-200">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="text-xl font-bold text-primary">بوکا</span>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">
                یادگیری لذت بخش کتاب‌ها به صورت سریع و موثر
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-gray-900">محصول</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>
                  <a href="#features" className="hover:text-gray-900 transition-colors">
                    ویژگی‌ها
                  </a>
                </li>
                <li>
                  <a href="#comparison" className="hover:text-gray-900 transition-colors">
                    مقایسه با رقبا
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-gray-900">پشتیبانی</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>
                  <a href="#contact" className="hover:text-gray-900 transition-colors">
                    تماس با ما
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-gray-900 transition-colors">
                    سوالات متداول
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-gray-900">شرکت</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>
                  <a href="#" className="hover:text-gray-900 transition-colors">
                    درباره ما
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-gray-900 transition-colors">
                    حریم خصوصی
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-gray-900 transition-colors">
                    شرایط استفاده
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-8 text-center text-sm text-gray-600">
            <p>© ۲۰۲۵ بوکا. تمامی حقوق محفوظ است.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
