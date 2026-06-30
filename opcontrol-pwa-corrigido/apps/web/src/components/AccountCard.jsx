
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link2, Key, Globe, Trash2 } from 'lucide-react';

const AccountCard = ({ account, onDelete }) => {
  return (
    <Card className="transition-all duration-200 hover:shadow-md">
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 space-y-2">
            {account.link_criacao && (
              <div className="flex items-center gap-2">
                <Link2 className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                <a
                  href={account.link_criacao}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-primary hover:underline truncate"
                >
                  {account.link_criacao}
                </a>
              </div>
            )}
            {account.chave_pix && (
              <div className="flex items-center gap-2">
                <Key className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                <span className="text-sm font-mono">{account.chave_pix}</span>
              </div>
            )}
            {account.site_utilizado && (
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                <span className="text-sm">{account.site_utilizado}</span>
              </div>
            )}
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onDelete(account.id)}
            className="text-destructive hover:bg-destructive/10 transition-all duration-200"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default AccountCard;
