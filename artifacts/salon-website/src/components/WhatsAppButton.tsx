import React from "react";
import { Button } from "@/components/ui/button";
import { WHATSAPP_LINK } from "@/lib/utils";
import { MessageCircle } from "lucide-react";

interface WhatsAppButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "secondary";
  size?: "default" | "sm" | "lg";
  text?: string;
  showIcon?: boolean;
}

export function WhatsAppButton({ 
  variant = "default", 
  size = "default", 
  text = "Book Now", 
  showIcon = true,
  className,
  ...props 
}: WhatsAppButtonProps) {
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    window.open(WHATSAPP_LINK, "_blank", "noopener,noreferrer");
    if (props.onClick) {
      props.onClick(e);
    }
  };

  return (
    <Button 
      variant={variant} 
      size={size} 
      onClick={handleClick} 
      className={className}
      {...props}
    >
      {showIcon && <MessageCircle className="mr-2 h-4 w-4" />}
      {text}
    </Button>
  );
}
