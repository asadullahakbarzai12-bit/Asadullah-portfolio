import {
  Code2, Briefcase, GraduationCap, Wrench, MapPin,
  Layout, Code, Palette, FileCode, Grid3x3, Wind, Atom, Triangle,
  Server, Gem, Hexagon, Box, Database, GitBranch, Github, PenTool,
  Globe, Monitor, AppWindow, Smartphone,
  Facebook, Instagram, Linkedin, Youtube, MessageCircle, Twitter, Send, Link, Info,
} from 'lucide-react';
import type { ComponentType } from 'react';

type IconComponent = ComponentType<{ className?: string }>;

const iconMap: Record<string, IconComponent> = {
  Code2, Briefcase, GraduationCap, Wrench, MapPin,
  Layout, Code, Palette, FileCode, Grid3x3, Wind, Atom, Triangle,
  Server, Gem, Hexagon, Box, Database, GitBranch, Github, PenTool,
  Globe, Monitor, AppWindow, Smartphone,
  Facebook, Instagram, Linkedin, Youtube, MessageCircle, Twitter, Send, Link, Info,
};

export function getIcon(name: string): IconComponent {
  return iconMap[name] ?? Link;
}
