// Fumadocs UI imports these glyphs directly; its page-tree resolver only covers content.
import {
  IconAlertCircle,
  IconAlertTriangle,
  IconAlignLeft,
  IconArrowLeft,
  IconArrowRight,
  IconArrowUpRight,
  IconBulb,
  IconCast,
  IconCheck,
  IconChevronDown,
  IconChevronLeft,
  IconChevronRight,
  IconCircleCheck,
  IconCircleX,
  IconClipboard,
  IconCopy,
  IconCopyCheck,
  IconDeviceDesktop,
  IconDots,
  IconEdit,
  IconExternalLink,
  IconFile,
  IconFolder,
  IconFolderOpen,
  IconGitFork,
  IconHash,
  IconHome,
  IconInfoCircle,
  IconLanguage,
  IconLayoutSidebar,
  IconLink,
  IconMessageCircle,
  IconMoon,
  IconSearch,
  IconSelector,
  IconStar,
  IconSun,
  IconSunMoon,
  IconX,
  type IconProps,
  type TablerIcon,
} from '@tabler/icons-react';

function glyph(Icon: TablerIcon) {
  return function FumadocsGlyph(props: IconProps) {
    const decorative =
      !props['aria-label'] &&
      !props['aria-labelledby'] &&
      !props.title &&
      !props.role;
    return <Icon aria-hidden={decorative || undefined} {...props} />;
  };
}

export const CircleAlert = glyph(IconAlertCircle);
export const TriangleAlert = glyph(IconAlertTriangle);
export const Text = glyph(IconAlignLeft);
export const ArrowLeftIcon = glyph(IconArrowLeft);
export const ArrowRightIcon = glyph(IconArrowRight);
export const ArrowUpRightIcon = glyph(IconArrowUpRight);
export const Lightbulb = glyph(IconBulb);
export const Airplay = glyph(IconCast);
export const Check = glyph(IconCheck);
export const ChevronDown = glyph(IconChevronDown);
export const ChevronLeft = glyph(IconChevronLeft);
export const ChevronRight = glyph(IconChevronRight);
export const CircleCheck = glyph(IconCircleCheck);
export const CircleX = glyph(IconCircleX);
export const Clipboard = glyph(IconClipboard);
export const Copy = glyph(IconCopy);
export const CopyCheckIcon = glyph(IconCopyCheck);
export const MonitorIcon = glyph(IconDeviceDesktop);
export const EllipsisIcon = glyph(IconDots);
export const Edit = glyph(IconEdit);
export const ExternalLink = glyph(IconExternalLink);
export const FileIcon = glyph(IconFile);
export const FolderIcon = glyph(IconFolder);
export const FolderOpen = glyph(IconFolderOpen);
export const GitFork = glyph(IconGitFork);
export const Hash = glyph(IconHash);
export const HomeIcon = glyph(IconHome);
export const Info = glyph(IconInfoCircle);
export const Languages = glyph(IconLanguage);
export const Sidebar = glyph(IconLayoutSidebar);
export const LinkIcon = glyph(IconLink);
export const MessageCircleIcon = glyph(IconMessageCircle);
export const Moon = glyph(IconMoon);
export const Search = glyph(IconSearch);
export const ChevronsUpDown = glyph(IconSelector);
export const Star = glyph(IconStar);
export const Sun = glyph(IconSun);
export const SunMoonIcon = glyph(IconSunMoon);
export const X = glyph(IconX);

export {
  Text as TextIcon,
  Check as CheckIcon,
  ChevronDown as ChevronDownIcon,
  Edit as EditIcon,
  ExternalLink as ExternalLinkIcon,
  Languages as LanguagesIcon,
  Sidebar as SidebarIcon,
  Moon as MoonIcon,
  Search as SearchIcon,
  ChevronsUpDown as ChevronsUpDownIcon,
  Sun as SunIcon,
  X as XIcon,
};
