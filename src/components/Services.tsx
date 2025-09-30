import { Card, CardContent } from "@/components/ui/card";

const Services = () => {
  const services = [
    {
      title: "商品企画・開発",
      description: "市場ニーズに基づいた商品企画から、レシピ開発、試作まで専門チームがサポート",
      icon: "🎯",
      features: ["市場調査", "レシピ開発", "試作・テスト", "栄養成分分析"]
    },
    {
      title: "製造・加工",
      description: "最新設備を完備したセントラルキッチンで、大量生産から小ロット対応まで",
      icon: "🏭",
      features: ["大量生産対応", "品質管理", "衛生管理", "小ロット対応"]
    },
    {
      title: "冷凍・梱包",
      description: "急速冷凍技術により品質を保持し、商品特性に応じた最適な梱包を実施",
      icon: "❄️",
      features: ["急速冷凍", "品質保持", "個別包装", "ブランド梱包"]
    },
    {
      title: "在庫管理",
      description: "温度管理された冷凍倉庫で適切に保管し、リアルタイムで在庫状況を管理",
      icon: "📦",
      features: ["冷凍倉庫", "在庫管理", "温度監視", "品質維持"]
    },
    {
      title: "配送・物流",
      description: "全国配送ネットワークで、冷凍チェーンを維持しながら迅速にお届け",
      icon: "🚛",
      features: ["全国配送", "冷凍輸送", "時間指定", "追跡サービス"]
    },
    {
      title: "通販支援",
      description: "ECサイト構築から運営、マーケティングまで売上アップをトータルサポート",
      icon: "💻",
      features: ["ECサイト構築", "決済システム", "マーケティング", "売上分析"]
    }
  ];

  return (
    <section id="services" className="py-20 bg-gradient-section">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            <span className="text-accent">フルパッケージ</span>サービス
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            商品企画から販売まで、冷凍食品ビジネスに必要な全ての工程を<br />
            ワンストップでサポートいたします
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="group hover:shadow-medium transition-spring bg-card border-border">
              <CardContent className="p-8">
                <div className="text-5xl mb-4">{service.icon}</div>
                <h3 className="text-2xl font-bold text-foreground mb-4 group-hover:text-accent transition-smooth">
                  {service.title}
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {service.description}
                </p>
                <div className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center text-sm text-muted-foreground">
                      <div className="w-2 h-2 bg-accent rounded-full mr-3"></div>
                      {feature}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;