import { useState, useEffect } from "react";

const SplashScreen = ({ onComplete }: { onComplete: () => void }) => {
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setFadeOut(true), 2500);
    const t2 = setTimeout(onComplete, 3200);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center gradient-header transition-opacity duration-700 ${fadeOut ? "opacity-0" : "opacity-100"}`}
    >
      <div className="text-center text-primary-foreground space-y-6 px-8 animate-fade-in">
        <div className="text-6xl">🌸</div>
        <h1 className="text-3xl font-bold leading-relaxed">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</h1>
        <div className="space-y-2">
          <p className="text-2xl font-bold">رخسانہ پروین</p>
          <p className="text-lg opacity-90">آپ کے لیے خاص طور پر بنایا گیا</p>
        </div>
        <div className="pt-4 space-y-1">
          <p className="text-base opacity-80">🎁 آپ کے بیٹے</p>
          <p className="text-xl font-bold">ارسلان آصف</p>
          <p className="text-base opacity-80">کا تحفہ ❤️</p>
        </div>
        <p className="text-sm opacity-70 pt-4">اللّٰه آپ کو ہمیشہ خوش رکھے 🤲</p>
      </div>
    </div>
  );
};

export default SplashScreen;
