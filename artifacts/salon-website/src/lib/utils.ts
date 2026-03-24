import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const WHATSAPP_LINK = "https://wa.me/919829559515?text=Hi!%20I'd%20like%20to%20book%20an%20appointment%20at%20Noi%20Tre%20Salon";
