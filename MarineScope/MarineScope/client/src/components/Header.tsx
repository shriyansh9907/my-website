import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Waves, Menu, Sun, Moon } from "lucide-react";
import { useState, useEffect } from "react";

interface HeaderProps {
  onToggleTheme?: () => void;
  isDark?: boolean;
}

export default function Header({ onToggleTheme, isDark }: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Search triggered:", searchQuery);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-primary rounded-lg">
                <Waves className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-foreground">Marinescope</h1>
                <p className="text-xs text-muted-foreground hidden sm:block">Marine Data Platform</p>
              </div>
            </div>
          </div>

          {/* Navigation - Desktop */}
          <nav className="hidden md:flex items-center space-x-8">
            <Button variant="ghost" className="text-foreground hover-elevate" data-testid="nav-data">
              Data Sources
            </Button>
            <Button variant="ghost" className="text-foreground hover-elevate" data-testid="nav-analytics">
              Analytics
            </Button>
            <Button variant="ghost" className="text-foreground hover-elevate" data-testid="nav-insights">
              Insights
            </Button>
            <Button variant="ghost" className="text-foreground hover-elevate" data-testid="nav-export">
              Export
            </Button>
          </nav>

          {/* Search & Actions */}
          <div className="flex items-center space-x-4">
            {/* Search Bar */}
            <form onSubmit={handleSearch} className="hidden sm:flex items-center space-x-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search marine data..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 w-64 bg-background"
                  data-testid="input-search"
                />
              </div>
            </form>

            {/* Theme Toggle */}
            <Button
              variant="ghost"
              size="icon"
              onClick={onToggleTheme}
              className="hover-elevate"
              data-testid="button-theme-toggle"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden hover-elevate"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              data-testid="button-mobile-menu"
            >
              <Menu className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t py-4">
            <nav className="flex flex-col space-y-2">
              <Button variant="ghost" className="justify-start hover-elevate" data-testid="nav-mobile-data">
                Data Sources
              </Button>
              <Button variant="ghost" className="justify-start hover-elevate" data-testid="nav-mobile-analytics">
                Analytics
              </Button>
              <Button variant="ghost" className="justify-start hover-elevate" data-testid="nav-mobile-insights">
                Insights
              </Button>
              <Button variant="ghost" className="justify-start hover-elevate" data-testid="nav-mobile-export">
                Export
              </Button>
              {/* Mobile Search */}
              <form onSubmit={handleSearch} className="pt-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="search"
                    placeholder="Search marine data..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                    data-testid="input-search-mobile"
                  />
                </div>
              </form>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}