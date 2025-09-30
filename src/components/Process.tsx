const Process = () => {
  const steps = [
    {
      step: "01",
      title: "ヒアリング・企画",
      description: "お客様のご要望やターゲット市場を詳しくお聞きし、最適な商品企画をご提案",
      duration: "1-2週間",
      deliverables: ["市場調査レポート", "商品企画書", "コスト試算"]
    },
    {
      step: "02", 
      title: "レシピ開発・試作",
      description: "専門の料理人とエンジニアが協力して、美味しさと製造効率を両立したレシピを開発",
      duration: "2-4週間",
      deliverables: ["レシピ確定", "試作品提供", "栄養成分表"]
    },
    {
      step: "03",
      title: "製造・品質管理",
      description: "最新設備を使用して大量生産を開始。徹底した品質管理のもと製造を実施",
      duration: "1-3日",
      deliverables: ["製造完了品", "品質検査書", "製造記録"]
    },
    {
      step: "04",
      title: "冷凍・梱包",
      description: "急速冷凍技術で品質を保持し、ブランドイメージに合わせた梱包を実施",
      duration: "1日",
      deliverables: ["冷凍完了品", "梱包完了品", "出荷準備"]
    },
    {
      step: "05",
      title: "在庫管理・配送",
      description: "温度管理された倉庫で保管し、ご注文に応じて全国へ迅速配送",
      duration: "随時",
      deliverables: ["在庫管理", "配送手配", "追跡情報"]
    },
    {
      step: "06",
      title: "販売支援・アフターサポート",
      description: "ECサイト運営や販売戦略の立案など、売上向上のための継続的なサポート",
      duration: "継続",
      deliverables: ["売上レポート", "改善提案", "継続サポート"]
    }
  ];

  return (
    <section id="process" className="py-20 bg-gradient-section">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            <span className="text-accent">サービス</span>フロー
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            お客様のご要望から商品完成・販売まで<br />
            6つのステップで確実にプロジェクトを進行します
          </p>
        </div>
        
        <div className="relative">
          {/* Progress Line */}
          <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-border"></div>
          
          <div className="space-y-12">
            {steps.map((step, index) => (
              <div key={index} className={`flex flex-col lg:flex-row items-center gap-8 ${
                index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
              }`}>
                {/* Content */}
                <div className="flex-1 lg:max-w-md">
                  <div className={`bg-card rounded-lg p-8 shadow-medium border border-border ${
                    index % 2 === 0 ? 'lg:text-right' : 'lg:text-left'
                  }`}>
                    <div className="mb-4">
                      <span className="text-5xl font-bold text-accent">{step.step}</span>
                    </div>
                    <h3 className="text-2xl font-bold text-foreground mb-4">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      {step.description}
                    </p>
                    
                    <div className="space-y-4">
                      <div>
                        <div className="text-sm font-semibold text-accent mb-1">期間目安</div>
                        <div className="text-foreground">{step.duration}</div>
                      </div>
                      
                      <div>
                        <div className="text-sm font-semibold text-accent mb-2">成果物</div>
                        <div className="space-y-1">
                          {step.deliverables.map((deliverable, deliverableIndex) => (
                            <div key={deliverableIndex} className="flex items-center text-sm text-muted-foreground">
                              <div className="w-2 h-2 bg-accent rounded-full mr-3"></div>
                              {deliverable}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Step Circle */}
                <div className="relative">
                  <div className="w-16 h-16 bg-gradient-accent rounded-full flex items-center justify-center shadow-medium border-4 border-background">
                    <span className="text-accent-foreground font-bold text-lg">{index + 1}</span>
                  </div>
                </div>
                
                {/* Spacer for alignment */}
                <div className="flex-1 lg:max-w-md hidden lg:block"></div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="text-center mt-16">
          <div className="bg-surface-warm rounded-lg p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              プロジェクト期間の目安
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-accent mb-2">4-8週間</div>
                <div className="text-muted-foreground">開発〜試作完了</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent mb-2">1-2週間</div>
                <div className="text-muted-foreground">量産開始準備</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent mb-2">随時対応</div>
                <div className="text-muted-foreground">継続サポート</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;