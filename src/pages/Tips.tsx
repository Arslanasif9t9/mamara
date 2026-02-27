import { Lightbulb, Heart, Sparkles, Shield, Coins } from "lucide-react";
import BottomNav from "@/components/BottomNav";

const tips = [
  { icon: "🛒", title: "فہرست بنائیں", desc: "بازار جانے سے پہلے ضروری چیزوں کی فہرست بنائیں تاکہ فضول خرچی سے بچ سکیں" },
  { icon: "💰", title: "بجٹ مقرر کریں", desc: "ہر مہینے کا بجٹ مقرر کریں اور اس پر عمل کریں" },
  { icon: "🏪", title: "موازنہ کریں", desc: "مختلف دکانوں سے قیمتوں کا موازنہ کریں" },
  { icon: "📦", title: "تھوک میں خریدیں", desc: "چاول، آٹا، دالیں تھوک میں خریدنا سستا پڑتا ہے" },
  { icon: "🥬", title: "موسمی سبزیاں", desc: "موسمی سبزیاں اور پھل خریدیں کیونکہ وہ سستے اور تازہ ہوتے ہیں" },
  { icon: "🚰", title: "بجلی پانی بچائیں", desc: "غیر ضروری بجلی اور پانی نہ جلائیں" },
  { icon: "🍳", title: "گھر کا کھانا", desc: "باہر کا کھانا مہنگا ہوتا ہے، گھر کا کھانا صحت اور جیب دونوں کے لیے اچھا" },
  { icon: "📝", title: "روزانہ حساب", desc: "ہر روز کا حساب لکھیں تاکہ پتہ چلے پیسے کہاں جا رہے ہیں" },
  { icon: "🏦", title: "بچت کمیٹی", desc: "بچت کمیٹی لگانا پاکستان میں بچت کا بہترین طریقہ ہے" },
  { icon: "🎯", title: "مقصد رکھیں", desc: "بچت کا کوئی مقصد رکھیں جیسے بچوں کی تعلیم یا گھر کی مرمت" },
];

const duas = [
  "اللّٰھُمَّ اکْفِنِی بِحَلَالِکَ عَنْ حَرَامِکَ وَأَغْنِنِی بِفَضْلِکَ عَمَّنْ سِوَاکَ",
  "اے اللّٰه! مجھے اپنے حلال سے حرام سے بے نیاز کر دے",
  "اللّٰھُمَّ إِنِّی أَعُوذُ بِکَ مِنَ الْفَقْرِ",
  "اے اللّٰه! میں تنگدستی سے تیری پناہ مانگتا ہوں",
];

const Tips = () => {
  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="gradient-header py-6 px-4">
        <div className="container max-w-lg mx-auto">
          <div className="flex items-center gap-3 text-primary-foreground">
            <Lightbulb className="w-8 h-8" />
            <div>
              <h1 className="text-2xl font-bold leading-tight">مشورے</h1>
              <p className="text-sm opacity-90">بچت کے نسخے اور دعائیں</p>
            </div>
          </div>
        </div>
      </header>

      <main className="container max-w-lg mx-auto py-6 px-4 space-y-6">
        {/* Duas Section */}
        <div className="bg-secondary rounded-xl p-5 shadow-card space-y-4">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <Heart className="w-5 h-5 text-destructive" />
            رزق کی دعائیں
          </h2>
          {duas.map((dua, i) => (
            <div key={i} className={`text-center ${i % 2 === 0 ? "text-lg font-bold leading-relaxed" : "text-sm text-muted-foreground pb-3 border-b border-border last:border-0"}`}>
              {dua}
            </div>
          ))}
        </div>

        {/* Tips */}
        <div className="space-y-3">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-accent" />
            بچت کے {tips.length} نسخے
          </h2>
          {tips.map((tip, i) => (
            <div key={i} className="bg-card rounded-xl p-4 shadow-card flex gap-4 items-start animate-fade-in" style={{ animationDelay: `${i * 50}ms` }}>
              <span className="text-3xl">{tip.icon}</span>
              <div className="flex-1">
                <h3 className="font-bold text-base">{tip.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mt-1">{tip.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Motivational */}
        <div className="bg-card rounded-xl p-5 shadow-card text-center space-y-3">
          <Shield className="w-10 h-10 text-primary mx-auto" />
          <p className="font-bold text-lg">رخسانہ پروین جی</p>
          <p className="text-muted-foreground">آپ اپنے گھر کی بہترین منتظم ہیں!</p>
          <div className="flex items-center justify-center gap-2 pt-2">
            <Coins className="w-5 h-5 text-accent" />
            <p className="text-sm text-muted-foreground">بچت آج سے شروع کریں، کل آسان ہو گا</p>
          </div>
        </div>
      </main>

      <footer className="text-center py-6 text-muted-foreground text-sm pb-24">
        <p>🇵🇰 آپ کے بیٹے <span className="font-bold text-primary">ارسلان آصف</span> کا تحفہ ❤️</p>
      </footer>

      <BottomNav />
    </div>
  );
};

export default Tips;
