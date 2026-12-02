import type { IconType } from "react-icons";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaStar, FaYoutube } from "react-icons/fa";
import {
  TbArmchair2,
  TbArrowLeft,
  TbArrowRight,
  TbArrowUpRight,
  TbBuildingSkyscraper,
  TbCalendarCheck,
  TbCheck,
  TbChevronDown,
  TbClock,
  TbCrane,
  TbHammer,
  TbHelmet,
  TbLayoutGrid,
  TbMail,
  TbMapPin,
  TbMenu2,
  TbMessage2,
  TbPhone,
  TbQuote,
  TbReceipt2,
  TbRulerMeasure,
  TbShieldCheck,
  TbUser,
  TbUsersGroup,
  TbWallet,
  TbX,
} from "react-icons/tb";

// Every icon the site can use, by the name templates.json stores. A new icon is added here once.
const icons: Record<string, IconType> = {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaStar,
  FaYoutube,
  TbArmchair2,
  TbArrowLeft,
  TbArrowRight,
  TbArrowUpRight,
  TbBuildingSkyscraper,
  TbCalendarCheck,
  TbCheck,
  TbChevronDown,
  TbClock,
  TbCrane,
  TbHammer,
  TbHelmet,
  TbLayoutGrid,
  TbMail,
  TbMapPin,
  TbMenu2,
  TbMessage2,
  TbPhone,
  TbQuote,
  TbReceipt2,
  TbRulerMeasure,
  TbShieldCheck,
  TbUser,
  TbUsersGroup,
  TbWallet,
  TbX,
};

type Props = {
  name: string;
  className?: string;
  // Line thickness of the outline icons (Tb); the filled icons (Fa) keep their own shape.
  strokeWidth?: number;
};

export const Icon = ({ name, className, strokeWidth }: Props) => {
  const Component = icons[name] ?? TbCheck;
  return <Component className={className} strokeWidth={name.startsWith("Tb") ? strokeWidth : undefined} aria-hidden="true" />;
};
