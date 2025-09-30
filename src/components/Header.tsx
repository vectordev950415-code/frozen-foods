import { Button } from "@/components/ui/button";

const Header = () => {
  return (
    <header className="fixed top-0 w-full bg-background/95 backdrop-blur-sm border-b border-border z-50">
      <nav className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-accent rounded-md flex items-center justify-center">
            <span className="text-accent-foreground font-bold text-sm">CK</span>
          </div>
          <span className="text-xl font-bold text-foreground">セントラルキッチン</span>
        </div>
        
        <div className="hidden md:flex items-center space-x-8">
          <a href="#services" className="text-foreground hover:text-accent transition-smooth">
            サービス
          </a>
          <a href="#products" className="text-foreground hover:text-accent transition-smooth">
            対応商品
          </a>
          <a href="#process" className="text-foreground hover:text-accent transition-smooth">
            フロー
          </a>
          <a href="#contact" className="text-foreground hover:text-accent transition-smooth">
            お問い合わせ
          </a>
        </div>
        
        <Button variant="cta" size="default">
          無料相談する
        </Button>
      </nav>
    </header>
  );
};

export default Header;