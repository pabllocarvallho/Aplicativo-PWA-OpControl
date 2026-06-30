
import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext.jsx';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { BarChart3, LogOut, Menu, UserCircle } from 'lucide-react';

const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout, isAuthenticated, currentUser } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
    setIsMobileMenuOpen(false);
  };

  const navLinks = [
    { path: '/', label: 'Dashboard' },
    { path: '/nova-operacao', label: 'Nova Operação' },
    { path: '/historico', label: 'Histórico' },
    { path: '/relatorio', label: 'Relatório' }
  ];

  return (
    <header className="bg-card border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold tracking-tight">OpControl</span>
          </Link>

          {isAuthenticated ? (
            <>
              {/* Desktop Nav */}
              <nav className="hidden md:flex items-center gap-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      location.pathname === link.path
                        ? 'bg-primary/10 text-primary'
                        : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
                
                <div className="w-px h-6 bg-border mx-2"></div>
                
                <div className="flex items-center gap-3 pl-2">
                  <span className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                    <UserCircle className="w-4 h-4" />
                    {currentUser?.name || currentUser?.email}
                  </span>
                  <Button
                    onClick={handleLogout}
                    variant="ghost"
                    size="sm"
                    className="gap-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                  >
                    <LogOut className="w-4 h-4" />
                    Sair
                  </Button>
                </div>
              </nav>

              {/* Mobile Nav */}
              <div className="md:hidden flex items-center">
                <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
                  <SheetTrigger asChild>
                    <Button variant="ghost" size="icon" className="w-12 h-12">
                      <Menu className="w-6 h-6" />
                      <span className="sr-only">Abrir menu</span>
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                    <SheetHeader className="mb-6">
                      <SheetTitle className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                          <BarChart3 className="w-5 h-5 text-primary-foreground" />
                        </div>
                        OpControl
                      </SheetTitle>
                    </SheetHeader>
                    
                    <div className="flex flex-col gap-2">
                      <div className="px-4 py-3 mb-4 bg-muted/50 rounded-xl flex items-center gap-3">
                        <UserCircle className="w-8 h-8 text-muted-foreground" />
                        <div className="flex flex-col">
                          <span className="text-sm font-medium">{currentUser?.name || 'Usuário'}</span>
                          <span className="text-xs text-muted-foreground truncate max-w-[200px]">{currentUser?.email}</span>
                        </div>
                      </div>

                      {navLinks.map((link) => (
                        <Link
                          key={link.path}
                          to={link.path}
                          onClick={() => setIsMobileMenuOpen(false)}
                          className={`flex items-center px-4 py-3 rounded-xl text-base font-medium transition-all ${
                            location.pathname === link.path
                              ? 'bg-primary/10 text-primary'
                              : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                          }`}
                        >
                          {link.label}
                        </Link>
                      ))}
                      
                      <div className="mt-auto pt-6 border-t border-border">
                        <Button
                          onClick={handleLogout}
                          variant="ghost"
                          className="w-full justify-start gap-3 text-muted-foreground hover:text-destructive hover:bg-destructive/10 h-12"
                        >
                          <LogOut className="w-5 h-5" />
                          Sair
                        </Button>
                      </div>
                    </div>
                  </SheetContent>
                </Sheet>
              </div>
            </>
          ) : (
            <div className="flex items-center gap-4">
              <Link to="/login" className="text-sm font-medium hover:text-primary transition-colors">
                Entrar
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
