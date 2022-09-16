// TS TYPES IMPORTS
import type { LinkElementsProps } from './common/types';

/* +++++++++++++++++++++++++++++++++++++++++++
  Menu ITEMS
  +++++++++++++++++++++++++++++++++++++++++++ */
export const menuItems: {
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
