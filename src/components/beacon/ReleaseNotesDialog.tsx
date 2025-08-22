
'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Rocket, Sparkles, Wrench, Calculator, PackageCheck, TrendingUp, BrainCircuit, Waves, Star } from 'lucide-react';

interface ReleaseNotesDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onAcknowledge: () => void;
}

export function ReleaseNotesDialog({ isOpen, onOpenChange, onAcknowledge }: ReleaseNotesDialogProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] flex flex-col p-0">
        <DialogHeader className="p-6 pb-4 border-b">
          <DialogTitle className="flex items-center text-2xl">
            <PackageCheck className="h-7 w-7 mr-3 text-primary" />
            What's New in Beacon V 3.2
          </DialogTitle>
          <DialogDescription className="pt-1">
            Discover the latest enhancements designed to improve user experience and recommendation accuracy.
          </DialogDescription>
        </DialogHeader>

        <ScrollArea className="flex-grow overflow-y-auto px-6 py-4">
          <div className="space-y-6">

            <section>
              <h3 className="flex items-center text-lg font-semibold text-primary mb-3">
                <Sparkles className="h-5 w-5 mr-2 text-accent" />
                Enhanced User Experience & Visuals
              </h3>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li className="flex items-start">
                  <Waves className="h-4 w-4 mr-2.5 mt-1 shrink-0 text-primary" />
                  <span><span className="font-medium text-foreground">Seamless Smooth Scrolling:</span> Experience a fluid, modern interface with the integration of a professional smooth scrolling library, making navigation effortless and enjoyable.</span>
                </li>
                 <li className="flex items-start">
                  <TrendingUp className="h-4 w-4 mr-2.5 mt-1 shrink-0 text-primary" />
                   <span><span className="font-medium text-foreground">Dynamic Animated Background:</span> We've introduced a subtle, animated gradient background that responds to your scroll, adding a touch of elegance without distracting from the main content.</span>
                </li>
              </ul>
            </section>
            
            <Separator />
            
            <section>
              <h3 className="flex items-center text-lg font-semibold text-primary mb-3">
                <Star className="h-5 w-5 mr-2 text-accent" />
                Smarter Recommendations & Data
              </h3>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li className="flex items-start">
                  <Rocket className="h-4 w-4 mr-2.5 mt-1 shrink-0 text-primary" />
                  <span><span className="font-medium text-foreground">Accurate Desktop Tool Recommendations:</span> The AI now provides curated, highly relevant tool suggestions specifically for "Desktop Applications," ensuring you get expert advice every time.</span>
                </li>
                <li className="flex items-start">
                  <Wrench className="h-4 w-4 mr-2.5 mt-1 shrink-0 text-primary" />
                  <span><span className="font-medium text-foreground">Consistent Tool Naming:</span> We've cleaned up our tool database to remove duplicates and standardizing names (e.g., "Functionize"), ensuring data is consistent across all charts and tables.</span>
                </li>
              </ul>
            </section>

             <Separator />

             <section>
              <h3 className="flex items-center text-lg font-semibold text-primary mb-3">
                <span className="font-mono text-xs mr-2 p-1 bg-muted rounded">v3.1</span>
                Previous Updates
              </h3>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li className="flex items-start">
                  <Calculator className="h-4 w-4 mr-2.5 mt-1 shrink-0 text-primary" />
                  <span><span className="font-medium text-foreground">Formula-Driven Effort Estimation:</span> The AI Effort Estimator now uses a transparent, formula-based approach for realistic and predictable results.</span>
                </li>
                 <li className="flex items-start">
                  <BrainCircuit className="h-4 w-4 mr-2.5 mt-1 shrink-0 text-primary" />
                   <span><span className="font-medium text-foreground">Consistent AI Logic:</span> Removed all hardcoded logic for specific tools, ensuring every estimation is processed by our improved AI for trustworthy results.</span>
                </li>
              </ul>
            </section>
            
          </div>
        </ScrollArea>

        <DialogFooter className="p-6 pt-4 border-t flex flex-col items-center gap-3">
          <p className="text-xs text-muted-foreground">Beacon V 3.2 - Powered by Firebase Studio</p>
          <div className="flex flex-row gap-2">
            <DialogClose asChild>
              <Button variant="outline">Close</Button>
            </DialogClose>
            <Button onClick={onAcknowledge} className="bg-gradient-from hover:bg-gradient-from/90 text-primary-foreground">
              Acknowledge & Continue
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
