export interface ThemeFonts {
  primary: string;
  display: string;
}

export interface ThemeData {
  fonts: ThemeFonts;
}

export interface SiteMetadataData {
  title: string;
  description: string;
  lang: string;
}

export interface LinkItem {
  id: string;
  label: string;
  url: string;
}

export interface ButtonData {
  text: string;
  url: string;
}

export interface ContactItem {
  id: string;
  icon: string;
  title: string;
  lines: string[];
  url?: string;
}

export interface SocialLink {
  id: string;
  icon: string;
  label: string;
  url: string;
}

export interface CompanyData {
  logo: string;
  logoAlt: string;
  logoWidth: number;
  logoHeight: number;
  contactItems: ContactItem[];
}

export interface FooterLinkGroup {
  id: string;
  title: string;
  linkIds: string[];
}

export interface FooterData {
  description: string;
  socialLabel: string;
  socialLinks: SocialLink[];
  linkGroups: FooterLinkGroup[];
  contactTitle: string;
  contactIds: string[];
  copyrightText: string;
  poweredBy: {
    label: string;
    url: string;
  };
}

export interface HeaderData {
  logoUrl: string;
  homeLabel: string;
  navLinks: LinkItem[];
  buttonText: string;
  buttonUrl: string;
  mainNavLabel: string;
  mobileNavLabel: string;
  openMenuLabel: string;
  closeMenuLabel: string;
}

export interface StatItem {
  id: string;
  value: string;
  label: string;
}

export interface HeroData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  titleEnd: string;
  description: string;
  primaryButton: ButtonData;
  secondaryButton: ButtonData;
  stats: StatItem[];
  image: string;
  imageAlt: string;
}

export interface AboutData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  points: string[];
  badge: {
    value: string;
    label: string;
  };
  buttonText: string;
  buttonUrl: string;
  primaryImage: string;
  primaryImageAlt: string;
  secondaryImage: string;
  secondaryImageAlt: string;
}

export interface ServiceItem {
  id: string;
  icon: string;
  title: string;
  text: string;
  points: string[];
  image: string;
  imageAlt: string;
}

export interface ServicesData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  tabsLabel: string;
  items: ServiceItem[];
}

export interface ProjectItem {
  id: string;
  category: string;
  title: string;
  location: string;
  year: string;
  area: string;
  image: string;
  imageAlt: string;
}

export interface ProjectsData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  allText: string;
  filtersLabel: string;
  items: ProjectItem[];
}

export interface FeatureItem {
  id: string;
  icon: string;
  title: string;
  text: string;
}

export interface WhyData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  items: FeatureItem[];
  image: string;
  imageAlt: string;
  badge: {
    icon: string;
    value: string;
    label: string;
  };
}

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  project: string;
  stars: number;
  image: string;
  imageAlt: string;
}

export interface TestimonialsData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  rating: number;
  ratingText: string;
  ratingLabel: string;
  previousLabel: string;
  nextLabel: string;
  items: TestimonialItem[];
}

export interface FormField {
  placeholder: string;
  icon: string;
}

export interface EnquiryFormData {
  fields: {
    name: FormField;
    phone: FormField;
    email: FormField;
    service: FormField;
    budget: FormField;
    message: FormField;
  };
  serviceOptions: string[];
  budgetOptions: string[];
  button: string;
  sending: string;
  note: string;
  successTitle: string;
  successTitleNoName: string;
  success: string;
  closeLabel: string;
}

export interface ContactData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  info: {
    title: string;
  };
  form: {
    title: string;
  };
}

interface Variants<T> {
  variants: Record<string, T>;
}

export interface TemplateComponent {
  key: string;
  component: string;
}

export interface TerrovaTemplateData {
  common: {
    theme: ThemeData;
    metadata: SiteMetadataData;
    company: CompanyData;
    Footer: FooterData;
  };
  categories: {
    Construction: {
      sections: {
        Header?: Variants<HeaderData>;
        Hero?: Variants<HeroData>;
        About?: Variants<AboutData>;
        Services?: Variants<ServicesData>;
        Projects?: Variants<ProjectsData>;
        Why?: Variants<WhyData>;
        Testimonials?: Variants<TestimonialsData>;
        Contact?: Variants<ContactData>;
        EnquiryForm?: Variants<EnquiryFormData>;
      };
      templateComponents: {
        [template: string]: {
          shared: Record<string, string>;
          pages: Record<string, { components: TemplateComponent[] }>;
        };
      };
    };
  };
}
