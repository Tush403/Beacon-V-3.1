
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
import { Rocket, Sparkles, Wrench, Calculator, PackageCheck, TrendingUp, BrainCircuit } from 'lucide-react';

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
            What's New in Beacon V 3.1
          </DialogTitle>
          <DialogDescription className="pt-1">
            Discover the latest enhancements designed to provide more accurate and transparent insights.
          </DialogDescription>
        </DialogHeader>

        <ScrollArea className="flex-grow overflow-y-auto px-6 py-4">
          <div className="space-y-6">

            <section>
              <h3 className="flex items-center text-lg font-semibold text-primary mb-3">
                <Rocket className="h-5 w-5 mr-2 text-accent" />
                Smarter, More Transparent AI
              </h3>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li className="flex items-start">
                  <Calculator className="h-4 w-4 mr-2.5 mt-1 shrink-0 text-primary" />
                  <span><span className="font-medium text-foreground">Formula-Driven Effort Estimation:</span> The AI Effort Estimator is no longer a black box. It now uses a transparent, formula-based approach for all calculations, providing realistic and predictable results. The pop-up dialog has also been improved to dynamically resize.</span>
                </li>
                 <li className="flex items-start">
                  <BrainCircuit className="h-4 w-4 mr-2.5 mt-1 shrink-0 text-primary" />
                   <span><span className="font-medium text-foreground">Consistent AI Logic:</span> We've removed all hardcoded logic for specific tools like Functionize, ensuring every estimation is consistently processed by our improved AI for trustworthy results across the board.</span>
                </li>
              </ul>
            </section>
            
            <Separator />
            
            <section>
              <h3 className="flex items-center text-lg font-semibold text-primary mb-3">
                <Sparkles className="h-5 w-5 mr-2 text-accent" />
                Enhanced Analytics & UX
              </h3>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li className="flex items-start">
                  <TrendingUp className="h-4 w-4 mr-2.5 mt-1 shrink-0 text-primary" />
                  <span><span className="font-medium text-foreground">Reliable ROI Projections:</span> We've significantly improved the reliability of the ROI Projection Chart. It now displays meaningful default data on load and accurately visualizes AI-generated projections.</span>
                </li>
                <li className="flex items-start">
                  <Wrench className="h-4 w-4 mr-2.5 mt-1 shrink-0 text-primary" />
                  <span><span className="font-medium text-foreground">General Bug Fixes:</span> Squashed several bugs related to chart rendering and data consistency to provide a smoother user experience.</span>
                </li>
              </ul>
            </section>
            
          </div>
        </ScrollArea>

        <DialogFooter className="p-6 pt-4 border-t flex flex-col items-center gap-3">
          <p className="text-xs text-muted-foreground">Beacon V 3.1 - Powered by Firebase Studio</p>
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
