// TS TYPES IMPORTS
import type { LinkElementsProps } from './common/types';
import { QAndA } from './app/components/Pages/QAndA';

/* +++++++++++++++++++++++++++++++++++++++++++
  MENU ITEMS
  +++++++++++++++++++++++++++++++++++++++++++ */
export const MENU_ITEMS: {
  category: LinkElementsProps;
  data: (LinkElementsProps & { children?: LinkElementsProps[] })[];
} = {
  category: { label: 'Menu', path: '' },
  data: [
    { label: 'HOME', path: '' },
    { label: 'PRODUCTS', path: 'products' },
    {
      label: 'WHOLESALE',
      path: '',
      children: [
        { label: 'Become a Wholesaler', path: 'become-a-wholesaler' },
        { label: 'Our Distributors', path: 'our-distributors' },
      ],
    },
    {
      label: 'SUPPORT',
      path: '',
      children: [
        { label: 'FAQ', path: 'faq' },
        { label: 'Contact Us', path: 'contact-us' },
        { label: 'Verify Product', path: 'verify-product' },
        { label: 'Report Counterfeit', path: 'report-counterfeit' },
      ],
    },
  ],
};

/* +++++++++++++++++++++++++++++++++++++++++++
  SECONDARY MENU ITEMS
  +++++++++++++++++++++++++++++++++++++++++++ */

export const SECONDARY_MENU_ITEMS: {
  category: LinkElementsProps;
  data: LinkElementsProps[];
} = {
  category: { label: 'Secondary Menu', path: '' },
  data: [
    { label: 'About', path: 'about' },
    { label: 'Contact', path: 'contact-us' },
    { label: 'Licenses', path: 'licenses' },
  ],
};

/* +++++++++++++++++++++++++++++++++++++++++++
  Q & A
  +++++++++++++++++++++++++++++++++++++++++++ */
export const EMAIL = 'malibarvape@gmail.com';

export const Q_AND_A: QAndA[] = [
  {
    question: 'How Can I Become Your Wholesaler',
    answer: `Please use the contact page or email us at ${EMAIL}`,
  },
  {
    question: 'What is Your Wholesale Pricing',
    answer: `Please use the contact page or email us at ${EMAIL}`,
  },
  {
    question: 'How Can I Purchase Your Products',
    answer:
      'Please use the contact page and someone will get back to you as soon as possible',
  },
  {
    question: 'Can I Get More Information to Promote Your Products',
    answer: `Please email ${EMAIL} and we will provide you with variety of marketing materials`,
  },
];

/* +++++++++++++++++++++++++++++++++++++++++++
  SOCIAL MEDIA LINKS
  +++++++++++++++++++++++++++++++++++++++++++ */
export const socailMediaLinks: {
  category: LinkElementsProps;
  data: LinkElementsProps[];
} = {
  category: {
    label: 'Links',
    path: 'https:/',
  },
  data: [
    {
      label: 'fb',
      path: '/www.facebook.com/profile.php?id=100086595256449',
    },

    {
      label: 'in',
      path: '/www.instagram.com/malibar.official',
    },
  ],
};
