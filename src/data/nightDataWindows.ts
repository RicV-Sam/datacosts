// Usage hours only. These checks do not verify the offers or prices in the catalogue.
export const nightHoursChecked = '2026-12-12';

export interface NightDataWindow {
  network: 'Vodacom' | 'MTN' | 'Cell C' | 'Telkom';
  name: string;
  start: number; // Minutes from midnight SAST.
  stop: number; // Exclusive, using the earlier boundary where the final minute is uncertain.
  note: string;
  source: string;
}

export const nightDataWindows: NightDataWindow[] = [
  {
    network: 'Vodacom', name: 'Night Owl (standalone)', start: 0, stop: 5 * 60,
    note: 'Unused Night Owl data expires without carry-over. You cannot transfer it or use it while roaming.',
    source: 'https://www.vodacom.co.za/vodacom/terms/night-owl-bundles'
  },
  {
    network: 'Vodacom', name: 'Prepaid LTE with Night Owl', start: 0, stop: 5 * 60,
    note: 'Only the Night Owl portion has these hours. Check the separate anytime balance on your Prepaid LTE plan.',
    source: 'https://www.vodacom.co.za/vodacom/terms/home-prepaid-lte'
  },
  {
    network: 'MTN', name: 'Night Express (daily or monthly)', start: 1, stop: 4 * 60 + 59,
    note: 'The dedicated Night Express terms give the narrower hours shown here. Stop by 04:59 to avoid relying on the final minute.',
    source: 'https://www.mtn.co.za/home/terms-and-conditions/content/mtn-night-express-data-bundles'
  },
  {
    network: 'MTN', name: 'BozzaGigs LTE Night Express', start: 1, stop: 4 * 60 + 59,
    note: 'Anytime data can take over as soon as the night allocation runs out. Stop by 04:59.',
    source: 'https://www.mtn.co.za/home/terms-and-conditions/content/mtn-bozzagigs-lte-terms-and-conditions'
  },
  {
    network: 'Telkom', name: 'Night Surfer (once-off)', start: 0, stop: 7 * 60,
    note: 'This once-off bundle is for use on the Telkom network. Check the expiry of your 31-day allowance.',
    source: 'https://www.telkom.co.za/prepaid-services/dailydosebundles'
  },
  {
    network: 'Cell C', name: 'Daily Nite', start: 60, stop: 7 * 60,
    note: 'Daily Nite starts an hour after midnight. Check the expiry on your purchase confirmation before waiting for the next window.',
    source: 'https://www.cellc.co.za/cellc/static-content/PDF/Daily-DailyNite-Bundles-TnC.pdf'
  },
  {
    network: 'Cell C', name: '30-day bundle with Nite data', start: 0, stop: 5 * 60,
    note: 'The Nite portion runs through 04:59:59. Clause 16 and general clause 6 disagree on transfers, so check with Cell C before sharing.',
    source: 'https://www.cellc.co.za/cellc/static-content/PDF/30-day-bundle-tnc.pdf'
  },
  {
    network: 'Cell C', name: 'Day-by-Day with night data', start: 0, stop: 5 * 60,
    note: 'The daily night portion runs through 04:59:59. Unused data from that allocation does not carry over to the next day.',
    source: 'https://www.cellc.co.za/cellc/static-content/PDF/Day-By-Day_Data_Bundles_FAQ_Web.pdf'
  }
];
