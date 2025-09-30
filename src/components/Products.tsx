import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import productsImage from "@/assets/products-showcase.jpg";

const Products = () => {
  const products = [
    {
      title: "おせち料理",
      description: "伝統的な日本のおせち料理を現代の技術で美味しく冷凍保存",
      features: [
        "伝統的な味を再現",
        "個別冷凍パック",
        "長期保存可能",
        "解凍後も品質維持"
      ],
      volume: "年間50万食対応可能",
      season: "10月〜12月がピーク"
    },
    {
      title: "お弁当",
      description: "栄養バランスを考慮した冷凍弁当の製造から配送まで",
      features: [
        "栄養バランス設計",
        "多様なメニュー",
        "個人・法人対応",
        "定期配送サービス"
      ],
      volume: "月間10万食製造実績",
      season: "通年安定供給"
    },
    {
      title: "生肉・精肉",
      description: "厳選された肉類の加工、真空パック、冷凍保存",
      features: [
        "厳選された原料",
        "真空パック技術",
        "部位別加工",
        "業務用・小売対応"
      ],
      volume: "月間5トンの処理能力",
      season: "通年対応・季節需要調整"
    }
  ];

  return (
    <section id="products" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            対応<span className="text-accent">商品カテゴリー</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            おせち、お弁当、生肉など、幅広い冷凍食品の製造に対応<br />
            それぞれの商品特性に最適化された製造・保存技術を提供
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <img 
              src={productsImage}
              alt="冷凍食品のショーケース - おせち、お弁当、生肉"
              className="rounded-lg shadow-medium w-full"
            />
          </div>
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-foreground">
              高品質な冷凍技術で<br />
              <span className="text-accent">美味しさを保持</span>
            </h3>
            <p className="text-lg text-muted-foreground leading-relaxed">
              最新の急速冷凍技術により、作りたての美味しさをそのまま冷凍保存。
              解凍後も食感や風味を損なうことなく、高品質な商品をお客様にお届けできます。
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-surface-light rounded-lg">
                <div className="text-2xl font-bold text-accent">-40°C</div>
                <div className="text-sm text-muted-foreground">急速冷凍温度</div>
              </div>
              <div className="text-center p-4 bg-surface-light rounded-lg">
                <div className="text-2xl font-bold text-accent">99.9%</div>
                <div className="text-sm text-muted-foreground">品質保持率</div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <Card key={index} className="group hover:shadow-strong transition-spring bg-card border-border">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-foreground mb-4 group-hover:text-accent transition-smooth">
                  {product.title}
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {product.description}
                </p>
                
                <div className="space-y-4 mb-6">
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">主な特徴</h4>
                    <div className="space-y-2">
                      {product.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center text-sm text-muted-foreground">
                          <div className="w-2 h-2 bg-accent rounded-full mr-3"></div>
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="pt-4 border-t border-border">
                    <div className="text-sm text-muted-foreground mb-1">製造能力</div>
                    <div className="font-semibold text-foreground">{product.volume}</div>
                  </div>
                  
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">対応時期</div>
                    <div className="font-semibold text-foreground">{product.season}</div>
                  </div>
                </div>
                
                <Button variant="navyOutline" className="w-full">
                  詳細を相談する
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;