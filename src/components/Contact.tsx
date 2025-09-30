import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            <span className="text-accent">無料相談</span>・お見積もり
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            冷凍食品ビジネスに関するご相談やお見積もりは無料です<br />
            まずはお気軽にお問い合わせください
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <Card className="shadow-medium border-border">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-foreground mb-6">お問い合わせフォーム</h3>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">
                      会社名 <span className="text-accent">*</span>
                    </label>
                    <Input placeholder="株式会社○○" className="border-border" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">
                      お名前 <span className="text-accent">*</span>
                    </label>
                    <Input placeholder="山田 太郎" className="border-border" />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">
                      メールアドレス <span className="text-accent">*</span>
                    </label>
                    <Input type="email" placeholder="example@company.com" className="border-border" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">
                      電話番号
                    </label>
                    <Input type="tel" placeholder="03-1234-5678" className="border-border" />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    対象商品 <span className="text-accent">*</span>
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {['おせち', 'お弁当', '生肉'].map((product) => (
                      <label key={product} className="flex items-center space-x-2 cursor-pointer">
                        <input type="checkbox" className="text-accent rounded" />
                        <span className="text-foreground">{product}</span>
                      </label>
                    ))}
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    月間予想数量
                  </label>
                  <Input placeholder="例：1,000食/月" className="border-border" />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    ご相談内容 <span className="text-accent">*</span>
                  </label>
                  <Textarea 
                    placeholder="具体的なご要望や現在の課題などをお聞かせください"
                    className="border-border min-h-[120px]"
                  />
                </div>
                
                <Button variant="cta" size="lg" className="w-full">
                  無料相談を申し込む
                </Button>
                
                <p className="text-sm text-muted-foreground text-center">
                  ※通常24時間以内にご返信いたします
                </p>
              </form>
            </CardContent>
          </Card>
          
          {/* Contact Information */}
          <div className="space-y-8">
            <Card className="bg-surface-light border-border">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-foreground mb-6">お電話でのお問い合わせ</h3>
                <div className="space-y-4">
                  <div className="text-center p-6 bg-gradient-accent rounded-lg">
                    <div className="text-3xl font-bold text-accent-foreground mb-2">
                      0120-XXX-XXX
                    </div>
                    <div className="text-accent-foreground">平日 9:00〜18:00</div>
                  </div>
                  <div className="text-center text-muted-foreground text-sm">
                    土日祝日および夜間はメールでお問い合わせください
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-border">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-foreground mb-6">よくあるご質問</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Q. 最小ロットはありますか？</h4>
                    <p className="text-sm text-muted-foreground">
                      商品により異なりますが、小ロットからも対応可能です。まずはご相談ください。
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Q. 見積もりに費用はかかりますか？</h4>
                    <p className="text-sm text-muted-foreground">
                      お見積もりは無料です。詳細な仕様をお聞かせいただければ正確な見積もりを提供します。
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Q. 全国配送は可能ですか？</h4>
                    <p className="text-sm text-muted-foreground">
                      はい、冷凍チェーンを維持した全国配送ネットワークを完備しております。
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <div className="bg-brand-navy text-white rounded-lg p-8">
              <h3 className="text-xl font-bold mb-4">🎯 今すぐ始めませんか？</h3>
              <p className="mb-6">
                冷凍食品市場は成長を続けています。競合に差をつけるため、今すぐプロフェッショナルなサポートを始めましょう。
              </p>
              <Button variant="hero" className="w-full">
                今すぐ無料相談する
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;