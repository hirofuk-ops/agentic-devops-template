import { ShoppingCart, List } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'

interface NavigationProps {
  currentView: string
  onNavigate: (view: string) => void
  cartItemCount: number
}

export function Navigation({ currentView, onNavigate, cartItemCount }: NavigationProps) {
  return (
    <nav className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-6 lg:px-12 py-4">
        <div className="flex items-center justify-between">
          <button 
            onClick={() => onNavigate('home')}
            className="text-2xl font-bold tracking-tight hover:text-primary transition-colors"
          >
            NEXUS
          </button>

          <div className="hidden md:flex items-center gap-6">
            <Button
              variant={currentView === 'home' ? 'default' : 'ghost'}
              onClick={() => onNavigate('home')}
              className="glow-on-hover"
            >
              Products
            </Button>
            <Button
              variant={currentView === 'about' ? 'default' : 'ghost'}
              onClick={() => onNavigate('about')}
            >
              About Us
            </Button>
            <Button
              variant={currentView === 'admin' ? 'default' : 'ghost'}
              onClick={() => onNavigate('admin')}
            >
              Admin
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => onNavigate('cart')}
              className="relative glow-on-hover"
            >
              <ShoppingCart size={20} />
              {cartItemCount > 0 && (
                <Badge className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 bg-accent text-accent-foreground">
                  {cartItemCount}
                </Badge>
              )}
            </Button>
          </div>

          <Sheet>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="outline" size="icon">
                <List size={24} />
              </Button>
            </SheetTrigger>
            <SheetContent>
              <div className="flex flex-col gap-4 mt-8">
                <Button
                  variant={currentView === 'home' ? 'default' : 'ghost'}
                  onClick={() => onNavigate('home')}
                  className="justify-start"
                >
                  Products
                </Button>
                <Button
                  variant={currentView === 'about' ? 'default' : 'ghost'}
                  onClick={() => onNavigate('about')}
                  className="justify-start"
                >
                  About Us
                </Button>
                <Button
                  variant={currentView === 'admin' ? 'default' : 'ghost'}
                  onClick={() => onNavigate('admin')}
                  className="justify-start"
                >
                  Admin
                </Button>
                <Button
                  variant="outline"
                  onClick={() => onNavigate('cart')}
                  className="justify-start relative"
                >
                  <ShoppingCart size={20} className="mr-2" />
                  Cart
                  {cartItemCount > 0 && (
                    <Badge className="ml-2 bg-accent text-accent-foreground">
                      {cartItemCount}
                    </Badge>
                  )}
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  )
}
