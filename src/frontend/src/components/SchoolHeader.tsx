export default function SchoolHeader() {
  return (
    <div className="bg-card border-b shadow-subtle">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-4">
        {/* Left emblem */}
        <div className="flex-shrink-0">
          <img
            src="/assets/images/education-logo.gif"
            alt="সবার জন্য শিক্ষা"
            className="w-16 h-16 object-contain"
          />
        </div>

        {/* School info */}
        <div className="flex-1 text-center">
          <h1 className="text-xl md:text-2xl font-display font-bold text-foreground leading-tight">
            বেগম নুর উন নাহার সরকারি প্রাথমিক বিদ্যালয়
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            ১৮৫ নং | স্থাপিত: ২০০২ ইং | পূর্ব পোলমগরা, মীরসরাই, চট্টগ্রাম
          </p>
        </div>

        {/* Right emblem */}
        <div className="flex-shrink-0">
          <img
            src="/assets/images/school-seal.jpg"
            alt="বেগম নুর উন নাহার সরকারি প্রাথমিক বিদ্যালয় সীল"
            className="w-16 h-16 object-contain rounded-full"
          />
        </div>
      </div>
    </div>
  );
}
