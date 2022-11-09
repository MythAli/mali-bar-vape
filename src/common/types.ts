/* +++++++++++++++++++++++++++++++++++++++++++
  GLOBAL MODULES
  +++++++++++++++++++++++++++++++++++++++++++ */

import { String } from 'aws-sdk/clients/appstream';

// LINK ELEMENTS
export type LinkElementsProps = {
  label: string;
  path: string;
};

// MAIN IMAGE PROPS
export interface ImageProps {
  src: string;
  alt: string;
}

// KEYFRAMES ANIMATION TIMING OBJECT
export interface AnimationTiming {
  enter: number;
  exit: number;
}

// SLIDER IMAGE PROPS
export type SliderImageProps = ImageProps & { position: string };

// ISO3166-2-db:
export interface CountryRegionData {
  [key: string]: {
    iso: string;
    iso3: string;
    numeric: number;
    fips: string;
    reference: {
      geonames: number;
      openstreetmap: number;
      wikipedia: String;
    };
    names: {
      geonames: string;
      en: string;
      ar: string;
      de: string;
      es: string;
      fr: string;
      it: string;
      ru: string;
      zh: string;
      he: string;
      hi: string;
      ja: string;
      pt: string;
    };
    regions: {
      name: string;
      names: {
        geonames: string;
        ru: string;
        en: string;
        de: string;
        es: string;
        fr: string;
        it: string;
        zh: string;
      };
      iso: string;
      fips: string;
      admin: string;
      reference: {
        geonames: number;
        openstreetmap: number;
        openstreetmap_level: number;
        wikipedia: string;
        wof: string;
      };
    }[];
  };
}

/* +++++++++++++++++++++++++++++++++++++++++++
  CUSTOM HOOKS MODULES 
  +++++++++++++++++++++++++++++++++++++++++++ */
// "useWindowSize"
export interface WindowSize {
  width: number;
  height: number;
}

/* +++++++++++++++++++++++++++++++++++++++++++
  API MODULES
  +++++++++++++++++++++++++++++++++++++++++++ */
// EMAILS
export interface EmailData {
  email?: string;
  dynamicTemplateData: { [key: string]: string };
}
export interface EmailReqData extends EmailData {
  templateId: string;
}

// DYNAMODB
/* General */
export type TableNames =
  | 'support-requests'
  | 'wholesale_requests'
  | 'counterfeit_reports';

export type ItemIds = 'request_id' | 'report_id';

export interface TargetRecord {
  table_name: TableNames;
  item_id_name: ItemIds;
  item_id_value: string;
}

export interface DBReadReqData extends TargetRecord {}
export interface DBDeleteReqData extends TargetRecord {}

export interface DBUpdateReqData extends TargetRecord {
  to_update: {
    [key: string]: string | number | boolean;
  };
}

export interface DBWriteReqData {
  table_name: TableNames;
  item_id_name: ItemIds;
  to_write: {
    [key: string]: string | number | boolean;
  };
}

/* SUPPORT_REQUESTS */
export interface DBReadReqDataSupportRequests extends DBReadReqData {
  table_name: 'support-requests';
  item_id_name: 'request_id';
}
export interface DBDeleteReqDataSupportRequests extends DBDeleteReqData {
  table_name: 'support-requests';
  item_id_name: 'request_id';
}

export interface DBUpdateReqDataSupportRequests extends DBUpdateReqData {
  table_name: 'support-requests';
  item_id_name: 'request_id';
  to_update: {
    r_name?: string;
    email?: string;
    message?: string;
    resolved?: boolean;
  };
}

export interface DBWriteReqDataSupportRequests extends DBWriteReqData {
  table_name: 'support-requests';
  item_id_name: 'request_id';
  to_write: {
    r_name: string;
    email: string;
    message: string;
    resolved: false;
    resolved_date: '';
  };
}

export interface DBReadReturnedDataSupportRequests {
  request_id: string;
  created: string;
  r_name: string;
  email: string;
  message: string;
  resolved: boolean;
  resolved_date: string;
}

/* WHOLESALE_REQUESTS */
export interface DBReadReqDataWholesaleRequests extends DBReadReqData {
  table_name: 'wholesale_requests';
  item_id_name: 'request_id';
}
export interface DBDeleteReqDataWholesaleRequests extends DBDeleteReqData {
  table_name: 'wholesale_requests';
  item_id_name: 'request_id';
}

export interface DBUpdateReqDataWholesaleRequests extends DBUpdateReqData {
  table_name: 'wholesale_requests';
  item_id_name: 'request_id';
  to_update: {
    r_name?: string;
    email?: string;
    phone?: string;
    company?: string;
    address?: string;
    requirements?: string;
    resolved?: boolean;
  };
}

export interface DBWriteReqDataWholesaleRequests extends DBWriteReqData {
  table_name: 'wholesale_requests';
  item_id_name: 'request_id';
  to_write: {
    r_name: string;
    email: string;
    phone: string;
    company: string;
    address: string;
    requirements: string;
    resolved: boolean;
    resolved_date: string;
  };
}

export interface DBReadReturnedDataWholesaleRequests {
  report_id: string;
  created: string;
  r_name: string;
  email: string;
  phone: string;
  company: string;
  address: string;
  requirements: string;
  resolved: boolean;
  resolved_date: string;
}

/* COUNTERFEIT_REPORTS */
export interface DBReadReqDataCounterfeitReports extends DBReadReqData {
  table_name: 'counterfeit_reports';
  item_id_name: 'report_id';
}
export interface DBDeleteReqDataCounterfeitReports extends DBDeleteReqData {
  table_name: 'counterfeit_reports';
  item_id_name: 'report_id';
}

export interface DBUpdateReqDataCounterfeitReports extends DBUpdateReqData {
  table_name: 'counterfeit_reports';
  item_id_name: 'report_id';
  to_update: {
    r_name?: string;
    email?: string;
    description?: string;
    link?: string;
    resolved?: boolean;
  };
}

export interface DBWriteReqDataCounterfeitReports extends DBWriteReqData {
  table_name: 'counterfeit_reports';
  item_id_name: 'report_id';
  to_write: {
    r_name: string;
    email: string;
    description: string;
    link: string;
    resolved: boolean;
    resolved_date: string;
  };
}

export interface DBReadReturnedDataCounterfeitReports {
  report_id: string;
  created: string;
  r_name: string;
  email: string;
  description: string;
  link: string;
  resolved: boolean;
  resolved_date: string;
}
