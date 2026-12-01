// Shared business details. Every page, the footer, metadata and structured data read
// from here, so change a phone number or opening time once in this file.
import config from '../site.config.json' with { type: 'json' };
import { parseOpeningHours, type OpeningHours } from '../lib/hours.ts';

export const shopName = config.name;
export const shopDescription = config.description;
export const headline: string = "Broth on since 4 a.m. Herbs picked this morning.";
export const introduction: string =
  "Phở, bánh mì and rice plates at Pike Place Market, with a basket of herbs on every table.";
export const publicEmail = "hello@pholaxanh.example";
export const publicPhone: string = "(206) 555-0148";
export const mapAddress: string = "Stall 14, lower level, Pike Place Market, 85 Pike St, Seattle, WA 98101, US";
export const addressUnit: string = "Stall 14, lower level";
export const addressDirections: string =
  "Come in at the Pike St entrance under the big clock, take the ramp down one level and follow the smell of star anise. We are the green counter with the red stools.";
export const openingSchedule: string = "Tu-Th 10:30–20:30; Fr-Sa 10:30–21:30; Su 10:00–17:00";
export const openingHours: OpeningHours[] = parseOpeningHours(openingSchedule);

export interface Business {
  /** Public display name; sourced from site.config.json's name. */
  name: string;
  /** Short headline for the homepage hero and metadata. */
  tagline: string;
  /** Plain-text introduction used on the homepage and structured data. */
  introduction: string;
  /** Public contact address, never a private notification destination. */
  email: string;
  /** Public phone number as displayed; blank hides it. */
  phone: string;
  address: {
    /** Optional stall or unit badge. */
    unit: string;
    /** Full formatted address for display and maps; blank hides address and map blocks. */
    full: string;
    /** Optional directions to find the counter. */
    directions: string;
  };
  /** Search text for map links and the embedded map. */
  mapQuery: string;
  /** Seven entries, Monday first (or empty to hide hours). One same-day interval per day. */
  hours: OpeningHours[];
  /** Price band for structured data. */
  priceRange: string;
  /** Contact copy; the hosted form supports name, email and message only. */
  enquiries: {
    /** Contact page heading. */
    title: string;
    /** No booking, payment or order promises: enquiries are confirmed only by a reply. */
    introduction: string;
    /** Suggestions for the message text, not additional form inputs. */
    usefulToInclude: string[];
  };
}

export const business: Business = {
  name: shopName,
  tagline: headline,
  introduction,
  email: publicEmail,
  phone: publicPhone,
  address: {
    unit: addressUnit,
    full: mapAddress,
    directions: addressDirections,
  },
  mapQuery: mapAddress,
  hours: openingHours,
  priceRange: '$',
  enquiries: {
    title: 'Catering & group lunches',
    introduction: 'Planning an office lunch or a catering tray? Send us an enquiry and we’ll reply with what’s possible. Nothing is confirmed until we’ve written back.',
    usefulToInclude: [
      'The date and time you have in mind',
      'How many people',
      'Pickup or eating in at the counter',
      'Dishes or trays you’re interested in',
      'Any allergies or dietary needs',
      'A phone number if you’d like a call back',
    ],
  },
};
