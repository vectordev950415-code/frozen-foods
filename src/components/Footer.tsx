const Footer = () => {
  return (
    <footer className="bg-brand-navy text-white py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-10 h-10 bg-gradient-accent rounded-md flex items-center justify-center">
                <span className="text-accent-foreground font-bold">CK</span>
              </div>
              <span className="text-2xl font-bold">セントラルキッチン</span>
            </div>
            <p className="text-white/80 mb-6 leading-relaxed">
              冷凍食品の製造から販売まで、フルパッケージでサポートする
              プロフェッショナルサービスです。おせち、お弁当、生肉の
              製造・梱包・発送・通販支援まで、ワンストップで承ります。
            </p>
            <div className="space-y-2 text-white/80">
              <div>📧 info@central-kitchen.jp</div>
              <div>📞 0120-XXX-XXX（平日 9:00〜18:00）</div>
              <div>📍 〒000-0000 東京都○○区○○町1-2-3</div>
            </div>
          </div>
          
          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-4">サービス</h3>
            <ul className="space-y-2 text-white/80">
              <li><a href="#" className="hover:text-accent transition-smooth">商品企画・開発</a></li>
              <li><a href="#" className="hover:text-accent transition-smooth">製造・加工</a></li>
              <li><a href="#" className="hover:text-accent transition-smooth">冷凍・梱包</a></li>
              <li><a href="#" className="hover:text-accent transition-smooth">在庫管理</a></li>
              <li><a href="#" className="hover:text-accent transition-smooth">配送・物流</a></li>
              <li><a href="#" className="hover:text-accent transition-smooth">通販支援</a></li>
            </ul>
          </div>
          
          {/* Products */}
          <div>
            <h3 className="text-lg font-bold mb-4">対応商品</h3>
            <ul className="space-y-2 text-white/80">
              <li><a href="#" className="hover:text-accent transition-smooth">おせち料理</a></li>
              <li><a href="#" className="hover:text-accent transition-smooth">お弁当</a></li>
              <li><a href="#" className="hover:text-accent transition-smooth">生肉・精肉</a></li>
            </ul>
            
            <h3 className="text-lg font-bold mb-4 mt-8">企業情報</h3>
            <ul className="space-y-2 text-white/80">
              <li><a href="#" className="hover:text-accent transition-smooth">会社概要</a></li>
              <li><a href="#" className="hover:text-accent transition-smooth">プライバシーポリシー</a></li>
              <li><a href="#" className="hover:text-accent transition-smooth">利用規約</a></li>
            </ul>
          </div>
        </div>
        
        {/* Awards/Certifications */}
        <div className="border-t border-white/20 pt-8 mb-8">
          <h3 className="text-lg font-bold mb-4">認証・実績</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="bg-white/10 rounded-lg p-4">
              <div className="text-2xl mb-2">🏆</div>
              <div className="text-sm text-white/80">ISO 22000認証</div>
            </div>
            <div className="bg-white/10 rounded-lg p-4">
              <div className="text-2xl mb-2">✅</div>
              <div className="text-sm text-white/80">HACCP対応</div>
            </div>
            <div className="bg-white/10 rounded-lg p-4">
              <div className="text-2xl mb-2">📊</div>
              <div className="text-sm text-white/80">年間100万食製造</div>
            </div>
            <div className="bg-white/10 rounded-lg p-4">
              <div className="text-2xl mb-2">🚚</div>
              <div className="text-sm text-white/80">全国配送対応</div>
            </div>
          </div>
        </div>
        
        {/* Bottom */}
        <div className="border-t border-white/20 pt-8 text-center text-white/60">
          <p>&copy; 2024 セントラルキッチン. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;