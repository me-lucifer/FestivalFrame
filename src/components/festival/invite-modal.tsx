'use client';

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

type InviteModalProps = {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  friendName: string;
  onSendMessage: (message: string) => void;
};

const quickMessages = [
  "Meet me here!",
  "Come check this out!",
  "I'm here, where are you?",
  "Let's link up at this spot.",
];

export function InviteModal({ isOpen, onOpenChange, friendName, onSendMessage }: InviteModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Invite {friendName}</DialogTitle>
          <DialogDescription>
            Send a quick message to invite them to your location.
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-2 pt-4">
          {quickMessages.map((msg) => (
            <Button
              key={msg}
              variant="outline"
              className="justify-start text-left h-auto py-3"
              onClick={() => onSendMessage(msg)}
            >
              {msg}
            </Button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
