import { createElement } from 'react';
import {
  IconAppWindow,
  IconAtom,
  IconBlocks,
  IconBook,
  IconBook2,
  IconBookmark,
  IconBox,
  IconBrain,
  IconBrowser,
  IconBuildingCommunity,
  IconCode,
  IconDeviceDesktop,
  IconDownload,
  IconFileText,
  IconHeart,
  IconHeartPlus,
  IconHelpCircle,
  IconLicense,
  IconPackage,
  IconPick,
  IconPlug,
  IconSearch,
  IconSlashes,
  IconSparkles,
  IconTerminal2,
  IconTextScan2,
  IconTools,
  IconTopologyStar,
  IconWallet,
  type TablerIcon,
} from '@tabler/icons-react';

// Keys are the icon names used by page frontmatter and folder metadata.
const icons: Record<string, TablerIcon> = {
  AppWindow: IconAppWindow,
  Atom: IconAtom,
  Blocks: IconBlocks,
  BookOpen: IconBook,
  BookText: IconBook2,
  Box: IconBox,
  Brain: IconBrain,
  BuildingComplex: IconBuildingCommunity,
  CircleQuestionMark: IconHelpCircle,
  Download: IconDownload,
  FileBox: IconPackage,
  FileText: IconFileText,
  Heart: IconHeart,
  HeartPlus: IconHeartPlus,
  Monitor: IconDeviceDesktop,
  Network: IconTopologyStar,
  PanelsTopLeft: IconBrowser,
  Pickaxe: IconPick,
  Plug: IconPlug,
  ScrollText: IconLicense,
  Search: IconSearch,
  Sparkles: IconSparkles,
  SquareBookmark: IconBookmark,
  SquareCode: IconCode,
  SquareDashedText: IconTextScan2,
  SquareSlash: IconSlashes,
  Terminal: IconTerminal2,
  ToolCase: IconTools,
  Wallet: IconWallet,
};

export function resolveDocsIcon(name: string | undefined) {
  if (!name) return;
  const Icon = Object.hasOwn(icons, name) ? icons[name] : undefined;
  if (!Icon) {
    console.warn(`Unknown documentation icon: ${name}`);
    return;
  }
  return createElement(Icon, { 'aria-hidden': true });
}
