
'use client';

import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Loader2, Search as SearchIcon, AlertCircle, Sparkles } from 'lucide-react';
import { getToolDetailsAction } from '@/app/actions';
import type { GetToolDetailsOutput, GetToolDetailsInput } from '@/types';
import { useToast } from '@/hooks/use-toast';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';
import { ScrollArea } from '@/components/ui/scroll-area';

interface ToolSearchDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

const DetailsSkeleton = () => (
    <div className="space-y-6 pt-4 animate-pulse">
      <Skeleton className="h-7 w-1/2" />
      <Skeleton className="h-4 w-full" />
      <Separator className="my-4" />
      <div className="space-y-6">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="space-y-2">
              <Skeleton className="h-5 w-1/3 mb-2" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
          </div>
        ))}
      </div>
    </div>
  );

export function ToolSearchDialog({ isOpen, onOpenChange }: ToolSearchDialogProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [toolDetails, setToolDetails] = useState<GetToolDetailsOutput | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const handleSearch = async () => {
    if (!searchTerm.trim()) {
      setError('Please enter a tool name to search.');
      setToolDetails(null);
      return;
    }
    setIsLoading(true);
    setError(null);
    setToolDetails(null);
    try {
      const input: GetToolDetailsInput = { toolName: searchTerm };
      const result = await getToolDetailsAction(input);
      
      if (result.toolName?.includes('(Error)')) {
          setError(result.overview);
          setToolDetails(null);
      } else {
          setToolDetails(result);
      }

    } catch (e: any) {
      const errorMessage = e.message || `Failed to get analysis for ${searchTerm}.`;
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCloseDialog = () => {
    onOpenChange(false);
    // Reset state when dialog is explicitly closed or onOpenChange(false) is called
    setTimeout(() => {
      setSearchTerm('');
      setToolDetails(null);
      setError(null);
      setIsLoading(false);
    }, 300); // Delay reset to allow fade-out animation
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleCloseDialog}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] flex flex-col p-0">
        <DialogHeader className="p-6 pb-4 border-b">
          <DialogTitle className="flex items-center gap-2 text-foreground">
            <SearchIcon className="h-6 w-6 text-foreground" />
            Search Tool Information
          </DialogTitle>
          <DialogDescription>
            Enter the name of a test automation tool to get AI-generated insights.
          </DialogDescription>
        </DialogHeader>
        
        <div className="flex-1 min-h-0 flex flex-col">
            <div className="px-6 pt-4 pb-2">
                <div className="flex gap-2">
                    <Input
                      placeholder="Enter tool name (e.g., Selenium, Cypress)"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      onKeyDown={(e) => { if (e.key === 'Enter' && !isLoading) handleSearch(); }}
                      disabled={isLoading}
                      aria-label="Tool name for search"
                    />
                    <Button onClick={handleSearch} disabled={isLoading || !searchTerm.trim()} className="bg-gradient-from hover:bg-gradient-from/90 text-primary-foreground px-3">
                      {isLoading ? <Loader2 className="h-4 w-4 animate-spin"/> : <SearchIcon className="h-4 w-4" />}
                      <span className="sr-only">Search</span>
                    </Button>
                </div>
            </div>
            
            <ScrollArea className="flex-grow overflow-y-auto px-6 py-4">
              
                {error && !isLoading && (
                  <div className="mt-4 p-3 bg-destructive/10 border border-destructive text-destructive rounded-md flex items-center gap-2 text-sm">
                    <AlertCircle className="h-5 w-5 shrink-0" />
                    <p>{error}</p>
                  </div>
                )}

                {isLoading && <DetailsSkeleton />}

                {toolDetails && !isLoading && (
                  <div className="mt-4 space-y-4">
                    <h3 className="text-xl font-semibold text-foreground flex items-center gap-2">
                      <Sparkles className="h-5 w-5 text-accent" />
                      Analysis for: <span className="text-accent">{toolDetails.toolName}</span>
                    </h3>
                    
                    <div>
                      <h4 className="font-semibold text-base text-primary mb-2">Overview</h4>
                      <p className="text-sm text-muted-foreground whitespace-pre-line">{toolDetails.overview}</p>
                    </div>

                    <Separator/>

                    <div className="space-y-6">
                        {toolDetails.details.map(detail => (
                            <div key={detail.criterionName}>
                                <h4 className="font-semibold text-base text-primary mb-2">{detail.criterionName}</h4>
                                <p className="text-sm text-muted-foreground whitespace-pre-line leading-relaxed">{detail.value}</p>
                            </div>
                        ))}
                    </div>
                  </div>
                )}
            </ScrollArea>
        </div>

      </DialogContent>
    </Dialog>
  );
}
