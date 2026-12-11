import {
  Shield,
  Heart,
  BookOpen,
  MessageSquare,
  Scale,
  Gamepad2,
} from "lucide-react";

const getModuleIcon = (slugOrIcon, size = 24, color = "currentColor", className = "") => {
  const key = String(slugOrIcon || "").toLowerCase().trim();
  if (key.includes("safety") || key.includes("shield") || key.includes("identity") || key.includes("protection")) {
    return <Shield size={size} color={color} className={className} />;
  }
  if (key.includes("life") || key.includes("heart") || key.includes("wellbeing") || key.includes("health") || key.includes("survival")) {
    return <Heart size={size} color={color} className={className} />;
  }
  if (key.includes("learning") || key.includes("book") || key.includes("growth") || key.includes("education") || key.includes("development")) {
    return <BookOpen size={size} color={color} className={className} />;
  }
  if (key.includes("voice") || key.includes("freedom") || key.includes("expression") || key.includes("participation") || key.includes("message")) {
    return <MessageSquare size={size} color={color} className={className} />;
  }
  if (key.includes("family") || key.includes("equality") || key.includes("inclusion") || key.includes("scale") || key.includes("justice")) {
    return <Scale size={size} color={color} className={className} />;
  }
  if (key.includes("play") || key.includes("privacy") || key.includes("game")) {
    return <Gamepad2 size={size} color={color} className={className} />;
  }
  return <BookOpen size={size} color={color} className={className} />;
};

export const ModuleIcon = ({ slug, icon, size = 24, color = "currentColor", className = "" }) => {
  return getModuleIcon(slug || icon, size, color, className);
};

export default ModuleIcon;
