import {
  Zap, Shield, BarChart3, GitBranch, Lock, Globe,
  Star, Rocket, Heart, Brain, Target, Layers,
  LucideProps
} from "lucide-react";

const iconMap: Record<string, React.ComponentType<LucideProps>> = {
  Zap, Shield, BarChart3, GitBranch, Lock, Globe,
  Star, Rocket, Heart, Brain, Target, Layers,
};

interface DynamicIconProps extends LucideProps {
  name: string;
}

export function DynamicIcon({ name, ...props }: DynamicIconProps) {
  const Icon = iconMap[name] ?? Zap;
  return <Icon {...props} />;
}
