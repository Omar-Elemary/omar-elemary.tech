import {
  BarChart3,
  Bot,
  BrainCircuit,
  Code2,
  Container,
  Download,
  Layers,
  Satellite,
  Search,
  Server,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Workflow,
  Wrench,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

/** Maps the icon names used in content.ts to concrete components. */
const registry: Record<string, LucideIcon> = {
  BarChart3,
  Bot,
  BrainCircuit,
  Code2,
  Container,
  Download,
  Satellite,
  Search,
  Server,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Workflow,
  Wrench,
}

export function getIcon(name: string): LucideIcon {
  return registry[name] ?? Layers
}
