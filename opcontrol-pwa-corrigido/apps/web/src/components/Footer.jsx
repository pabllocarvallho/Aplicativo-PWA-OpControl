
import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-secondary text-secondary-foreground border-t border-border mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm">
            © {new Date().getFullYear()} OpControl. Todos os direitos reservados.
          </p>
          <div className="flex gap-6 text-sm">
            <span className="opacity-60">Política de Privacidade</span>
            <span className="opacity-60">Termos de Serviço</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
