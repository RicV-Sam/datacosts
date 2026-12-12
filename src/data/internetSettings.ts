export const settingsRoute = '/guides/internet-settings-south-africa/';
export const settingsTitle = 'Internet settings in South Africa | Phone and router APN help';
export const settingsDescription = 'Find internet settings for MTN, Vodacom, Telkom, Cell C or Rain. Check which setup codes work, what to do if an SMS never arrives and when to use a router profile.';

export const devices = {
  android: {
    label: 'Android',
    text: 'Choose the SIM used for mobile data. On a Samsung Galaxy, open Settings → Connections → Mobile networks → Access Point Names. On a Pixel, start at Settings → Network & internet → SIMs and choose your network. Menu names vary.',
    source: 'https://www.samsung.com/za/support/mobile-devices/what-to-do-when-calls-disconnect-or-there-is-no-network-signal-on-your-galaxy-device/',
    reference: 'Samsung Galaxy settings',
  },
  iphone: {
    label: 'iPhone',
    text: 'Connect to Wi-Fi and open Settings → General → About. Accept a network provider update if offered. To view the APN, look under Settings → Mobile → Mobile Data Network. If the menu is missing, your provider may control the settings.',
    source: 'https://support.apple.com/en-za/102483',
    reference: 'Apple APN settings',
  },
  router: {
    label: 'LTE / 5G router',
    text: 'Check the product name in your account. If the provider supports manual setup, connect to the router’s Wi-Fi and open the management address on its label. Record the active profile before changing anything. Leave the existing profile available so you can switch back.',
    source: '/fix/lte-router-apn-settings-south-africa/',
    reference: 'LTE router profile guide',
  },
} as const;
export type Device = keyof typeof devices;

type Connection = {
  heading: string;
  detail: string;
  source: string;
};
type Provider = {
  slug: string;
  name: string;
  phone: Connection;
  router: Connection;
  fallback: string;
};
const rainHelp = 'https://www.rain.co.za/faqs';
const telkomHelp = 'https://www.telkom.co.za/help-guide';
const cellCHelp = 'https://www.cellc.co.za/cellc/device-setup-most-phones';

export const providers: Provider[] = [
  {
    name: 'MTN', slug: 'mtn',
    phone: {
      heading: 'Look for Device setup on *123#',
      detail: 'Dial *123# from the MTN SIM. MTN also lists a Play menu on this code. Continue only if you see Device setup. If the menu shows entertainment services, exit without subscribing.',
      source: 'https://www.mtn.co.za/home/help/content/ussd-codes',
    },
    router: {
      heading: 'Check whether the router came from MTN',
      detail: 'MTN says a router bought from MTN for MyMTN Uncapped Home Internet should detect the plan and settings automatically. For your own router, confirm compatibility and the correct profile for your plan with MTN first.',
      source: 'https://www.mtn.co.za/home/help/content/do-i-need-to-change-any-apn-settings-on-the-home-wi-fi-uncapped-internet-',
    },
    fallback: 'If Device setup is missing or the message never arrives, check the active MTN profile before requesting another message.',
  },
  {
    name: 'Vodacom', slug: 'vodacom',
    phone: {
      heading: 'Check for the internet APN',
      detail: 'Vodacom lists internet as the APN for standard mobile data. Check the APN field itself, which can differ from the profile’s display name. Leave special business and home profiles unchanged.',
      source: 'https://www.vodacom.co.za/vodacom/help/troubleshooting-outages-and-support',
    },
    router: {
      heading: 'Check for a Home LTE plan first',
      detail: 'Vodacom lists lte.vodacom.za for Home LTE and also lists internet for other connections. Confirm the product on your account before choosing a profile. A Vodacom home plan may require an approved router.',
      source: 'https://www.vodacom.co.za/vodacom/help/setup-usage-and-performance',
    },
    fallback: 'If the correct APN is already selected, check your available data and whether the line is active before editing the profile.',
  },
  {
    name: 'Telkom', slug: 'telkom',
    phone: {
      heading: 'Confirm the Telkom data SIM',
      detail: 'On a dual-SIM phone, calls and mobile data can use different lines. Select Telkom for mobile data and check the saved profile. We could not verify a current universal Telkom setup code by SMS or USSD.',
      source: telkomHelp,
    },
    router: {
      heading: 'Match the Telkom SIM to its service',
      detail: 'Check whether your account lists a mobile bundle or a home broadband service. Ask Telkom to confirm the APN and supported router for that product before replacing a working profile.',
      source: telkomHelp,
    },
    fallback: 'If the profile is missing, ask Telkom support for the settings for your plan and phone model. Keep the original settings until Telkom confirms the replacement.',
  },
  {
    name: 'Cell C', slug: 'cell-c',
    phone: {
      heading: 'Request phone settings with *147#',
      detail: 'Dial *147# on the Cell C SIM and follow the settings option if available. Cell C says some phones cannot install settings by SMS. Its manual data APN is internet. MMS uses a separate setting.',
      source: cellCHelp,
    },
    router: {
      heading: 'Check the data profile on the router',
      detail: 'Cell C’s *147# setup instructions cover phones. Check with Cell C which APN applies to your router SIM before using a handset setting or waiting for a configuration SMS.',
      source: cellCHelp,
    },
    fallback: 'If the SMS never arrives or cannot be installed, check the data APN manually where your phone allows it.',
  },
  {
    name: 'Rain', slug: 'rain',
    phone: {
      heading: 'Check your Rain plan and device',
      detail: 'Rain’s City, Province and Countrywide unlimited mobile plans require a LoopPhone. Changing an APN cannot make those plans work in another handset. For other Rain mobile services, confirm the supported device and settings in your account.',
      source: rainHelp,
    },
    router: {
      heading: 'Use the router supplied by Rain',
      detail: 'Rain requires its own supplied router for unlimited 5G home WiFi. Keep the supplied equipment together and check your account, coverage and signal before changing any profile.',
      source: rainHelp,
    },
    fallback: 'If the plan requires a LoopPhone, use Rain support for activation. For another supported SIM, check the data line and coverage first.',
  },
];

export function settingsFor(provider: Provider, device: Device) {
  const isRouter = device === 'router';
  const managedRain = provider.slug === 'rain' && isRouter;
  return {
    method: isRouter ? provider.router : provider.phone,
    next: managedRain
      ? 'Try the supplied unit in a different position and check service status in your Rain account. Contact Rain if it still cannot register.'
      : devices[device].text,
    guide: managedRain ? '/fix/rain-5g-not-working/' : '/fix/' + provider.slug + '-apn-settings/',
    guideLabel: managedRain ? 'Troubleshoot Rain 5G' : provider.name + ' APN guide',
  };
}
