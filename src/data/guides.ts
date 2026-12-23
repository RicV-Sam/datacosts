import { Guide } from '../types';
import { discoveryGuides } from './discoveryGuides';

export const guides: Guide[] = [
  {
    slug: 'cheapest-1gb-data-south-africa',
    title: 'Cheapest 1GB Data South Africa 2026 - Prices Compared',
    metaDescription: 'Compare source-checked 1GB data rows in South Africa and see which Vodacom, MTN, Telkom, or Cell C prices still need live confirmation.',
    h1: 'Cheapest 1GB Data in South Africa: 2026 Comparison',
    intro: '1GB prices, validity and eligibility can change by network, product and SIM. This guide compares the rows DataCost has reviewed, labels those that still need live confirmation, and explains what to check before recharging.',
    comparisonType: '1gb',
    stepsTitle: 'How to Find the Best 1GB Deal',
    steps: [
      {
        title: 'Check for Promotional Bundles',
        description: 'Networks often have personalised or campaign-led deals, such as MTN Made4U, MyTownOffers for eligible customers, or Telkom Mo\'Nice options. Always check the current menu on your own SIM and compare allocation, validity and price.'
      },
      {
        title: 'Compare Anytime vs. Night Data',
        description: 'Some headline totals split data between Anytime and a restricted night allocation. Confirm how much is usable at the hours you need instead of assuming the full total is Anytime data.'
      },
      {
        title: 'Look at Validity Periods',
        description: 'A 1GB bundle that lasts 30 days is usually more expensive than one that lasts only 24 hours or 7 days. Buy for the duration you actually need.'
      }
    ],
    faq: [
      {
        question: 'Which network has the cheapest 1GB data?',
        answer: 'There is no safe fixed winner across every month, because public bundle tables and personalised offers move. Compare the current 1GB option on each network menu, then separate short-validity, weekly, and 30-day bundles before deciding.'
      },
      {
        question: 'Is 1GB of data enough for a month?',
        answer: '1GB is usually enough for basic WhatsApp, occasional emailing, and light browsing. However, it will finish quickly if you watch YouTube videos or use TikTok frequently.'
      },
      {
        question: 'How do I buy 1GB on Vodacom?',
        answer: 'Dial *135#, select "Buy", then "Data", and look for the Monthly or Weekly 1GB options.'
      },
      {
        question: 'Does MTN still have older 1GB price points I may have seen before?',
        answer: 'MTN 1GB pricing can change by validity period, tariff, and promotions. Check *136*2# for the standard menu and *142# for personalised offers before relying on any older reference price.'
      },
      {
        question: 'Can I get free 1GB data?',
        answer: 'Joining or rewards promotions may include data, but availability changes and is not guaranteed. Check your network app and the live offer terms before relying on it.'
      }
    ]
  },
  {
    slug: 'cheap-night-data-south-africa',
    title: 'Night Data Times in South Africa | Live Bundle Checker',
    metaDescription: 'Check whether your MTN, Vodacom, Telkom or Cell C night data window is open now. See start and stop times by bundle in South African time.',
    h1: 'Night data times in South Africa',
    intro: 'Vodacom Night Owl runs from midnight to 05:00. MTN Night Express lists 00:01 to 04:59. Choose your specific bundle to check when to start or stop downloading.',
    comparisonType: 'night',
    stepsTitle: 'How to Maximise Your Night Data',
    steps: [
      {
        title: 'Check Your Network\'s Specific Times',
        description: 'Do not assume every network or product uses the same night window. Use 00:01-04:59 for the listed MTN Night Express bundle under its dedicated terms. Vodacom once-off Night Owl terms give 00:00-05:00, but other product families have their own rules.'
      },
      {
        title: 'Schedule Your Downloads',
        description: 'Schedule downloads only within the hours confirmed for your exact bundle, and set them to stop before that window ends. Check the remaining night allowance and which balance is being used; starting after midnight alone does not guarantee that a download uses night data.'
      },
      {
        title: 'Monitor Your Balance',
        description: 'Ensure you have a small amount of Anytime data or airtime available. If your night data runs out, some networks might stop your session, while others might start billing your Anytime balance.'
      }
    ],
    faq: [
      {
        question: 'When does night data start and end?',
        answer: 'It depends on the exact product. The listed MTN Night Express bundle uses 00:01-04:59 under its dedicated terms. Vodacom once-off Night Owl terms give 00:00-05:00; do not apply that window to every Vodacom offer.'
      },
      {
        question: 'Which network has the best night data?',
        answer: 'There is no permanent winner. Compare only current source-checked rows with the same validity, then check allocation, cost per usable GB and the exact night window.'
      },
      {
        question: 'Does night data work on 5G?',
        answer: 'It depends on the operator, product terms, device and local coverage. Confirm that the specific night bundle supports the network technology you plan to use.'
      },
      {
        question: 'What happens if I use data after 5 AM?',
        answer: 'Any data usage after the night period ends can start using your anytime data balance or airtime at out-of-bundle rates, depending on your line and active bundles. Check the exact end time for your operator before leaving a download running.'
      },
      {
        question: 'Can I use night data for YouTube or Netflix?',
        answer: 'General night-data bundles may support normal internet traffic during their usage window, but check the specific product terms and your remaining balance before streaming.'
      }
    ],
    sourceSummary: 'The MTN row follows the dedicated Night Express terms for 00:01-04:59 usage; its general Internet Bundles table has inconsistent wording. The standalone Vodacom Night Owl 250MB offer remains unconfirmed and is withheld from the active catalogue.',
    officialSources: [
      { label: 'MTN: Night Express data bundle terms', href: 'https://www.mtn.co.za/home/terms-and-conditions/content/mtn-night-express-data-bundles', note: 'Dedicated terms state 00:01-04:59 usage hours.' },
      { label: 'MTN: Internet Bundles', href: 'https://www.mtn.co.za/home/terms-and-conditions/content/mtn-internet-bundles', note: 'Section 3.6 gives different hours; the listed standalone row follows the dedicated Night Express terms.' },
      { label: 'Vodacom: prepaid data catalogue', href: 'https://www.vodacom.co.za/vodacom/shopping/data/prepaid-data', note: 'The reviewed public catalogue did not confirm the standalone Night Owl 250MB offer, which is withheld from the comparison.' },
      { label: 'Vodacom: once-off data bundle terms', href: 'https://www.vodacom.co.za/vodacom/terms/once-off-data-bundles', note: 'Night Owl usage and validity rules apply to the specific product family.' }
    ]
  },
  {
    slug: 'convert-airtime-to-data-south-africa',
    title: 'How to Convert Airtime to Data South Africa (All Networks)',
    metaDescription: 'Learn how to convert airtime to data on Vodacom, MTN, Telkom, and Cell C. Save money by avoiding expensive out-of-bundle data rates.',
    h1: 'How to Convert Airtime to Data in South Africa',
    intro: 'One of the most common questions for South African mobile users is how to turn prepaid airtime into a data bundle. Buying data directly with airtime is usually much cheaper than using "out-of-bundle" rates, which can drain your balance in minutes. This guide provides the exact USSD codes and steps to convert your airtime on Vodacom, MTN, Telkom, and Cell C.',
    comparisonType: 'all',
    stepsTitle: 'USSD Codes to Convert Airtime to Data',
    steps: [
      {
        title: 'Vodacom: Convert Airtime',
        description: 'Dial *135# from your Vodacom phone, select the current buy-data action shown on your line, compare bundle size and validity, and confirm the final airtime payment before accepting.'
      },
      {
        title: 'MTN: Convert Airtime',
        description: 'Dial *136*2# to go straight to the data menu. You can also dial *136# and follow the prompts to "Buy" and then "Data Bundles".'
      },
      {
        title: 'Telkom: Convert Airtime',
        description: 'Dial *180#. Follow the menu to purchase data bundles using your existing airtime balance.'
      },
      {
        title: 'Cell C: Convert Airtime',
        description: 'Dial *147# and follow the menu to buy data bundles from your airtime. If you prefer, use the Cell C app or official online recharge flow instead of relying on an older shortcut.'
      }
    ],
    faq: [
      {
        question: 'Is it cheaper to buy data or use airtime directly?',
        answer: 'In most cases, yes. Buying a bundle is usually safer than letting normal airtime browsing continue after a bundle runs out, but out-of-bundle rules and rates can change, so confirm current operator terms before relying on an old rate.'
      },
      {
        question: 'Can I reverse a data purchase?',
        answer: 'Generally, once you have converted airtime to data, the transaction cannot be reversed. Always double-check the bundle size before confirming.'
      },
      {
        question: 'How long does converted data last?',
        answer: 'The validity depends on the bundle you choose: from 1 hour and 1 day to 30 days or even longer.'
      },
      {
        question: 'Can I convert airtime to data for someone else?',
        answer: 'Yes, most networks allow you to choose "Purchase for another number" within the USSD menus after you select the bundle you want to buy.'
      },
      {
        question: 'Why did my airtime disappear even though I had data?',
        answer: 'This often happens if you have "Out-of-Bundle" billing enabled and your data bundle expires or runs out while you are still using the internet.'
      }
    ]
  },
  {
    slug: 'out-of-bundle-data-costs-south-africa',
    title: 'Out-of-Bundle Data Costs South Africa (2026)',
    metaDescription: 'Understand out-of-bundle data costs in South Africa. Compare Vodacom, MTN, Telkom, and Cell C risks, and learn how to protect airtime.',
    h1: 'Out-of-Bundle Data Costs in South Africa (2026)',
    intro: 'Out-of-bundle charging needs your prior consent under ICASA’s existing rules. It is not a permission the operator gains simply because a bundle expires. Out-of-bundle data is what your network may charge when you keep using mobile data after a bundle runs out, expires, or does not cover the type of traffic you are using. This guide explains the risk, where to check current rates, and how to protect airtime before a small browsing session becomes expensive.',
    comparisonType: 'all',
    quickSummaryTitle: 'Quick Answer',
    lastReviewedAt: '2026-10-12',
    sourceSummary: 'Existing ICASA consent protections and complaint procedure checked 12 October 2026. No universal per-MB tariff is asserted.',
    officialSources: [{ label: 'ICASA: earlier consumer protections', href: 'https://www.icasa.org.za/news/2018/announcement-of-final-end-user-and-service-subscriber-charter-regulations', note: 'Prior consent for out-of-bundle data; protections predate the 2027 amendments.' }, { label: 'ICASA: complaints procedure', href: 'https://www.icasa.org.za/pages/consumer-complaints-procedure', note: 'Provider reference and escalation conditions.' }],
    quickSummaryItems: [
      'Ask the operator to show when and how you consented to out-of-bundle data. If you did not opt in, request blocking and challenge the charge.',
      'Out-of-bundle data usually means mobile usage charged from airtime instead of an active data bundle.',
      'The safest fix is to keep mobile data off when no valid bundle is active, then buy a bundle before browsing.',
      'Check current operator rules before relying on an old per-MB rate because pricing and spend limits can change.'
    ],
    jumpLinksTitle: 'On This Page',
    jumpLinks: [
      { label: 'What OOB means', anchor: 'what-oob-means' },
      { label: 'Network checks', anchor: 'network-checks' },
      { label: 'Protect airtime', anchor: 'protect-airtime' },
      { label: 'Unexpected billing', anchor: 'unexpected-billing' },
      { label: 'FAQ', anchor: 'faq' }
    ],
    stepsTitle: 'How to Avoid Out-of-Bundle Charges',
    steps: [
      {
        id: 'what-oob-means',
        title: 'Confirm whether you have an active bundle',
        description: 'Check your balance and expiry before streaming, downloading, tethering, or opening app updates. If no active bundle shows, pause browsing and check your consent and blocking settings; airtime should not be charged for out-of-bundle data without prior consent.'
      },
      {
        id: 'network-checks',
        title: 'Check the current out-of-bundle setting for your network',
        description: 'Use the operator app, USSD menu, or support channel to confirm whether out-of-bundle data is blocked, limited, or allowed on your SIM profile.'
      },
      {
        id: 'protect-airtime',
        title: 'Turn off mobile data until you buy a bundle',
        description: 'If your bundle is empty or expired, switch mobile data off before topping up airtime. Then buy a data bundle first, and only switch mobile data back on once the bundle is active.'
      },
      {
        id: 'unexpected-billing',
        title: 'Escalate unexpected billing with evidence',
        description: 'If airtime disappears unexpectedly, capture balance screenshots, timestamps, active bundle status, and recent app usage before contacting your network support team.'
      }
    ],
    commonMistakesTitle: 'Common Out-of-Bundle Triggers',
    commonMistakes: [
      {
        title: 'Leaving mobile data on after a bundle expires',
        description: 'A phone can continue syncing messages, backups, and feeds after the bundle ends, which can turn airtime into data spend if out-of-bundle use was authorised.'
      },
      {
        title: 'Assuming night or social data covers everything',
        description: 'Night data and app-specific bundles may not cover daytime browsing, video, app updates, hotspots, or links opened outside the included app.'
      },
      {
        title: 'Topping up airtime before buying data',
        description: 'If mobile data is already on, authorised out-of-bundle use may spend fresh airtime immediately before you finish buying the intended data bundle.'
      }
    ],
    nextStepsTitle: 'Useful Next Steps',
    nextSteps: [
      { href: '/guides/mobile-complaints-icasa-south-africa/', label: 'Escalate an unresolved complaint', description: 'Provider reference, evidence and ICASA’s procedure.', action: 'route' },
      { href: '/guides/stop-wasp-subscriptions-south-africa/', label: 'Stop WASP Subscriptions', description: 'Rule out recurring paid services if airtime keeps dropping.', action: 'route' },
      { href: '/guides/how-to-stop-airtime-being-used-automatically/', label: 'Stop Airtime Being Used Automatically', description: 'Protect airtime from background usage and subscriptions.', action: 'guide', slug: 'how-to-stop-airtime-being-used-automatically' },
      { href: '/guides/how-to-check-data-balance/', label: 'How to Check Data Balance', description: 'Confirm active bundles before browsing.', action: 'guide', slug: 'how-to-check-data-balance' },
      { href: '/ussd-codes-south-africa/', label: 'USSD Codes South Africa', description: 'Find balance and bundle shortcuts for all major networks.', action: 'route' },
      { href: '/network/vodacom/', label: 'Vodacom Data Prices', description: 'Review Vodacom bundle options and network context.', action: 'route' },
      { href: '/network/mtn/', label: 'MTN Data Prices', description: 'Review MTN bundle options and network context.', action: 'route' },
      { href: '/network/telkom/', label: 'Telkom Data Prices', description: 'Review Telkom bundle options and network context.', action: 'route' },
      { href: '/network/cell-c/', label: 'Cell C Data Prices', description: 'Review Cell C bundle options and network context.', action: 'route' }
    ],
    faq: [
      {
        question: 'What does out-of-bundle data mean?',
        answer: 'Out-of-bundle data is mobile data usage that is not covered by an active data bundle, so the network may bill it from airtime or under a separate spend rule.'
      },
      {
        question: 'Which networks have out-of-bundle data rates?',
        answer: 'Vodacom, MTN, Telkom, and Cell C can all have out-of-bundle rules, but the exact rate or block behavior can change by tariff, account type, and current network policy.'
      },
      {
        question: 'How do I stop airtime from being used for data?',
        answer: 'Turn mobile data off when no bundle is active, buy a valid data bundle first, and use your network app or USSD menu to check whether out-of-bundle usage can be blocked or limited.'
      },
      {
        question: 'Can WhatsApp or night data cause out-of-bundle billing?',
        answer: 'Yes. App-specific and night bundles only cover certain usage. Traffic outside the included app, outside the time window, or after expiry may fall back to normal data or airtime.'
      },
      {
        question: 'What should I do if I was billed unexpectedly?',
        answer: 'Take screenshots of your balance, active bundles, expiry times, and recent phone data usage. Then contact your network and ask for a usage and billing trace.'
      }
    ]
  },
  {
    slug: 'best-data-deals-south-africa',
    title: 'Data Deals South Africa (2026)',
    metaDescription: 'Compare data deals in South Africa and check live Vodacom Just 4 You, MTN personalised, and Telkom Mo\'Nice offer channels on your own line.',
    h1: 'Best Data Deals in South Africa 2026: Top Value Bundles',
    intro: 'Finding a suitable data deal in South Africa requires looking beyond the standard monthly bundles. Vodacom Just4You, MTN Made4U and eligible MyTownOffers, and Telkom Mo\'Nice are live personalised channels to check on your own line, not fixed national prices.',
    comparisonType: 'best-value',
    stepsTitle: 'How to Access "Hidden" Data Deals',
    steps: [
      {
        title: 'Use Personalised USSD Menus',
        description: 'Check *123# on Vodacom, *142# on MTN, and *123# on Telkom for line-specific offers. Compare the live allocation, validity and price with each network\'s public menu because these offers are not universal.'
      },
      {
        title: 'Download the Network Apps',
        description: 'Apps like My Vodacom and MyMTN can show channel- or tariff-specific options. Compare the app and USSD terms because availability can differ by account and campaign.'
      },
      {
        title: 'Look for New Player Deals',
        description: 'Smaller or newer providers like Rain or Melon Mobile often have aggressive pricing to attract new customers. Always check if a new SIM might save you money.'
      }
    ],
    faq: [
      {
        question: 'Which network currently has the best data deals?',
        answer: 'It varies by month, bundle type, validity, coverage and whether your SIM has a personalised offer. Compare current like-for-like public bundles and treat line-specific offers separately.'
      },
      {
        question: 'What are "Personalised Deals"?',
        answer: 'These are promotional data offers tailored by the network to your usage profile, tariff, location, or campaign eligibility. Their terms can differ from the standard menu and they are not guaranteed to appear on every SIM.'
      },
      {
        question: 'Are weekly bundles better than monthly ones?',
        answer: 'Sometimes. Compare the total price, anytime allocation and expiry of repeated weekly purchases with one 30-day bundle; either option can be cheaper depending on the live offers.'
      },
      {
        question: 'How do I get 5G data deals?',
        answer: '5G access depends on the network, tariff or bundle, compatible device and local coverage. Check the live product terms instead of assuming every bundle includes 5G at no extra cost.'
      },
      {
        question: 'Is Rain really unlimited?',
        answer: 'Rain\'s current unlimited home family includes 30Mbps, 60Mbps and unlimited-speed tiers. The plans are uncapped, but speed is best effort and depends on coverage and network conditions.'
      }
    ]
  },
  {
    slug: 'prepaid-vs-contract-south-africa',
    title: 'Prepaid vs Contract Phone Pricing in South Africa (2026)',
    metaDescription: 'Compare prepaid vs contract phone pricing in South Africa by total cost, device payments, flexibility, monthly inclusions and extra usage charges.',
    h1: 'Prepaid vs Contract Phone Pricing in South Africa',
    intro: 'Prepaid and contract phone pricing cannot be compared on the monthly headline alone. Compare the total service and device cost for the same period, then factor in included data and minutes, top-ups or out-of-bundle use, once-off fees, flexibility and coverage where you use the SIM.',
    comparisonType: 'all',
    quickSummaryTitle: 'Prepaid vs Contract: Quick Answer',
    quickSummaryItems: [
      'Prepaid is the more flexible option because you choose when and how much to load, but you normally arrange the phone separately.',
      'A contract can make monthly billing and device payments more predictable, but the full-term cost and exit conditions matter more than the advertised monthly amount.',
      'For a fair price comparison, add the service cost, device cost, once-off fees and likely extra usage over the same number of months.'
    ],
    stepsTitle: 'Comparison at a Glance',
    steps: [
      {
        title: 'Prepaid: Pros & Cons',
        description: 'Pros: flexible spending, no fixed monthly service commitment and easy network testing. Cons: you arrange the phone separately and must actively manage bundle purchases, validity and extra usage.'
      },
      {
        title: 'Contract: Pros & Cons',
        description: 'Pros: predictable monthly inclusions and the option to spread eligible device costs. Cons: a fixed term may reduce flexibility, and the total payable can include service, device and once-off charges.'
      },
      {
        title: 'The "SIM-Only" Middle Ground',
        description: 'SIM-only plans separate mobile service from the phone. Compare their billing term, cancellation conditions and included usage with prepaid before deciding.'
      }
    ],
    nextStepsTitle: 'Changing or Ending Your Current Contract',
    nextSteps: [
      {
        href: '/guides/what-to-do-when-cellphone-contract-ends-south-africa/',
        label: 'What to Do When Your Contract Ends',
        description: 'Compare staying month-to-month, upgrading, SIM-only, prepaid and switching networks.',
        action: 'route'
      },
      {
        href: '/guides/how-to-cancel-cellphone-contract-south-africa/',
        label: 'How to Cancel a Cellphone Contract',
        description: 'Understand notice, settlement charges, device returns, number choices, and complaint escalation before you switch.',
        action: 'route'
      },
      {
        href: '/guides/best-sim-only-deals-south-africa/',
        label: 'Compare SIM-Only Deals',
        description: 'Compare current SIM-only options if you already own a suitable phone.',
        action: 'route'
      }
    ],
    faq: [
      {
        question: 'Is prepaid cheaper than a contract?',
        answer: 'Neither option is universally cheaper. If you already own a phone, compare prepaid public pricing and any offer shown on your SIM with the full contract cost, term, device finance and included services.'
      },
      {
        question: 'Can I switch from contract to prepaid?',
        answer: 'Yes. You can usually switch after the fixed term, or cancel earlier by giving the required notice and paying any lawful service and device settlement charges. Ask the provider to confirm in writing whether your number will move to prepaid, be ported, or be disconnected.'
      },
      {
        question: 'What are the benefits of a SIM-only contract?',
        answer: 'SIM-only contracts offer the convenience of a monthly bill and often better "base" data rates than standard prepaid, without the high cost of financing a device.'
      },
      {
        question: 'Do contracts have better data rates?',
        answer: 'Neither is universally cheaper. Compare the full contract cost with the live prepaid public menu and any offer shown on your own SIM; validity, device financing and eligibility differ.'
      },
      {
        question: 'What is a "Hybrid" or "Top-up" contract?',
        answer: 'This is a contract with a fixed monthly cost that gives you a set amount of data/airtime. Once that is used, you can "top up" with prepaid airtime, giving you the best of both worlds.'
      }
    ]
  },
  {
    slug: 'why-is-my-data-finishing-so-fast',
    title: 'Why is My Data Finishing So Fast? 5 Tips to Save Data in SA',
    metaDescription: 'Is your data disappearing too quickly? Discover why your data is finishing so fast and learn 5 simple ways to reduce usage on Vodacom, MTN, and Telkom.',
    h1: 'Why is My Data Finishing So Fast? (Solved)',
    intro: 'It is a common frustration in South Africa: you buy a 1GB bundle, and just a few days (or hours) later, it is gone. High-quality video, background updates, and "data-hungry" social media apps are usually the culprits. This guide explains exactly where your data is going and how you can stop the "data leak" today.',
    comparisonType: 'all',
    stepsTitle: '5 Ways to Stop Your Data Disappearing',
    steps: [
      {
        title: 'Disable Auto-Play on Social Media',
        description: 'Facebook, Instagram, and TikTok auto-play videos by default. Go into the settings of each app and set videos to "Never Auto-play" or "Wi-Fi Only".'
      },
      {
        title: 'Turn Off Background App Refresh',
        description: 'Many apps use data even when you aren\'t using them. Go to your phone settings and disable "Background App Refresh" for non-essential apps.'
      },
      {
        title: 'Change YouTube Video Quality',
        description: 'Watching a video in 1080p (HD) uses 4x more data than 480p (Standard Definition). Manually set your quality to 480p to save significant data.'
      },
      {
        title: 'Limit Cloud Syncing (Google Photos/iCloud)',
        description: 'Your phone might be uploading every photo and video you take to the cloud instantly. Set your backup settings to "Wi-Fi Only".'
      },
      {
        title: 'Check for Software Updates',
        description: 'System updates can be several Gigabytes in size. Ensure your phone is set to "Update over Wi-Fi only" in your system settings.'
      }
    ],
    faq: [
      {
        question: 'Does WhatsApp use a lot of data?',
        answer: 'Texting uses very little data, but sending/receiving photos, videos, and voice notes can add up. Turn off "Media Auto-Download" in WhatsApp settings.'
      },
      {
        question: 'Does TikTok use more data than YouTube?',
        answer: 'Yes, TikTok is highly optimized for high-quality video and auto-playing content, which can consume data much faster than traditional browsing.'
      },
      {
        question: 'Why does my phone use data when I am on Wi-Fi?',
        answer: 'Feature like "Wi-Fi Assist" (iPhone) or "Network Acceleration" (Android) might switch back to mobile data if your Wi-Fi signal is weak. Turn these off in settings.'
      },
      {
        question: 'How much data does Netflix use?',
        answer: 'On low quality, Netflix uses about 300MB per hour. On High/4K quality, it can use up to 7GB per hour.'
      },
      {
        question: 'Can a virus cause data loss?',
        answer: 'Yes, some malicious apps can run in the background and send data to external servers. If your usage is unexplained, check your "Data Usage" settings for unfamiliar apps.'
      }
    ]
  },
  {
    slug: 'why-does-my-data-finish-so-fast-south-africa',
    title: 'Why Does My Data Finish So Fast? (SA 2026)',
    metaDescription: 'Find out why mobile data finishes fast in South Africa and how to make it last longer. Learn the main causes, quick fixes, and better bundle choices.',
    h1: 'Why Does My Data Finish So Fast in South Africa? (2026 Guide)',
    intro: 'You are not imagining it: fast data drain is one of the most common mobile problems in South Africa. It affects users across all major networks and is often caused by hidden app behavior, phone settings, or bundle mismatch. The good news is that the cause is usually identifiable and fixable.',
    quickSummaryTitle: 'The Short Version',
    quickSummaryItems: [
      'Background apps can consume data silently through syncing, refresh, and cloud backup.',
      'Social and video apps (TikTok, Instagram, YouTube, Facebook) use much more data than most people expect.',
      'Auto-updates, app downloads, and system updates can wipe out a bundle quickly.',
      'Out-of-bundle usage after expiry can feel like data is disappearing instantly.',
      'Hotspot sharing and wrong bundle choices are common reasons monthly data does not last.'
    ],
    jumpLinksTitle: 'Jump to Section',
    jumpLinks: [
      { label: 'Main causes', anchor: 'cause-background-apps' },
      { label: 'How to check usage', anchor: 'check-data-usage' },
      { label: 'How to reduce usage', anchor: 'reduce-data-usage' },
      { label: 'Choose the right bundle', anchor: 'choose-right-bundle' },
      { label: 'Common signs', anchor: 'common-signs-fast-drain' },
      { label: 'When to contact your network', anchor: 'when-contact-network' },
      { label: 'FAQ', anchor: 'faq' }
    ],
    comparisonType: 'all',
    stepsTitle: 'Why Data Finishes Fast (And What To Do About It)',
    steps: [
      {
        id: 'cause-background-apps',
        title: '1) Background apps are using data without you noticing',
        description: 'Many apps keep syncing in the background: email, cloud photos, messaging media, and notifications. This can consume meaningful data even when you are not actively using your phone. How to check: open your phone\'s data-usage screen and sort by app usage. How to reduce: limit background data for non-essential apps and keep backup/sync on Wi-Fi where possible.'
      },
      {
        id: 'cause-social-video',
        title: '2) Social media and video apps use large amounts of data',
        description: 'Short-video and streaming apps are usually the biggest data consumers. Autoplay and high video quality increase usage quickly. How to reduce: disable autoplay, lower video quality, and turn on data saver settings in TikTok, Instagram, Facebook, YouTube, and similar apps.'
      },
      {
        id: 'cause-auto-updates',
        title: '3) App updates and phone downloads can drain data quickly',
        description: 'Play Store/App Store updates, operating system updates, and auto-downloads can use large data blocks in a short time. How to reduce: set app updates and system updates to Wi-Fi only, and disable automatic media downloads in messaging apps.'
      },
      {
        id: 'cause-wifi-switch',
        title: '4) Your phone may be using mobile data instead of Wi-Fi',
        description: 'If Wi-Fi drops or the signal is weak, your phone can fall back to mobile data. This is easy to miss during streaming or downloads. Check Wi-Fi stability and disable settings that automatically switch to mobile data when Wi-Fi quality drops.'
      },
      {
        id: 'cause-hotspot',
        title: '5) Hotspot and tethering can consume data very fast',
        description: 'Sharing data with laptops, TVs, or other devices increases usage dramatically. Software updates, video streaming, and cloud syncing on connected devices can finish a bundle quickly. If you use hotspot often, monitor connected-device usage and consider higher bundle sizes.'
      },
      {
        id: 'cause-out-of-bundle',
        title: '6) Out-of-bundle usage after expiry is a major cost risk',
        description: 'When your bundle expires or runs out, continued usage may be billed differently depending on your settings and network behavior. This is one reason people feel data or airtime disappears instantly. Check balance before heavy usage and top up proactively to avoid expensive fallback usage.'
      },
      {
        id: 'cause-wrong-bundle',
        title: '7) You may be using the wrong type of bundle for your usage',
        description: 'Social bundles, night bundles, and standard anytime bundles solve different needs. If your bundle type does not match your behavior, data drains quickly and value drops. Also check validity windows: short validity bundles can force repeated repurchases that feel like “fast data loss.”'
      },
      {
        id: 'check-data-usage',
        title: 'How to Check What Is Using Your Data',
        description: 'Use your phone data-usage dashboard to identify top apps and compare weekly patterns. Check usage after major updates, social-video sessions, and hotspot sessions. Pair this with regular USSD or app-based balance checks so you can spot abnormal usage early.'
      },
      {
        id: 'reduce-data-usage',
        title: 'How to Make Your Data Last Longer (Checklist)',
        description: 'Use this practical checklist: (1) turn off background data for non-essential apps, (2) lower streaming quality, (3) disable autoplay, (4) set all updates to Wi-Fi only, (5) avoid uncontrolled hotspot sessions, (6) check balance frequently, and (7) review app usage weekly.'
      },
      {
        id: 'choose-right-bundle',
        title: 'Choosing the Right Data Bundle for Your Usage',
        description: 'Match bundle size to real monthly behavior instead of buying too small and topping up repeatedly. Light users may fit 2GB to 5GB, moderate users often need 10GB, and heavier users may require 15GB to 50GB or more. Correct bundle matching is one of the easiest ways to reduce telecom spend.'
      },
      {
        id: 'common-signs-fast-drain',
        title: 'Common Signs Your Data Is Being Used Too Fast',
        description: 'Typical warning signs include data finishing in a day, overnight drops, sudden loss after social-media sessions, or rapid depletion soon after bundle purchase. These patterns usually indicate background activity, high video usage, updates, hotspot usage, or bundle mismatch.'
      },
      {
        id: 'when-contact-network',
        title: 'When Should You Contact Your Network?',
        description: 'Contact support if usage appears inconsistent with your behavior, if you suspect billing or activation issues, or if deductions continue after you changed settings and usage habits. Ask for a usage breakdown so you can verify where consumption is happening.'
      }
    ],
    commonMistakesTitle: 'Common Data-Drain Mistakes',
    commonMistakes: [
      {
        title: 'Assuming phone idle means zero data use',
        description: 'Background syncing and app refresh can still consume data while your screen is off.'
      },
      {
        title: 'Watching social video on default settings',
        description: 'Autoplay and HD quality can use far more data than expected.'
      },
      {
        title: 'Keeping updates on mobile data',
        description: 'Automatic app and system updates can finish small bundles quickly.'
      },
      {
        title: 'Underbuying bundles every month',
        description: 'Repeated top-ups often cost more than buying the right size once.'
      }
    ],
    nextStepsTitle: 'Useful Next Steps on DataCost',
    nextSteps: [
      { href: '/fix/mobile-data-on-but-not-working/', label: 'Mobile Data On But Not Working', description: 'Use the quick fix if signal shows but browsing still fails.', action: 'route' },
      { href: '/fix/lte-router-connected-no-internet/', label: 'LTE Router Connected but No Internet', description: 'Use this if the data drain issue is happening through a router.', action: 'route' },
      { href: '/guides/why-is-my-airtime-disappearing-south-africa/', label: 'Why Is My Airtime Disappearing?', description: 'Diagnose airtime deductions and out-of-bundle risk.', action: 'guide', slug: 'why-is-my-airtime-disappearing-south-africa' },
      { href: '/guides/stop-wasp-subscriptions-south-africa/', label: 'How to Stop WASP / VAS Charges', description: 'Rule out recurring subscription deductions.', action: 'guide', slug: 'stop-wasp-subscriptions-south-africa' },
      { href: '/guides/stop-wasp-subscriptions-south-africa/', label: 'Stop WASP Subscriptions', description: 'Use the full cancellation steps if needed.', action: 'route' },
      { href: '/guides/how-to-check-data-balance/', label: 'How to Check Data Balance', description: 'Track data before and after heavy usage periods.', action: 'guide', slug: 'how-to-check-data-balance' },
      { href: '/ussd-codes-south-africa/', label: 'South Africa USSD Codes Hub', description: 'Find fast balance and self-service codes.', action: 'route' },
      { href: '/mtn-ussd-codes/', label: 'MTN USSD Codes', description: 'Quick MTN balance and service shortcuts.', action: 'route' },
      { href: '/vodacom-ussd-codes/', label: 'Vodacom USSD Codes', description: 'Quick Vodacom balance and service shortcuts.', action: 'route' },
      { href: '/telkom-ussd-codes/', label: 'Telkom USSD Codes', description: 'Quick Telkom balance and service shortcuts.', action: 'route' },
      { href: '/cell-c-ussd-codes/', label: 'Cell C USSD Codes', description: 'Quick Cell C balance and service shortcuts.', action: 'route' },
      { href: '/guides/cheapest-data-south-africa/', label: 'Cheapest Data in South Africa', description: 'Compare better overall bundle value.', action: 'route' },
      { href: '/best-data-deals-south-africa/', label: 'Best Data Deals in South Africa', description: 'Find stronger monthly and prepaid value.', action: 'guide', slug: 'best-data-deals-south-africa' },
      { href: '/guides/cheapest-2gb-data-south-africa/', label: 'Cheapest 2GB Data', description: 'For light monthly usage.', action: 'route' },
      { href: '/guides/cheapest-5gb-data-south-africa/', label: 'Cheapest 5GB Data', description: 'For moderate monthly usage.', action: 'route' },
      { href: '/guides/cheapest-10gb-data-south-africa/', label: 'Cheapest 10GB Data', description: 'Mainstream monthly benchmark.', action: 'route' },
      { href: '/guides/cheapest-20gb-data-south-africa/', label: 'Cheapest 20GB Data', description: 'Higher regular-usage option.', action: 'route' },
      { href: '/guides/cheapest-50gb-data-south-africa/', label: 'Cheapest 50GB Data', description: 'Heavy and hotspot-focused usage.', action: 'route' }
    ],
    faq: [
      {
        question: 'Why does my data run out so fast?',
        answer: 'The most common causes are background app activity, social/video usage, auto-updates, hotspot sharing, and bundle mismatch.'
      },
      {
        question: 'Which apps usually use the most mobile data?',
        answer: 'Video and social platforms like TikTok, Instagram, YouTube, and Facebook usually consume the most data.'
      },
      {
        question: 'How do I check what is using my data?',
        answer: 'Use your phone data-usage settings to view per-app consumption and monitor weekly trends.'
      },
      {
        question: 'How do I make my data last longer?',
        answer: 'Limit background data, lower video quality, disable autoplay and auto-updates on mobile data, and check balance frequently.'
      },
      {
        question: 'Can my network be charging me incorrectly?',
        answer: 'If usage seems inconsistent with your behavior after applying fixes, contact support and request a detailed usage or billing breakdown.'
      },
      {
        question: 'Does hotspot usage finish data faster?',
        answer: 'Yes. Hotspot sessions can consume large amounts quickly, especially when connected devices stream video or run updates.'
      },
      {
        question: 'Is choosing the right bundle size really that important?',
        answer: 'Yes. Consistently underbuying often causes repeat top-ups and higher monthly spend.'
      }
    ]
  },
  {
    slug: 'why-is-my-airtime-disappearing-south-africa',
    title: 'Why Is My Airtime Disappearing? Stop WASP & Data Charges',
    metaDescription: 'Find out why airtime disappears on MTN, Vodacom, Telkom or Cell C. Check WASP subscriptions, out-of-bundle data and premium SMS charges.',
    h1: 'Why Is My Airtime Disappearing? Stop WASP & Data Charges',
    intro: 'If your airtime keeps dropping on MTN, Vodacom, Telkom, or Cell C, check out-of-bundle data first, then rule out WASP subscriptions, premium SMS charges, background app usage, and airtime advance repayment.',
    quickSummaryTitle: 'The Short Version',
    quickSummaryItems: [
      'Airtime often disappears when your data bundle runs out and your phone continues browsing at out-of-bundle rates.',
      'Background apps, auto-updates, and cloud syncing can quietly use mobile data and drain prepaid airtime.',
      'Video-heavy social apps like TikTok, Instagram, Facebook, and YouTube can consume airtime much faster than expected.',
      'Some users have active WASP, value-added, or premium SMS subscriptions that deduct small recurring amounts.',
      'You can reduce losses quickly by checking balances often, using the right bundle type, and saving key USSD codes.'
    ],
    jumpLinksTitle: 'Jump to Causes',
    jumpLinks: [
      { label: 'Using airtime after data runs out', anchor: 'cause-oob-airtime' },
      { label: 'Background apps using data', anchor: 'cause-background-apps' },
      { label: 'Auto-updates and downloads', anchor: 'cause-auto-updates' },
      { label: 'Social video apps burning airtime', anchor: 'cause-social-video' },
      { label: 'Subscriptions and WASP charges', anchor: 'cause-wasp' },
      { label: 'Wrong bundle type for your usage', anchor: 'cause-wrong-bundle' },
      { label: 'How to stop airtime disappearing', anchor: 'how-to-stop' },
      { label: 'When to contact your network', anchor: 'when-contact-network' }
    ],
    comparisonType: 'all',
    stepsTitle: 'Main Reasons Airtime Disappears (And How to Fix Each One)',
    steps: [
      {
        id: 'cause-oob-airtime',
        title: '1) Your phone is using airtime after your data bundle runs out',
        description: 'This can cause prepaid airtime loss in South Africa. If out-of-bundle use is enabled or allowed on the line, traffic after a data bundle expires or finishes may be charged from airtime. Check your current data balance first, then buy a bundle before browsing again. Use your network\'s current self-service or support channel to review out-of-bundle controls or request a spend block.'
      },
      {
        id: 'cause-background-apps',
        title: '2) Background apps are using mobile data without you noticing',
        description: 'Messaging apps, email sync, cloud photo sync, and system services can use data in the background even when your screen is off. Open your phone data-usage settings and identify which apps are consuming the most. Restrict background data for non-essential apps and keep large sync jobs on Wi-Fi.'
      },
      {
        id: 'cause-auto-updates',
        title: '3) Auto-updates, app installs, and phone downloads can eat airtime fast',
        description: 'App-store updates, operating-system patches, and media auto-downloads are often large and can wipe out airtime quickly. Set app updates, OS updates, backups, and downloads to Wi-Fi only. If you must update on mobile data, do it only after confirming you still have enough active bundle balance.'
      },
      {
        id: 'cause-social-video',
        title: '4) TikTok, Facebook, Instagram and YouTube can burn through airtime quickly',
        description: 'Autoplay and high-quality video use far more data than many prepaid users expect. If your airtime drops right after social browsing, this is usually the reason. Turn off autoplay, lower video quality, and use data-saver modes in each app to stretch your spend.'
      },
      {
        id: 'cause-wasp',
        title: '5) You may have an active subscription or WASP / VAS charge',
        description: 'Some users have premium value-added services that deduct small amounts daily or weekly. These can look like random airtime loss if you are not checking transaction history often. Review your deductions, check for active subscriptions, and cancel anything you do not recognize through official network support channels.'
      },
      {
        id: 'cause-wrong-bundle',
        title: '6) You may be buying the wrong bundle for how you actually use your phone',
        description: 'A cheap-looking bundle is not always good value if it does not match your usage pattern. For example, social bundles may not cover general browsing, and night bundles are poor for daytime use. Choose bundle types based on your real behavior: anytime, social, chat, or night usage.'
      },
      {
        id: 'cause-balance-check',
        title: '7) You may not be checking your balance often enough',
        description: 'Many users only notice the problem once airtime is already gone. Check airtime and data balance before heavy sessions and after bundle purchases so you can catch unexpected deductions early. Saving your key USSD codes makes this a 10-second habit instead of a guess.'
      },
      {
        id: 'how-to-stop',
        title: 'How to Stop Airtime Disappearing: Practical Action Plan',
        description: 'Use this checklist today: (1) confirm whether your bundle expired, (2) review app-level data usage, (3) switch all updates/downloads to Wi-Fi only, (4) disable autoplay in social apps, (5) review active subscriptions or WASP charges, (6) move to a bundle type that matches your usage, and (7) save your balance-check USSD codes for quick monitoring.'
      },
      {
        id: 'common-signs',
        title: 'Common Signs Your Airtime Is Being Wasted',
        description: 'Look for patterns like airtime dropping overnight, balance falling right after social-media use, deductions soon after bundle expiry, or sudden drops after app updates. These signs usually point to out-of-bundle use, background data, or recurring subscription deductions.'
      },
      {
        id: 'when-contact-network',
        title: 'When Should You Contact Your Network?',
        description: 'Escalate to your network if deductions keep happening after you applied these fixes, if bundle activation looks incorrect, or if charges are unclear. Ask for a usage or billing breakdown and request help with out-of-bundle controls, subscription checks, and account-level spend settings.'
      }
    ],
    commonMistakesTitle: 'Common Airtime Mistakes That Cause Repeat Losses',
    commonMistakes: [
      {
        title: 'Browsing after bundle expiry',
        description: 'Continuing to browse after a bundle finishes can charge airtime at out-of-bundle rates if that use is enabled or allowed on the line.'
      },
      {
        title: 'Confusing airtime and data bundle behavior',
        description: 'Airtime is wallet value, not a data plan. If not converted to a bundle first, internet use can become expensive very quickly.'
      },
      {
        title: 'Ignoring subscription deductions',
        description: 'Small recurring WASP or value-added charges are easy to miss unless you regularly check transaction details.'
      },
      {
        title: 'Buying bundles without comparing usage fit',
        description: 'Picking the first visible bundle often leads to poor value. Match bundles to how and when you actually use your phone.'
      }
    ],
    nextStepsTitle: 'Useful Next Steps on DataCost',
    nextSteps: [
      { href: '/guides/', label: 'Guides Hub', description: 'Browse more telecom problem-solving and money-saving guides.', action: 'route' },
      { href: '/guides/cheapest-data-south-africa/', label: 'Cheapest Data in South Africa', description: 'Compare lower-cost options before your next recharge.', action: 'route' },
      { href: '/best-data-deals-south-africa/', label: 'Best Data Deals in South Africa', description: 'Find stronger value bundles by network and use case.', action: 'guide', slug: 'best-data-deals-south-africa' },
      { href: '/guides/prepaid-vs-contract-south-africa/', label: 'Prepaid vs Contract in South Africa', description: 'Choose the right billing model for your spending habits.', action: 'guide', slug: 'prepaid-vs-contract-south-africa' },
      { href: '/guides/how-to-check-data-balance/', label: 'How to Check Data Balance', description: 'Use quick checks to catch problems before airtime is gone.', action: 'guide', slug: 'how-to-check-data-balance' },
      { href: '/ussd-codes-south-africa/', label: 'USSD Codes South Africa', description: 'Get fast balance and bundle-buy shortcuts.', action: 'route' },
      { href: '/mtn-ussd-codes/', label: 'MTN USSD Codes', description: 'Network-specific MTN shortcuts for balances and bundles.', action: 'route' },
      { href: '/vodacom-ussd-codes/', label: 'Vodacom USSD Codes', description: 'Network-specific Vodacom shortcuts for balances and bundles.', action: 'route' },
      { href: '/telkom-ussd-codes/', label: 'Telkom USSD Codes', description: 'Network-specific Telkom shortcuts for balances and bundles.', action: 'route' },
      { href: '/cell-c-ussd-codes/', label: 'Cell C USSD Codes', description: 'Network-specific Cell C shortcuts for balances and bundles.', action: 'route' },
      { href: '/save-ussd-codes/', label: 'Save Important USSD Codes', description: 'Store your key short codes so checks are easy and repeatable.', action: 'route' },
      { href: '/guides/vodacom-vs-mtn-data-prices/', label: 'Vodacom vs MTN Data Prices', description: 'Compare two major networks before buying again.', action: 'route' },
      { href: '/guides/stop-wasp-subscriptions-south-africa/', label: 'How to Stop WASP / VAS Charges', description: 'Understand why subscription deductions happen and how to prevent them.', action: 'guide', slug: 'stop-wasp-subscriptions-south-africa' },
      { href: '/guides/stop-wasp-subscriptions-south-africa/', label: 'Stop WASP Subscriptions in South Africa', description: 'Practical steps to identify and stop unwanted premium deductions.', action: 'route' }
    ],
    faq: [
      {
        question: 'Why does my airtime disappear even when I am not using my phone?',
        answer: 'Background app activity, syncing, updates, and recurring subscriptions can use data or deduct airtime without active screen use.'
      },
      {
        question: 'Can my phone use airtime instead of my data bundle?',
        answer: 'Yes. If your bundle runs out or expires, data sessions can continue on airtime at out-of-bundle rates unless settings or controls prevent it.'
      },
      {
        question: 'How do I stop my airtime from disappearing?',
        answer: 'Check bundle status first, limit background data, disable auto-updates on mobile data, switch off autoplay in social apps, and review active subscriptions.'
      },
      {
        question: 'How do I check if I have a subscription taking my airtime?',
        answer: 'Review your deduction history and ask your network support team to list active value-added or premium services on your number.'
      },
      {
        question: 'Which apps usually use the most airtime or mobile data?',
        answer: 'Video-heavy apps such as TikTok, YouTube, Instagram, and Facebook are usually the biggest drivers of fast airtime and data depletion.'
      },
      {
        question: 'Why does my airtime disappear after my bundle finishes?',
        answer: 'If out-of-bundle usage is enabled or allowed on your line, continued internet use after a bundle ends can be deducted from airtime. Check your line settings and usage history before assuming this is the cause.'
      },
      {
        question: 'How do I check my balance on MTN, Vodacom, Telkom, or Cell C?',
        answer: 'Use each network\'s USSD balance code from the South Africa USSD hub or the dedicated network-specific USSD pages on DataCost.'
      }
    ]
  },
  {
    slug: 'how-to-stop-wasp-vas-charges-south-africa',
    title: 'Stop WASP / VAS Charges South Africa (2026)',
    metaDescription: 'Learn what WASP and VAS charges are, why they take your airtime, how to check for them, how to stop them, and what to do if the deductions continue.',
    h1: 'How to Stop Unwanted WASP / VAS Charges in South Africa (2026)',
    intro: 'If your airtime keeps dropping in small repeated amounts, unwanted subscription billing may be the reason. This guide explains how WASP and VAS charges work in South Africa, how to diagnose them, and how to stop and prevent them across Vodacom, MTN, Telkom, and Cell C.',
    quickSummaryTitle: 'The Short Version',
    quickSummaryItems: [
      'Unwanted airtime deductions are often linked to recurring subscription-style mobile services.',
      'Many users only notice the issue after repeated small deductions over several days.',
      'In most cases you can check active services, stop them, and request a block to prevent future charges.',
      'Not every charge is fraudulent, but unclear or unexpected deductions should always be reviewed quickly.',
      'If charges continue after cancellation attempts, escalate through your network support process and, where relevant, WASPA channels.'
    ],
    jumpLinksTitle: 'On This Page',
    jumpLinks: [
      { label: 'What is WASP / VAS?', anchor: 'what-is-wasp-vas' },
      { label: 'Why these charges happen', anchor: 'why-charges-happen' },
      { label: 'Signs you may be subscribed', anchor: 'signs-subscribed' },
      { label: 'How to check subscriptions', anchor: 'check-subscriptions' },
      { label: 'How to stop charges', anchor: 'stop-charges-summary' },
      { label: 'How to prevent it', anchor: 'prevent-future-charges' },
      { label: 'What is WASPA?', anchor: 'what-is-waspa' },
      { label: 'If charges continue', anchor: 'charges-continue' },
      { label: 'Common networks affected', anchor: 'common-networks-affected' },
      { label: 'FAQ', anchor: 'faq' }
    ],
    comparisonType: 'all',
    stepsTitle: 'Unwanted WASP / VAS Charges: What To Check and What To Do',
    steps: [
      {
        id: 'what-is-wasp-vas',
        title: '1) What is a WASP / VAS charge?',
        description: 'WASP means Wireless Application Service Provider, and VAS means Value Added Services. These can include paid alerts, games, entertainment content, quizzes, and other premium mobile services billed through your airtime or mobile account. For many users, the main issue is not the label - it is understanding what service is deducting money and why.'
      },
      {
        id: 'why-charges-happen',
        title: '2) Why do these charges happen?',
        description: 'Common causes include accidental opt-ins, clicking subscription-style ads, entering a number on a promo page, misunderstanding confirmation flows, or older subscriptions that stayed active. In many cases users did not intentionally plan ongoing billing, but the service remains active until cancelled.'
      },
      {
        id: 'signs-subscribed',
        title: '3) Signs you may have an active WASP or VAS subscription',
        description: 'Look for repeating small deductions, airtime dropping every day or every few days, SMS messages about services you do not remember joining, balance falling when phone usage is low, or airtime disappearing soon after top-up. These patterns usually point to recurring service billing rather than one-off usage.'
      },
      {
        id: 'check-subscriptions',
        title: '4) How to check if you have active subscriptions',
        description: 'Start by checking recent deductions and SMS history. Then use your network self-service or USSD menus to review active services and premium billing entries. Keep records of what you find so you can compare before and after cancellation attempts. This is usually the fastest way to confirm whether recurring subscription billing is active on your line.'
      },
      {
        id: 'stop-charges-summary',
        title: '5) How to stop WASP / VAS charges (summary)',
        description: 'In most cases, you need to identify active services, cancel each one, and request a future content or premium-service block where available. Keep confirmation messages and monitor your airtime for at least 24 to 48 hours. For full network-by-network cancellation actions, use our dedicated step-by-step page: /guides/stop-wasp-subscriptions-south-africa/.'
      },
      {
        id: 'prevent-future-charges',
        title: '6) How to prevent this from happening again',
        description: 'Avoid entering your number on unknown pages, be cautious with "free prize" or promo-style links, review subscription terms before confirming, and monitor airtime soon after top-ups. Regular checks reduce the chance of unnoticed recurring deductions and help you spot issues early.'
      },
      {
        id: 'what-is-waspa',
        title: '7) What is WASPA and how does it relate to subscriptions?',
        description: 'WASPA is the Wireless Application Service Providers\' Association of South Africa. It is an industry body linked to conduct and standards for member providers in the mobile content and subscription space. For consumers, WASPA is relevant for understanding expected transparency and cancellation standards, and can be a useful escalation reference when issues remain unresolved after normal support channels. You can learn more via the official WASPA website.'
      },
      {
        id: 'charges-continue',
        title: '8) What to do if charges continue after cancellation attempts',
        description: 'If deductions continue, contact network support and request a detailed billing breakdown, ask for premium/content-service blocking on your line, and keep all cancellation records. If the issue is still unresolved after reasonable attempts, escalate through the appropriate formal complaint route with complete evidence.'
      },
      {
        id: 'common-networks-affected',
        title: '9) Common networks affected',
        description: 'Users across Vodacom, MTN, Telkom, and Cell C can run into subscription-billing confusion. The practical approach is the same across networks: check active services, stop anything unwanted, monitor deductions, and escalate with records if the issue continues.'
      }
    ],
    commonMistakesTitle: 'Common Mistakes That Keep WASP / VAS Charges Active',
    commonMistakes: [
      {
        title: 'Ignoring repeated small deductions',
        description: 'Small recurring charges are easy to miss, but over time they create meaningful airtime loss.'
      },
      {
        title: 'Cancelling once and not re-checking',
        description: 'Always verify that no active services remain and monitor deductions for at least 24 to 48 hours.'
      },
      {
        title: 'Not keeping proof of cancellation',
        description: 'Confirmation SMS records and timestamps are useful if you need to escalate with support.'
      },
      {
        title: 'Treating every deduction as data usage',
        description: 'Not all airtime loss is data-related. Subscription billing often looks different from normal internet usage.'
      }
    ],
    nextStepsTitle: 'Need the Exact Actions? Use These Pages',
    nextSteps: [
      { href: '/fix/stop-wasp-services-vodacom/', label: 'Stop WASP Services on Vodacom', description: 'Vodacom-specific quick checks for premium-service deductions.', action: 'route' },
      { href: '/fix/airtime-disappearing-south-africa/', label: 'Airtime Disappearing Quick Fix', description: 'Use this when the exact deduction source is still unclear.', action: 'route' },
      { href: '/guides/stop-wasp-subscriptions-south-africa/', label: 'Stop WASP Subscriptions (Full Step-by-Step)', description: 'Use this for the detailed cancellation workflow by network.', action: 'route' },
      { href: '/guides/why-is-my-airtime-disappearing-south-africa/', label: 'Why Is My Airtime Disappearing?', description: 'Broader troubleshooting guide for recurring airtime loss.', action: 'guide', slug: 'why-is-my-airtime-disappearing-south-africa' },
      { href: '/ussd-codes-south-africa/', label: 'South Africa USSD Codes Hub', description: 'Find balance and self-service codes quickly.', action: 'route' },
      { href: '/mtn-ussd-codes/', label: 'MTN USSD Codes', description: 'Check MTN service and balance shortcuts.', action: 'route' },
      { href: '/vodacom-ussd-codes/', label: 'Vodacom USSD Codes', description: 'Check Vodacom service and balance shortcuts.', action: 'route' },
      { href: '/telkom-ussd-codes/', label: 'Telkom USSD Codes', description: 'Check Telkom service and balance shortcuts.', action: 'route' },
      { href: '/cell-c-ussd-codes/', label: 'Cell C USSD Codes', description: 'Check Cell C service and balance shortcuts.', action: 'route' },
      { href: '/save-ussd-codes/', label: 'Save Important USSD Codes', description: 'Keep key short codes handy on your phone.', action: 'route' },
      { href: '/guides/how-to-check-data-balance/', label: 'How to Check Data Balance', description: 'Separate data drain from subscription deductions.', action: 'guide', slug: 'how-to-check-data-balance' },
      { href: '/guides/cheapest-data-south-africa/', label: 'Cheapest Data in South Africa', description: 'Compare better-value bundles once charges are under control.', action: 'route' },
      { href: '/best-data-deals-south-africa/', label: 'Best Data Deals in South Africa', description: 'Find practical data options after fixing deductions.', action: 'guide', slug: 'best-data-deals-south-africa' },
      { href: '/network/', label: 'Network Comparison Hub', description: 'Browse network pages and support context.', action: 'route' },
      { href: 'https://waspa.org.za/', label: 'WASPA Official Website', description: 'Reference industry guidance and complaint information where applicable.', action: 'route' }
    ],
    faq: [
      {
        question: 'What is a WASP subscription?',
        answer: 'A WASP subscription is a mobile content or premium service billed through your airtime or account, often as recurring deductions.'
      },
      {
        question: 'Why is my airtime disappearing every day?',
        answer: 'Daily airtime drops are commonly linked to recurring subscriptions, out-of-bundle usage, or other repeated deductions. Check active services and recent billing entries first.'
      },
      {
        question: 'How do I stop unwanted subscriptions in South Africa?',
        answer: 'Identify active services, cancel them, and request a content-service block if available. Then use our full cancellation guide for network-specific steps.'
      },
      {
        question: 'How do I check if I have a WASP or VAS charge?',
        answer: 'Review your recent deductions and SMS history, then check active services in your network\'s self-service or USSD menu.'
      },
      {
        question: 'Can I block mobile subscription services?',
        answer: 'Many users can request a content or premium-service block through network support channels. Availability can vary by network and account type.'
      },
      {
        question: 'Are WASP services scams?',
        answer: 'Not all WASP or VAS services are scams. The issue is usually unwanted, unclear, or forgotten recurring billing, which should be checked and cancelled promptly.'
      },
      {
        question: 'What is the difference between WASP and VAS?',
        answer: 'WASP refers to providers of certain mobile services, while VAS refers more broadly to value-added services. In practice, users mostly care about whether a service is charging their airtime repeatedly.'
      },
      {
        question: 'Can I complain to WASPA?',
        answer: 'If you have checked services, tried cancellation, and contacted support but the issue remains unresolved, WASPA may be a relevant escalation channel for applicable cases.'
      }
    ]
  },
  {
    slug: 'airtime-data-saving-tips-south-africa',
    title: 'How to Save Airtime & Mobile Data in South Africa (2026)',
    metaDescription: 'Make airtime and mobile data last longer with a South African checklist for bundle expiry, Android Data Saver, iPhone Low Data Mode and app usage.',
    h1: 'How to Save Airtime and Mobile Data in South Africa',
    intro: 'Start with the checks that prevent the biggest losses: confirm whether a bundle is active, check which apps used the data, and turn on the phone’s built-in data-saving mode. Then use the 15-step checklist below to make the change last.',
    quickSummaryTitle: 'The Short Version',
    quickSummaryItems: [
      'Check the active bundle, remaining balance and expiry before changing settings; this separates normal usage from out-of-bundle charging.',
      'On Android, turn on Data Saver and allow unrestricted background access only for essential apps. On iPhone, use Low Data Mode for the active SIM.',
      'Set app updates, photo backups and large downloads to Wi-Fi, and reduce video quality or autoplay inside the apps you use most.',
      'Check your operator’s out-of-bundle setting. The available control depends on the network, plan and customer profile.',
      'Review usage after seven days, then buy a bundle whose validity and included apps match the pattern you actually measured.'
    ],
    jumpLinksTitle: 'Jump to Tips',
    jumpLinks: [
      { label: 'Out-of-bundle protection tips', anchor: 'tip-1-oob-stop' },
      { label: 'USSD and quick-access tips', anchor: 'tip-5-save-ussd' },
      { label: 'Bundle buying strategy tips', anchor: 'tip-3-match-bundle-type' },
      { label: 'App and phone data-saving tips', anchor: 'tip-7-track-app-usage' },
      { label: 'Scam and fraud avoidance tips', anchor: 'tip-14-scam-check' },
      { label: 'Common mistakes', anchor: 'common-mistakes' },
      { label: 'Find cheaper options', anchor: 'find-cheaper-options' }
    ],
    comparisonType: 'all',
    stepsTitle: '15 Practical Tips to Make Airtime and Data Last Longer',
    steps: [
      {
        id: 'tip-1-oob-stop',
        title: '1) Check the bundle before assuming the phone is wasting data',
        description: 'Confirm the remaining balance, expiry time and which bundle is active in the official app, USSD menu or account portal. If the bundle has expired or does not cover the app you used, mobile traffic may draw from another balance or airtime depending on your plan and out-of-bundle setting.'
      },
      {
        id: 'tip-2-buy-bundle-first',
        title: '2) Buy a bundle before you use internet on prepaid',
        description: 'Airtime and data are not the same thing. Airtime is cash value; data is discounted internet volume. Convert airtime to a proper bundle first so you do not pay high out-of-bundle rates.'
      },
      {
        id: 'tip-3-match-bundle-type',
        title: '3) Match bundle type to your actual usage',
        description: 'If you mostly chat, a social or chat bundle can be cheaper. If you browse across many apps, you need anytime data. If you download at night, use night bundles. Buy for behavior, not habit.'
      },
      {
        id: 'tip-4-validity-before-volume',
        title: '4) Check validity first, then GB size',
        description: 'A cheap-looking bundle with short validity can force repeat purchases, which raises your monthly spend. Always check expiry window before buying, especially on daily and promo bundles.'
      },
      {
        id: 'tip-5-save-ussd',
        title: '5) Save key USSD codes in your contacts',
        description: 'Keep the current balance and bundle-buying shortcuts for your network one tap away. Codes and menus can change, so use the operator app or support channel if a saved code no longer returns the expected option.'
      },
      {
        id: 'tip-6-weekly-balance-check',
        title: '6) Check data balance and expiry on a routine',
        description: 'A quick USSD check once or twice a week is enough for most people. The goal is to catch low balance early, not after your airtime has already started disappearing.'
      },
      {
        id: 'tip-7-track-app-usage',
        title: '7) Track which apps are using the most mobile data',
        description: 'Open the phone’s mobile-data usage screen and match its date range to the period since your last bundle purchase. Check foreground and background use separately; cloud backup, streaming, app stores and social media are common places to investigate, but the usage screen should decide what you change.'
      },
      {
        id: 'tip-8-background-data',
        title: '8) Turn on Android Data Saver or iPhone Low Data Mode',
        description: 'Android Data Saver restricts most background mobile-data use while allowing exceptions for essential apps. On iPhone, Low Data Mode reduces background activity, automatic downloads and some high-quality streaming. Menu names can differ by Android manufacturer and iPhone carrier settings.'
      },
      {
        id: 'tip-9-autoplay-off',
        title: '9) Disable autoplay on TikTok, Instagram, Facebook, and X',
        description: 'Autoplay silently consumes large amounts of mobile data. Turning it off can extend a small bundle by days, especially for users who scroll often.'
      },
      {
        id: 'tip-10-updates-wifi-only',
        title: '10) Set app updates and cloud backups to Wi-Fi only',
        description: 'System updates and auto-backups can be huge. Keep app-store updates, OS updates, and photo backup on Wi-Fi only unless you intentionally plan for that usage with a large bundle.'
      },
      {
        id: 'tip-11-download-wifi',
        title: '11) Download maps, playlists, and video on Wi-Fi first',
        description: 'Pre-download for commute, travel, or study while on Wi-Fi. Offline maps and media reduce mobile-data bursts during the day when you are on prepaid.'
      },
      {
        id: 'tip-12-data-warning-limit',
        title: '12) Use data warning and hard limit controls on your phone',
        description: 'Where your phone supports it, align the usage cycle with the bundle start date and set a warning below the bundle size. Android implementations may also offer a hard limit; iPhone shows per-app cellular usage but does not provide the same universal hard-cap control.'
      },
      {
        id: 'tip-13-compare-before-buy',
        title: '13) Compare bundles monthly, not once a year',
        description: 'Network promotions shift often in South Africa. Compare at least monthly so you do not stay stuck on an expensive option while better deals exist elsewhere.'
      },
      {
        id: 'tip-14-scam-check',
        title: '14) Ignore “free airtime” messages asking for codes or payment',
        description: 'Scammers often promise free airtime or prize money, then ask for vouchers, OTPs, or personal details. Legit operators do not require you to pay to claim a free reward.'
      },
      {
        id: 'tip-15-spend-review',
        title: '15) Review your monthly airtime and data spend pattern',
        description: 'After one month, check what you bought most: daily bundles, social bundles, or monthly bundles. Then switch to a simpler plan aligned with your real usage to reduce waste.'
      }
    ],
    commonMistakesTitle: 'Common Airtime and Data Mistakes in South Africa',
    commonMistakes: [
      {
        title: 'Browsing after bundle expiry',
        description: 'Do not assume every plan behaves the same when data ends. Check the out-of-bundle choice on the actual line and treat an expired bundle as a stop signal until you know which balance will be used.'
      },
      {
        title: 'Confusing airtime with data value',
        description: 'Using airtime directly for data is usually expensive. Airtime should be treated as wallet value that you convert into cheaper bundles first.'
      },
      {
        title: 'Ignoring network-specific bundle types',
        description: 'Each network has different social, chat, night, and promo offers. Buying only the first visible bundle can mean paying much more than needed.'
      },
      {
        title: 'Buying based on loyalty, not current value',
        description: 'Brand habit is common, but monthly deal checks often reveal much better value. A quick compare step can significantly lower spend over time.'
      }
    ],
    nextStepsTitle: 'How to Find Cheaper Options on DataCost',
    nextSteps: [
      { href: '/guides/cheapest-data-south-africa/', label: 'Cheapest Data in South Africa', description: 'Market-wide benchmark before you buy.', action: 'route' },
      { href: '/best-data-deals-south-africa/', label: 'Best Data Deals in South Africa', description: 'Find promo-style and high-value bundles.', action: 'guide', slug: 'best-data-deals-south-africa' },
      { href: '/guides/prepaid-vs-contract-south-africa/', label: 'Prepaid vs Contract in South Africa', description: 'Choose the right billing model for your budget.', action: 'guide', slug: 'prepaid-vs-contract-south-africa' },
      { href: '/guides/vodacom-vs-mtn-data-prices/', label: 'Vodacom vs MTN Data Prices', description: 'Compare two major networks side by side.', action: 'route' },
      { href: '/ussd-codes-south-africa/', label: 'South Africa USSD Codes', description: 'Quick access to buy and balance shortcuts.', action: 'route' },
      { href: '/methodology/', label: 'Our Methodology & Trust Pages', description: 'See how DataCost compares telecom pricing.', action: 'route' }
    ],
    faq: [
      {
        question: 'Why does my airtime disappear so quickly when I have no data bundle?',
        answer: 'If mobile data stays on after your bundle ends, usage can be billed at out-of-bundle airtime rates. Buying a bundle first and checking balance regularly is the safest approach.'
      },
      {
        question: 'Is it cheaper to buy data bundles than using airtime directly for internet?',
        answer: 'Yes. In almost all cases, buying a bundle gives far better value per MB or GB than raw airtime browsing.'
      },
      {
        question: 'Do social bundles save money in South Africa?',
        answer: 'They can save money if your usage is mostly within supported apps. They are not ideal for general browsing, updates, or video outside included platforms.'
      },
      {
        question: 'What is the easiest way to stop out-of-bundle charges?',
        answer: 'Check the out-of-bundle setting for the actual SIM, monitor bundle balance and expiry, and stop mobile-data use when the bundle is depleted until the line’s charging behaviour is clear. Available controls vary by operator, plan and customer profile.'
      },
      {
        question: 'Are free airtime prize messages trustworthy?',
        answer: 'Treat unexpected prize messages as suspicious if they request payment, vouchers, OTPs, PINs, or personal codes. Verify only through official network channels.'
      },
      {
        question: 'How often should I compare data prices?',
        answer: 'A monthly check is practical for most prepaid users because promotions and bundle menus change frequently.'
      }
    ],
    reviewDueDate: '2026-10-30',
    sourceSummary: 'Official Android and Apple data-saving guidance, plus current Vodacom and MTN bundle and out-of-bundle terms. Operator controls may vary by plan and customer profile.',
    officialSources: [
      {
        label: 'Google: Use less mobile data with Data Saver',
        href: 'https://support.google.com/pixelphone/answer/7055392?hl=en',
        note: 'Primary guidance for Android Data Saver, background restrictions and unrestricted-data exceptions.'
      },
      {
        label: 'Apple: Use Low Data Mode',
        href: 'https://support.apple.com/en-za/102433',
        note: 'Primary guidance for reducing background activity, automatic downloads, backups and streaming data on iPhone.'
      },
      {
        label: 'Vodacom: Out-of-Bundle Data Limit Lock',
        href: 'https://www.vodacom.co.za/vodacom/terms/incontrol',
        note: 'Official terms for Vodacom out-of-bundle data controls; availability and behaviour depend on the service and line.'
      },
      {
        label: 'MTN: Internet bundle terms',
        href: 'https://www.mtn.co.za/home/terms-and-conditions/content/mtn-internet-bundles',
        note: 'Official bundle rules covering validity, depletion and out-of-bundle treatment for applicable MTN products.'
      }
    ]
  },
  {
    slug: 'how-to-check-data-balance',
    title: 'How to Check Data Balance: MTN, Vodacom, Telkom and Cell C',
    metaDescription: 'Check data balance on MTN, Vodacom, Telkom or Cell C. Compare the main USSD routes, then open the network-specific guide for detailed steps.',
    h1: 'How to Check Data Balance on South African Networks',
    intro: 'Use this all-network guide to compare how to check data balance on MTN, Vodacom, Telkom, and Cell C. Start with the operator summary below, then use the network-specific link when you need a detailed balance workflow rather than a cross-network comparison.',
    quickSummaryTitle: 'Choose Your Network',
    quickSummaryItems: [
      'For an MTN data balance check, use the dedicated MTN guide or MTN USSD reference linked below.',
      'For Vodacom data or airtime balance, use the dedicated Vodacom balance workflow linked below.',
      'For Telkom or Cell C, use the matching network USSD page for operator-specific balance shortcuts.',
      'Stay on this page when you want to compare the main balance routes across South African networks.'
    ],
    comparisonType: 'all',
    stepsTitle: 'USSD Balance Codes by Operator',
    steps: [
      {
        title: 'Check Vodacom Balance',
        description: 'Dial *136# for a quick summary or *135# and select "Balances" for a detailed view of your data, airtime, and SMS bundles.'
      },
      {
        title: 'Check MTN Balance',
        description: 'Dial *136*1# to see your data and airtime balances instantly on your screen.'
      },
      {
        title: 'Check Telkom Balance',
        description: 'Dial *188# from your Telkom SIM to check data and airtime balances. On a dual-SIM phone, choose the Telkom line. Use the Telkom balance and USSD guide below for alternatives and other shortcuts.'
      },
      {
        title: 'Check Cell C Balance',
        description: 'Dial *101# or *147# to view your remaining data and airtime.'
      }
    ],
    nextStepsTitle: 'Network-Specific Balance Guides',
    nextSteps: [
      { href: '/guides/how-to-check-mtn-data-balance/', label: 'How to Check MTN Data Balance', description: 'Use the MTN-specific data balance workflow.', action: 'guide', slug: 'how-to-check-mtn-data-balance' },
      { href: '/mtn-ussd-codes/', label: 'MTN USSD Codes', description: 'Open the broader MTN balance and self-service reference.', action: 'route' },
      { href: '/guides/how-to-check-vodacom-airtime-balance/', label: 'How to Check Balance on Vodacom', description: 'Use the dedicated Vodacom balance walkthrough.', action: 'guide', slug: 'how-to-check-vodacom-airtime-balance' },
      { href: '/vodacom-ussd-codes/', label: 'Vodacom USSD Codes', description: 'Open the wider Vodacom shortcut reference.', action: 'route' },
      { href: '/telkom-ussd-codes/', label: 'How to Check Data Balance on Telkom', description: 'Find the *188# balance code, alternatives and Telkom self-service shortcuts.', action: 'route' },
      { href: '/cell-c-ussd-codes/', label: 'Cell C Balance and USSD Codes', description: 'Use the Cell C-specific balance reference.', action: 'route' }
    ],
    faq: [
      {
        question: 'Is it free to check my data balance?',
        answer: 'The main balance codes listed here are generally provided as operator self-service channels, but confirm the prompt or operator terms for any different or third-party USSD string.'
      },
      {
        question: 'Why is my data balance not updating?',
        answer: 'There is sometimes a small delay (a few minutes) between using data and it reflecting on the USSD menu. Try restarting your phone or waiting 5 minutes.'
      },
      {
        question: 'Can I check my balance on a router?',
        answer: 'Yes, you can log in to your router\'s web interface (usually 192.168.8.1) or use the network\'s app on your phone if it is linked to the router\'s SIM.'
      },
      {
        question: 'What is an off-peak or night-data balance?',
        answer: 'It is a separate allocation usable only during that product’s stated window. Vodacom Night Owl, MTN Night Express and Telkom Night Surfer use different hours and depletion rules, so check the exact bundle terms.'
      },
      {
        question: 'How do I see which apps are using my data?',
        answer: 'On Android: Go to Settings > Network & Internet > Data Usage. On iPhone: Go to Settings > Mobile Data.'
      }
    ]
  },
  {
    slug: 'why-is-my-data-disappearing-south-africa',
    title: 'Why Is My Data Disappearing in South Africa?',
    metaDescription: 'Find out why data disappears on Vodacom, MTN, Telkom, or Cell C. Check bundle expiry, app usage, and balance history before buying more data.',
    h1: 'Why Is My Data Disappearing in South Africa?',
    intro: 'If your data keeps disappearing, start by checking bundle expiry, background app usage, and whether your bundle type matches how you actually use your phone. This page gives you the quickest national diagnosis path before you move to network-specific fixes.',
    quickSummaryTitle: 'Quick Answer',
    quickSummaryItems: [
      'Most fast data loss starts with background apps, auto-updates, hotspot use, or a short-validity bundle finishing sooner than expected.',
      'Check phone-level app usage and your network balance history together before you buy more data.',
      'Then use the network-specific pages below for exact balance checks, USSD codes, and self-service fixes.'
    ],
    comparisonType: 'all',
    stepsTitle: 'South Africa Parent Workflow',
    steps: [
      {
        title: 'Start with shared causes',
        description: 'Confirm whether your issue is app behaviour, bundle expiry, out-of-bundle fallback, or subscription-related deductions.'
      },
      {
        title: 'Choose your network fix page',
        description: 'Use the dedicated Vodacom or MTN fix guide for operator-specific controls, tools, and USSD steps.'
      }
    ],
    nextStepsTitle: 'Balance checks and network-specific fixes',
    nextSteps: [
      { href: '/fix/mobile-data-on-but-not-working/', label: 'Mobile Data On But Not Working', description: 'Start here when data shows connected but pages will not load.', action: 'route' },
      { href: '/fix/vodacom-data-not-working/', label: 'Vodacom Data Not Working', description: 'Vodacom-specific checks for APN, balance, signal and account status.', action: 'route' },
      { href: '/fix/mtn-data-not-working/', label: 'MTN Data Not Working', description: 'MTN-specific checks before buying another bundle.', action: 'route' },
      { href: '/guides/how-to-check-data-balance/', label: 'How to Check Data Balance', description: 'Start with a general balance-check workflow before buying again.', action: 'route' },
      { href: '/ussd-codes-south-africa/', label: 'USSD Codes South Africa', description: 'Use the main balance and self-service shortcuts for all major networks.', action: 'route' },
      { href: '/guides/why-is-my-data-disappearing-vodacom/', label: 'Vodacom Data Disappearing Fix Guide', description: 'Vodacom-only causes, USSD checks, and MyVodacom workflow.', action: 'guide', slug: 'why-is-my-data-disappearing-vodacom' },
      { href: '/guides/why-is-my-data-disappearing-mtn/', label: 'MTN Data Disappearing Fix Guide', description: 'MTN-only causes, USSD checks, and MTN app workflow.', action: 'guide', slug: 'why-is-my-data-disappearing-mtn' },
      { href: '/guides/why-is-my-airtime-disappearing-south-africa/', label: 'Why Is My Airtime Disappearing?', description: 'Use this if data loss turns into airtime deductions after expiry.', action: 'route' },
      { href: '/guides/airtime-data-problems-south-africa/', label: 'Airtime & Data Problems Hub', description: 'Open the broader issue cluster for related fixes.', action: 'guide', slug: 'airtime-data-problems-south-africa' }
    ],
    faq: [
      {
        question: 'Is this page network-specific?',
        answer: 'No. This is the South Africa parent page that routes you to network-specific fixes.'
      },
      {
        question: 'Where do I get Vodacom and MTN exact codes?',
        answer: 'Use the dedicated Vodacom and MTN disappearing-data guides linked above.'
      },
      {
        question: 'Can one fix work for all networks?',
        answer: 'Some device-level changes are universal, but USSD and self-service workflows are network-specific.'
      },
      {
        question: 'What should I check first?',
        answer: 'Check recent app usage and confirm bundle validity before buying more data.'
      }
    ]
  },
  {
    slug: 'airtime-data-problems-south-africa',
    title: 'Airtime & Data Problems South Africa (2026)',
    metaDescription: 'Fix airtime and data problems in South Africa with this hub: disappearing data, out-of-bundle billing, WASP charges, and USSD troubleshooting links.',
    h1: 'Airtime & Data Problems in South Africa (Hub 2026)',
    intro: 'Use this hub to move quickly to the right troubleshooting page for airtime and data issues in South Africa. It connects network-specific and issue-specific guides in one place.',
    comparisonType: 'all',
    stepsTitle: 'Problem Cluster Navigation',
    steps: [
      {
        title: 'Data disappearing problems',
        description: 'If your bundle vanishes too quickly, start with the national parent page then open your network-specific fix guide.'
      },
      {
        title: 'Airtime disappearing problems',
        description: 'If airtime is reducing without clear usage, use the airtime diagnostics and WASP cancellation pages.'
      },
      {
        title: 'USSD troubleshooting',
        description: 'Use the USSD codes hub for fast balance checks, bundle actions, and support shortcuts.'
      }
    ],
    nextStepsTitle: 'Core Hub Links',
    nextSteps: [
      { href: '/guides/why-is-my-data-disappearing-south-africa/', label: 'Why Is My Data Disappearing? (Parent)', description: 'Start here for South Africa-wide data-loss diagnosis.', action: 'guide', slug: 'why-is-my-data-disappearing-south-africa' },
      { href: '/guides/why-is-my-data-disappearing-vodacom/', label: 'Vodacom Data Disappearing Fix Guide', description: 'Vodacom-specific causes and controls.', action: 'guide', slug: 'why-is-my-data-disappearing-vodacom' },
      { href: '/guides/why-is-my-data-disappearing-mtn/', label: 'MTN Data Disappearing Fix Guide', description: 'MTN-specific causes and controls.', action: 'guide', slug: 'why-is-my-data-disappearing-mtn' },
      { href: '/guides/why-is-my-airtime-disappearing-south-africa/', label: 'Why Is My Airtime Disappearing?', description: 'Diagnose unexplained airtime deductions.', action: 'route' },
      { href: '/guides/stop-wasp-subscriptions-south-africa/', label: 'How to Stop WASP / VAS Charges', description: 'Cancel recurring premium services.', action: 'guide', slug: 'stop-wasp-subscriptions-south-africa' },
      { href: '/ussd-codes-south-africa/', label: 'USSD Codes South Africa', description: 'Open full USSD troubleshooting references.', action: 'route' }
    ],
    faq: [
      {
        question: 'What is this hub for?',
        answer: 'It is a central navigation page for fixing common airtime and data issues in South Africa.'
      },
      {
        question: 'Does this hub replace network-specific guides?',
        answer: 'No. It helps you find the correct network-specific fix page faster.'
      },
      {
        question: 'Where can I check all USSD codes?',
        answer: 'Use the South Africa USSD codes page linked in this hub.'
      },
      {
        question: 'Can I use this for both prepaid and contract?',
        answer: 'Yes, but most rapid-loss troubleshooting patterns are most visible on prepaid usage.'
      }
    ]
  },
  {
    slug: 'why-is-my-data-disappearing-vodacom',
    title: 'Why Your Data Disappears on Vodacom (Fix Guide 2026)',
    metaDescription: 'Vodacom data disappearing in South Africa? Learn how to check usage, stop out-of-bundle charges, and fix MyVodacom + USSD settings fast.',
    h1: 'Why Your Data Disappears on Vodacom (Fix Guide 2026)',
    intro: 'If your Vodacom data seems to vanish quickly, the cause is usually trackable. Check background app traffic, bundle validity and type, hotspot use, content subscriptions, automatic updates, and whether out-of-bundle use is enabled or allowed on the line. This guide focuses only on Vodacom behaviour and practical fixes.',
    quickSummaryTitle: 'Quick Answer',
    quickSummaryItems: [
      'If Vodacom out-of-bundle use is enabled or allowed on the line, continued traffic after expiry or depletion may be billed from airtime.',
      'MyVodacom usage history and Vodacom USSD checks usually reveal the exact cause within minutes.',
      'Turning off mobile updates, auditing content services, and using strict device limits can stop repeat losses.'
    ],
    jumpLinksTitle: 'Jump to Vodacom Sections',
    jumpLinks: [
      { label: 'Vodacom-specific causes', anchor: 'vodacom-causes' },
      { label: 'How to fix step-by-step', anchor: 'vodacom-fixes' },
      { label: 'Vodacom tools', anchor: 'vodacom-tools' },
      { label: 'Vodacom USSD checks', anchor: 'vodacom-ussd' },
      { label: 'Prevention tips', anchor: 'vodacom-prevention' },
      { label: 'FAQ', anchor: 'faq' }
    ],
    comparisonType: 'all',
    stepsTitle: 'Vodacom Data Disappearing: Causes and Fixes',
    steps: [
      {
        id: 'vodacom-causes',
        title: 'Vodacom-Specific Causes',
        description: '1) Out-of-bundle fallback: if out-of-bundle use is enabled or allowed on the line, continued browsing after a bundle runs out or expires can consume airtime rapidly. 2) Background usage spikes: video apps, cloud backup, and autoplay often drain data silently. 3) WASP/content services: premium content or recurring service charges can reduce value unexpectedly. 4) App auto-updates on mobile data: Play Store/App Store updates can burn large chunks at once. 5) Vodacom quirks: personalized Just4You bundles can have short validity windows, so expired promos can lead to unplanned fallback usage.'
      },
      {
        id: 'vodacom-fixes',
        title: 'How to Fix It on Vodacom (Step-by-Step)',
        description: 'Step 1: Check current balance and bundle validity on Vodacom USSD before using more data. Step 2: Open MyVodacom and inspect recent usage by day/session to find spikes. Step 3: Disable app auto-updates and cloud backup on mobile data only. Step 4: Restrict background data for high-drain apps (social/video/storage). Step 5: If out-of-bundle spend keeps happening, top up to a suitable anytime bundle before heavy use and avoid relying on promo bundles with short expiry.'
      },
      {
        id: 'vodacom-tools',
        title: 'Vodacom Network Tools to Use',
        description: 'Use MyVodacom for usage timelines, bundle purchase history, and account-level checks. Use Vodacom self-service channels to manage subscriptions and monitor recurring services. For fast checks during the day, combine app usage reports with short USSD balance checks so you can verify deductions immediately.'
      },
      {
        id: 'vodacom-ussd',
        title: 'Vodacom USSD Codes That Help',
        description: 'Start with the main menu on *135# for bundles and balances, and use *136# for quick balance snapshots. Keep the full South Africa reference in the DataCost USSD hub for fallback and cross-network checks: /ussd-codes-south-africa/.'
      },
      {
        id: 'vodacom-prevention',
        title: 'Vodacom Prevention Checklist',
        description: 'Set device-level monthly data warning and hard cap, keep media auto-download disabled in chat apps, turn off autoplay in social apps, and review MyVodacom usage weekly. When using Just4You bundles, always verify validity so you do not assume long-duration coverage that has already expired.'
      }
    ],
    commonMistakesTitle: 'Vodacom Prevention Tips',
    commonMistakes: [
      {
        title: 'Do not rely on memory for bundle expiry',
        description: 'Check expiry in MyVodacom or USSD before peak usage periods to avoid sudden airtime fallback.'
      },
      {
        title: 'Treat app updates as scheduled events',
        description: 'Keep app-store and OS updates on Wi-Fi only unless you intentionally bought extra anytime data.'
      },
      {
        title: 'Audit subscriptions monthly',
        description: 'If data value drops unexpectedly, check for content-service or premium billing activity and cancel unwanted services quickly.'
      },
      {
        title: 'Use one consistent balance routine',
        description: 'Checking balance at the same time daily helps identify abnormal deductions early instead of after airtime is already gone.'
      }
    ],
    nextStepsTitle: 'Vodacom Internal Links',
    nextSteps: [
      { href: '/fix/vodacom-data-not-working/', label: 'Vodacom Data Not Working', description: 'Use the direct fix when Vodacom signal is present but data will not browse.', action: 'route' },
      { href: '/fix/stop-wasp-services-vodacom/', label: 'Stop WASP Services on Vodacom', description: 'Check recurring premium services if airtime or data value keeps dropping.', action: 'route' },
      { href: '/guides/why-is-my-data-disappearing-south-africa/', label: 'South Africa Parent Guide: Why Data Disappears', description: 'Use the national overview for cross-network causes and baseline checks.', action: 'route' },
      { href: '/guides/airtime-data-problems-south-africa/', label: 'Airtime & Data Problems Hub (South Africa)', description: 'Open the full problem-cluster hub for related diagnostics.', action: 'route' },
      { href: '/ussd-codes-south-africa/', label: 'USSD Codes South Africa: Vodacom Checks', description: 'Open the USSD reference for balance and troubleshooting shortcuts.', action: 'route' },
      { href: '/guides/how-to-check-subscriptions-on-vodacom/', label: 'How to Check Subscriptions on Vodacom', description: 'Verify active services that may be reducing airtime or data value.', action: 'route' },
      { href: '/guides/stop-wasp-subscriptions-south-africa/', label: 'Stop WASP / VAS Charges', description: 'Follow cancellation steps if recurring charges are detected.', action: 'guide', slug: 'stop-wasp-subscriptions-south-africa' }
    ],
    faq: [
      {
        question: 'Why does my Vodacom data finish so quickly even when I buy bundles?',
        answer: 'The main reasons are short bundle validity, background app usage, and out-of-bundle fallback once the bundle ends. Check validity and usage logs first.'
      },
      {
        question: 'How do I check Vodacom data usage history properly?',
        answer: 'Use the MyVodacom app for detailed usage tracking and combine it with USSD balance checks to confirm real-time deductions.'
      },
      {
        question: 'Can Vodacom content services make my airtime look like disappearing data?',
        answer: 'Yes. Recurring premium services can reduce airtime, which then affects your ability to buy replacement data. Review and cancel unwanted services.'
      },
      {
        question: 'Which Vodacom USSD codes are most useful for this issue?',
        answer: 'Use *135# for bundle and balance workflows and *136# for quick balance checks, then compare results against your app usage timeline.'
      },
      {
        question: 'What is the fastest way to stop repeat data loss on Vodacom?',
        answer: 'Set strict device limits, disable mobile-data updates, monitor MyVodacom weekly, and avoid browsing after bundle expiry unless you have topped up.'
      }
    ]
  },
  {
    slug: 'why-is-my-data-disappearing-mtn',
    title: 'Why Your Data Disappears on MTN (Fix Guide 2026)',
    metaDescription: 'MTN data disappearing in South Africa? Check MTN app usage, stop out-of-bundle fallback, and fix auto-updates and subscription drains quickly.',
    h1: 'Why Your Data Disappears on MTN (Fix Guide 2026)',
    intro: 'If your MTN bundle is finishing too quickly, there is usually a specific pattern behind it. Check heavy background app activity, unnoticed content services, mobile-data auto-updates, bundle expiry and whether out-of-bundle use is enabled or allowed on the line. This page focuses on MTN-only causes and actions.',
    quickSummaryTitle: 'Quick Answer',
    quickSummaryItems: [
      'If MTN out-of-bundle use is enabled or allowed on the line, continued traffic after expiry or depletion may be billed from airtime.',
      'MTN app usage logs plus quick USSD checks help you identify where data is going in real time.',
      'Disabling mobile auto-updates, tightening app permissions, and auditing recurring services usually fixes repeat loss.'
    ],
    jumpLinksTitle: 'Jump to MTN Sections',
    jumpLinks: [
      { label: 'MTN-specific causes', anchor: 'mtn-causes' },
      { label: 'How to fix step-by-step', anchor: 'mtn-fixes' },
      { label: 'MTN tools', anchor: 'mtn-tools' },
      { label: 'MTN USSD checks', anchor: 'mtn-ussd' },
      { label: 'Prevention tips', anchor: 'mtn-prevention' },
      { label: 'FAQ', anchor: 'faq' }
    ],
    comparisonType: 'all',
    stepsTitle: 'MTN Data Disappearing: Causes and Fixes',
    steps: [
      {
        id: 'mtn-causes',
        title: 'MTN-Specific Causes',
        description: '1) Out-of-bundle behaviour: if out-of-bundle use is enabled or allowed on the line, continued browsing after an MTN bundle is depleted can drain airtime quickly. 2) Background data bursts from social/video/cloud apps. 3) WASP/content subscriptions reducing available airtime value. 4) Auto-downloads and app updates on mobile data. 5) MTN promo behaviour: some personalized offers have strict validity rules, and once expired, normal usage can become far more expensive.'
      },
      {
        id: 'mtn-fixes',
        title: 'How to Fix It on MTN (Step-by-Step)',
        description: 'Step 1: Confirm remaining balance and bundle validity with MTN USSD before further browsing. Step 2: Use the MTN app to review recent data usage and identify spike periods. Step 3: Set app updates, media backup, and OS downloads to Wi-Fi only. Step 4: Restrict background data permissions for high-consumption apps. Step 5: Buy a suitable anytime bundle before heavy sessions and avoid running on expired promo balances.'
      },
      {
        id: 'mtn-tools',
        title: 'MTN Network Tools to Use',
        description: 'Use the MTN app for usage tracking, bundle management, and account controls. Use MTN self-service flows for subscription management and service checks. Combine app analytics with quick USSD checks during the month to detect abnormal usage faster.'
      },
      {
        id: 'mtn-ussd',
        title: 'MTN USSD Codes That Help',
        description: 'Use *136# and *136*1# for fast balance checks, and *136*2# for data bundle purchase access. Keep the full reference on DataCost for additional troubleshooting shortcuts and cross-network comparisons: /ussd-codes-south-africa/.'
      },
      {
        id: 'mtn-prevention',
        title: 'MTN Prevention Checklist',
        description: 'Set monthly data warning and hard-limit controls on your phone, disable social autoplay, keep messaging media downloads manual, and review MTN app usage weekly. If you use personalized MTN offers, always verify validity and terms before assuming normal 30-day behaviour.'
      }
    ],
    commonMistakesTitle: 'MTN Prevention Tips',
    commonMistakes: [
      {
        title: 'Do not wait until data hits zero to investigate',
        description: 'Daily or twice-weekly checks in the MTN app and USSD menus catch unusual deductions earlier.'
      },
      {
        title: 'Avoid mixed update settings',
        description: 'If even one store or backup setting allows mobile updates, it can consume your MTN bundle unexpectedly.'
      },
      {
        title: 'Review paid services routinely',
        description: 'Recurring subscriptions can reduce airtime value and increase refill pressure, making losses feel like a data-only issue.'
      },
      {
        title: 'Match bundle type to usage behaviour',
        description: 'Using short promo data for long daily usage often causes avoidable out-of-bundle fallback.'
      }
    ],
    nextStepsTitle: 'MTN Internal Links',
    nextSteps: [
      { href: '/fix/mtn-data-not-working/', label: 'MTN Data Not Working', description: 'Use the direct MTN fix when signal is present but browsing fails.', action: 'route' },
      { href: '/fix/stop-wasp-services-mtn/', label: 'Stop WASP Services on MTN', description: 'Check recurring premium services if airtime value keeps dropping.', action: 'route' },
      { href: '/guides/why-is-my-data-disappearing-south-africa/', label: 'South Africa Parent Guide: Why Data Disappears', description: 'See the broader national diagnosis flow and compare behaviours across networks.', action: 'route' },
      { href: '/guides/airtime-data-problems-south-africa/', label: 'Airtime & Data Problems Hub (South Africa)', description: 'Return to the full problem-cluster hub for adjacent fixes.', action: 'route' },
      { href: '/ussd-codes-south-africa/', label: 'USSD Codes South Africa: MTN Checks', description: 'Use this page for MTN balance and service shortcuts.', action: 'route' },
      { href: '/guides/how-to-check-subscriptions-on-mtn/', label: 'How to Check Subscriptions on MTN', description: 'Identify recurring services affecting spend and deductions.', action: 'route' },
      { href: '/guides/stop-wasp-subscriptions-south-africa/', label: 'Stop WASP / VAS Charges', description: 'Use the SA-wide cancellation workflow when recurring charges appear.', action: 'guide', slug: 'stop-wasp-subscriptions-south-africa' }
    ],
    faq: [
      {
        question: 'Why does MTN data disappear overnight?',
        answer: 'Typical causes are background sync, cloud backup, autoplay, or downloads running while the phone is idle. Check app-level usage timelines in the MTN app and your device settings.'
      },
      {
        question: 'How do I stop MTN out-of-bundle charges from draining airtime?',
        answer: 'Monitor balance before heavy usage, top up an appropriate bundle early, and avoid browsing once your active bundle expires.'
      },
      {
        question: 'Can MTN subscriptions cause this issue too?',
        answer: 'Yes. Recurring paid services can reduce airtime and increase how often you need to rebuy data, which feels like constant data loss.'
      },
      {
        question: 'What MTN codes should I use first when troubleshooting?',
        answer: 'Start with *136# or *136*1# for balance confirmation, then use *136*2# if you need to restore bundle cover immediately.'
      },
      {
        question: 'What is the best long-term fix on MTN?',
        answer: 'Use weekly usage reviews, strict phone-level limits, Wi-Fi-only updates, and bundle sizes that match your real monthly pattern.'
      }
    ]
  },
  {
    slug: 'how-to-buy-data-vodacom',
    title: 'How to Buy Data on Vodacom - USSD Codes & App Guide 2026',
    metaDescription: 'Learn how to buy Vodacom data with USSD, VodaPay and airtime conversion, then check your bundle price, restrictions and expiry before paying.',
    h1: 'How to Buy Data on Vodacom: Step-by-Step Guide',
    intro: 'Vodacom offers several ways to purchase data bundles, whether you are looking for a quick daily fix or a large monthly allocation. The most common method is using USSD codes, which work even if you don\'t have an active data connection. This guide covers all the ways you can buy Vodacom data bundles in seconds.',
    quickSummaryTitle: 'Quick Answer',
    quickSummaryItems: [
      'Dial *135# from a Vodacom SIM for the main buy-data route.',
      'Check *123# for Just4You and compare the live allocation, validity and price with the public menu.',
      'Use VodaPay to view available bundles, payment options and bundle details.',
      'Always confirm validity, data type, and final price before accepting the purchase.'
    ],
    jumpLinksTitle: 'On This Page',
    jumpLinks: [
      { label: 'USSD method', anchor: 'vodacom-ussd-method' },
      { label: 'Just4You deals', anchor: 'vodacom-just4you' },
      { label: 'VodaPay app', anchor: 'vodacom-app-method' },
      { label: 'Common mistakes', anchor: 'common-mistakes' },
      { label: 'FAQ', anchor: 'faq' }
    ],
    comparisonType: 'all',
    stepsTitle: '3 Ways to Buy Vodacom Data',
    steps: [
      {
        id: 'vodacom-ussd-method',
        title: 'Option 1: Using USSD Codes (Fastest)',
        description: 'Dial *135# from your Vodacom SIM, select the current buy-data action shown, then compare the bundle size, data type, validity and final price before confirming.'
      },
      {
        id: 'vodacom-just4you',
        title: 'Option 2: Just4You Personalised Deals',
        description: 'Dial *123# to access Just 4 You deals. Compare the allocation, validity and price shown on your line with the standard menu because options depend on customer profile and campaign eligibility.'
      },
      {
        id: 'vodacom-app-method',
        title: 'Option 3: Using the VodaPay App',
        description: 'Open VodaPay to view bundles available to your account. Vodacom recommends VodaPay for its balance and bundle features. Compare the app with *135# and *123# because channel availability and offer terms can differ.'
      }
    ],
    commonMistakesTitle: 'When This Advice May Not Apply',
    commonMistakes: [
      {
        title: 'Personalised prices can differ by SIM',
        description: 'Just4You offers are not guaranteed for every Vodacom customer. Treat them as a channel to check, not as a universal national price.'
      },
      {
        title: 'Social, night, and promotional data are not the same',
        description: 'Some bundles include app-specific, night-only, or split allocations. Confirm whether the data works for your intended usage before buying.'
      },
      {
        title: 'A low daily price can cost more over a month',
        description: 'If you repeatedly buy short-validity bundles, compare monthly options because a larger 30-day bundle may be cheaper overall.'
      }
    ],
    nextStepsTitle: 'Useful Next Steps',
    nextSteps: [
      { href: '/vodacom-ussd-codes/', label: 'Vodacom USSD Codes', description: 'Open Vodacom balance, buy-data, and account shortcuts.', action: 'route' },
      { href: '/network/vodacom/', label: 'Vodacom Network Page', description: 'Compare Vodacom prices, bundle types, and coverage-led tradeoffs.', action: 'route' },
      { href: '/network/vodacom/monthly-data/', label: 'Vodacom Monthly Data', description: 'Review longer-validity Vodacom bundle options.', action: 'route' },
      { href: '/guides/cheapest-1gb-data-south-africa/', label: 'Cheapest 1GB Data', description: 'Compare 1GB benchmark pricing across major networks.', action: 'guide', slug: 'cheapest-1gb-data-south-africa' },
      { href: '/guides/how-to-check-vodacom-airtime-balance/', label: 'Check Vodacom Airtime Balance', description: 'Confirm airtime before buying or browsing.', action: 'guide', slug: 'how-to-check-vodacom-airtime-balance' },
      { href: '/data-problems/how-to-check-data-balance-vodacom-ussd/', label: 'Check Vodacom Data Balance', description: 'Verify active data before topping up again.', action: 'route' }
    ],
    faq: [
      {
        question: 'What is the USSD code to buy Vodacom data?',
        answer: 'The primary USSD code is *135#. You can also use *123# to check Just 4 You personalised deals.'
      },
      {
        question: 'Can I buy Vodacom data for someone else?',
        answer: 'Vodacom publishes *135*1002# as a data-bundle transfer and purchase route. Follow the current prompts; if the required option is not shown, check the available options in VodaPay or contact support.'
      },
      {
        question: 'How do I check my Vodacom data balance?',
        answer: 'Dial *135# and select "Balances" or simply dial *136# for a quick summary.'
      },
      {
        question: 'How long do Vodacom data bundles last?',
        answer: 'Check the exact expiry shown before buying. Vodacom once-off terms describe validity of up to 1, 7 or 30 calendar days, while Night Owl and personalised offers have their own rules. Do not assume every daily bundle expires at midnight or every monthly bundle uses the same expiry calculation.'
      },
      {
        question: 'Is there a cheap 1GB bundle on Vodacom?',
        answer: 'Short-validity and 30-day 1GB options serve different usage patterns. Compare the current *135# public menu with any personalised offer shown on *123#, including allocation, validity and live price.'
      }
    ],
    sourceSummary: 'Reviewed against Vodacom balance help, VodaPay support, Just 4 You terms and once-off bundle terms. Check the live offer for the exact expiry and any product-specific restrictions.',
    officialSources: [
      { label: 'Vodacom: VodaPay app support', href: 'https://www.vodacom.co.za/vodacom/help/vodapay-app-support', note: 'Vodacom recommends VodaPay for account balance and bundle features.' },
      { label: 'Vodacom: once-off data bundle terms', href: 'https://www.vodacom.co.za/vodacom/terms/once-off-data-bundles', note: 'Validity and Night Owl expiry rules depend on the bundle purchased.' },
      { label: 'Vodacom: Just 4 You terms', href: 'https://www.vodacom.co.za/vodacom/terms/promotions/just4you', note: 'Personalised offers are available through *123# and use the validity shown at purchase.' },
      { label: 'Vodacom: useful USSD codes', href: 'https://now.vodacom.co.za/do-it-yourself/the-most-useful-ussd-codes-for-vodacom-users/', note: 'Official main-menu and data-bundle transfer or purchase routes.' }
    ]
  },
  {
    slug: 'how-to-buy-data-mtn',
    title: 'How to Buy Data on MTN: *136*2# Code & App Guide',
    metaDescription: 'Buy data on MTN using *136*2# or the MTN app. Follow the bundle steps and check price, expiry, data type and once-off or recurring options before paying.',
    h1: 'How to Buy Data on MTN: Easy USSD & App Methods',
    intro: 'Dial *136*2# from your MTN SIM or open the MTN app to buy data. For a 30-day bundle, look for a monthly Internet Bundle. MTN counts the 30 days from activation, so you can buy one partway through the month.',
    quickSummaryTitle: 'How to buy MTN data for 30 days',
    quickSummaryItems: [
      'Select data bundles and check that the offer says 30 days. If the expiry is unclear, go back and check the details in the MTN app.',
      'Check the anytime allowance. A bundle with 5GB anytime and 5GB Night Express gives you 5GB to use during the day.',
      'Choose once-off for a single purchase. A recurring bundle reloads if you have enough funds on the renewal date. Check the number, total price and payment method before confirming.',
      'After buying, dial *136*1# for a detailed balance check or open the MTN app. If the bundle is missing, check the transaction before buying again.'
    ],
    jumpLinksTitle: 'On This Page',
    jumpLinks: [
      { label: 'Standard USSD', anchor: 'mtn-standard-ussd' },
      { label: 'MTN app', anchor: 'mtn-pulse' },
      { label: 'Personalised deals', anchor: 'mtn-boosta' },
      { label: 'Common mistakes', anchor: 'common-mistakes' },
      { label: 'FAQ', anchor: 'faq' }
    ],
    comparisonType: 'all',
    stepsTitle: 'How to Purchase MTN Data Bundles',
    steps: [
      {
        id: 'mtn-standard-ussd',
        title: 'Buy with USSD',
        description: 'Check your balance with *136# if you plan to use airtime. Dial *136*2#, follow the data prompts and select the size and validity you want. Read the final charge before accepting.'
      },
      {
        id: 'mtn-pulse',
        title: 'Buy through the MTN app',
        description: 'Open the MTN app and review the data bundles available for your number. Compare the price, allocation and expiry before confirming your purchase. If your line is on a youth, promo or campaign tariff, check the eligibility shown for that offer.'
      },
      {
        id: 'mtn-boosta',
        title: 'Check personalised deals',
        description: 'Dial *142# to see offers for your line. MyTownOffers depend on your location and require a prepaid SIM. Check the validity of the specific offer even if the data amount matches a monthly bundle.'
      }
    ],
    commonMistakesTitle: 'When This Advice May Not Apply',
    commonMistakes: [
      {
        title: 'Personalised deals are not universal',
        description: 'MTN promotional and personalised offers can vary by SIM, usage history, tariff, age band, and campaign period.'
      },
      {
        title: 'Not every cheap bundle is anytime data',
        description: 'Check whether the offer is social, night, time-limited, promotional, or split between different usage windows.'
      },
      {
        title: 'Buying before checking balance can waste airtime',
        description: 'Check active bundles and expiry first so you do not buy duplicate cover or lose value through short validity.'
      }
    ],
    nextStepsTitle: 'Useful Next Steps',
    nextSteps: [
      { href: '/mtn-ussd-codes/', label: 'MTN USSD Codes', description: 'Open MTN balance, buy-data, and self-service shortcuts.', action: 'route' },
      { href: '/network/mtn/', label: 'MTN Network Page', description: 'Compare MTN bundle prices, promos, and network context.', action: 'route' },
      { href: '/network/mtn/monthly-data/', label: 'MTN Monthly Data', description: 'Review longer-validity MTN data options.', action: 'route' },
      { href: '/guides/cheapest-1gb-data-south-africa/', label: 'Cheapest 1GB Data', description: 'Compare low-volume benchmark pricing across networks.', action: 'guide', slug: 'cheapest-1gb-data-south-africa' },
      { href: '/guides/how-to-check-mtn-data-balance/', label: 'Check MTN Data Balance', description: 'Verify remaining bundle and validity before buying.', action: 'guide', slug: 'how-to-check-mtn-data-balance' },
      { href: '/guides/how-to-check-mtn-airtime-balance/', label: 'Check MTN Airtime Balance', description: 'Confirm airtime before purchase or out-of-bundle usage.', action: 'guide', slug: 'how-to-check-mtn-airtime-balance' }
    ],
    faq: [
      {
        question: 'What is the USSD code for MTN data?',
        answer: 'Dial *136*2# for the bundle menu. Use *136# to check your balance.'
      },
      {
        question: 'How do I buy 1GB on MTN?',
        answer: 'Dial *136*2# or open the MTN app and check the 1GB options on your line. MTN retired its R80 standalone 30-day 1GB bundle on 3 December 2026. Check the current offer for a full 30 days of anytime data before paying.'
      },
      {
        question: 'Can I use my airtime to buy MTN data?',
        answer: 'If the payment options include airtime, check your balance with *136# and make sure it covers the full price. Confirm only if the transaction shows the payment method you want.'
      },
      {
        question: 'How do I check MTN data balance?',
        answer: 'Simply dial *136*1# or use the MTN app for a detailed breakdown of your remaining data.'
      },
      {
        question: 'Does MTN have unlimited data?',
        answer: 'A 30-day validity period tells you how long the bundle lasts. If you need unlimited data, check the specific plan for usage limits, speed restrictions and device requirements before you buy.'
      }
    ],
    sourceSummary: 'MTN prepaid Internet Bundle terms, USSD code list and MyTownOffers eligibility rules. The offers available on your SIM can vary.',
    officialSources: [
      { label: 'MTN prepaid Internet Bundles', href: 'https://www.mtn.co.za/home/terms-and-conditions/content/mtn-internet-bundles-terms-and-conditions', note: 'Monthly validity, purchase channels, once-off and recurring bundles, and the offers retired on 3 December 2026.' },
      { label: 'MTN USSD codes', href: 'https://www.mtn.co.za/home/help/content/ussd-codes', note: 'Bundle purchases, detailed balances and personalised offers.' },
      { label: 'MTN MyTownOffers terms', href: 'https://www.mtn.co.za/home/terms-and-conditions/content/mytownoffers-terms-and-conditions', note: 'Prepaid eligibility and location requirements.' }
    ]
  },
  {
    slug: 'how-to-buy-data-telkom',
    title: 'How to Buy Telkom Data: USSD, App, Voucher & Bank Options',
    metaDescription: 'Step-by-step ways to buy Telkom data in South Africa using USSD, the Telkom app, vouchers, banking apps and airtime.',
    h1: 'How to Buy Telkom Data: USSD, App, Voucher & Bank Options',
    intro: 'Start with the Telkom buy-data route that matches your situation: USSD when you have no data, the Telkom app when you want a clearer bundle view, vouchers or banking apps when you are topping up from outside the Telkom menu, and airtime when you already have prepaid credit available.',
    quickSummaryTitle: 'Quick Answer',
    quickSummaryItems: [
      'Dial *180# from a Telkom SIM for the main prepaid data bundle menu.',
      'Check *123# for Mo\'Nice personalised offers and compare the live terms with the standard *180# menu.',
      'Use the Telkom app, vouchers, or banking apps when you need a clearer checkout or external top-up route.',
      'Confirm price, validity, and data type before buying so airtime is not wasted on the wrong bundle.'
    ],
    jumpLinksTitle: 'On This Page',
    jumpLinks: [
      { label: 'USSD method', anchor: 'telkom-ussd-method' },
      { label: 'Mo\'Nice offers', anchor: 'telkom-monice' },
      { label: 'App, voucher, and bank options', anchor: 'telkom-app-voucher-bank' },
      { label: 'Common mistakes', anchor: 'common-mistakes' },
      { label: 'FAQ', anchor: 'faq' }
    ],
    comparisonType: 'all',
    stepsTitle: 'Ways to Buy Telkom Data',
    steps: [
      {
        id: 'telkom-ussd-method',
        title: 'Option 1: Buy data with Telkom USSD',
        description: 'Dial *180# from your Telkom SIM, choose the current data action shown, then compare the available bundle sizes and validity periods. USSD is useful when you do not have active mobile data.'
      },
      {
        id: 'telkom-monice',
        title: 'Option 2: Check Mo\'Nice-style personalised offers',
        description: 'Dial *123# where available and compare any personalised Telkom offers against the standard *180# menu. Treat these as account-specific promotional offers, not guaranteed public prices.'
      },
      {
        id: 'telkom-app-voucher-bank',
        title: 'Option 3: Use the app, vouchers, banking apps, or airtime',
        description: 'Use the Telkom app when you want a fuller bundle breakdown, load a voucher when you have a recharge PIN, or buy through a supported banking app. If you already have airtime, confirm the final price and validity before converting it into data.'
      }
    ],
    commonMistakesTitle: 'Common Telkom Data Buying Mistakes',
    commonMistakes: [
      {
        title: 'Assuming every personalised offer is available to every SIM',
        description: 'Mo\'Nice-style offers can vary by account profile and campaign period. Check what your own line shows before planning around a specific deal.'
      },
      {
        title: 'Buying before checking balance and validity',
        description: 'Check current airtime, data balance, and expiry first so you do not duplicate a bundle or lose value on a short-validity offer.'
      },
      {
        title: 'Choosing the lowest price without matching use case',
        description: 'Daily, night, social, and monthly bundles serve different needs. Compare price, validity, and where the data can be used before buying.'
      }
    ],
    nextStepsTitle: 'Useful Telkom Links',
    nextSteps: [
      { href: '/telkom-ussd-codes/', label: 'Telkom USSD Codes', description: 'Open Telkom balance, buy-data, and self-service shortcuts.', action: 'route' },
      { href: '/network/telkom/', label: 'Telkom Network Page', description: 'Compare Telkom prepaid data prices and value notes.', action: 'route' },
      { href: '/airtime-advance-codes/', label: 'Telkom airtime advance USSD code', description: 'Check borrow-airtime routes, eligibility, and repayment notes.', action: 'route' },
      { href: '/guides/cheapest-data-south-africa/', label: 'Cheapest Data in South Africa', description: 'Compare Telkom against MTN, Vodacom, and Cell C by price and validity.', action: 'route' },
      { href: '/best-data-deals-south-africa/', label: 'Best Data Deals South Africa', description: 'Review broader prepaid data deals by use case.', action: 'guide', slug: 'best-data-deals-south-africa' }
    ],
    faq: [
      {
        question: 'What is the USSD code to buy Telkom data?',
        answer: 'The main menu is *180#, while personalized Mo\'Nice deals are found at *123#.'
      },
      {
        question: 'How do I buy 1GB on Telkom?',
        answer: 'Dial *180# and follow the current prompts to see whether a 1GB option is available. You can also check *123# and compare any Mo\'Nice offer shown on your line.'
      },
      {
        question: 'Does Telkom have unlimited data?',
        answer: 'Telkom\'s Infinite family is a separate post-paid mobile category. FreeMe bundles are capped, so check the current plan\'s included data, validity and any speed or fair-use terms before buying.'
      },
      {
        question: 'How do I check my Telkom balance?',
        answer: 'Dial *188# to receive an instant summary of your data and airtime balances.'
      },
      {
        question: 'Is Telkom data cheaper than Vodacom?',
        answer: 'Compare current like-for-like bundle size, validity, public price and coverage. A Mo\'Nice offer is line-specific and should not be treated as a national Telkom price.'
      }
    ]
  },
  {
    slug: 'how-to-buy-data-cell-c',
    title: 'How to Buy Data on Cell C - USSD Codes & App Guide 2026',
    metaDescription: 'How to buy data on Cell C: dial *147# or use the Cell C app. Check the bundle price, validity and restrictions before confirming your purchase.',
    h1: 'How to Buy Data on Cell C: Step-by-Step',
    intro: 'To buy data on Cell C, dial *147# from your Cell C SIM and choose the data or bundle option shown on your line, or use the Cell C app. Before confirming, check the price, expiry and whether the bundle covers general internet use or only selected apps. Bundle availability and use on partner coverage are product-specific, so check the exact terms and coverage conditions.',
    quickSummaryTitle: 'How to Buy Data on Cell C: Quick Answer',
    quickSummaryItems: [
      'Dial *147# from the Cell C SIM you want to recharge and follow the current data or bundle menu.',
      'Compare the price, data allowance and validity before confirming. Check any app-only or network restrictions.',
      'You can also buy through the Cell C app or the official Cell C data-bundles page.',
      'After buying, check your remaining data with *101#, *147# or the Cell C app.'
    ],
    comparisonType: 'all',
    stepsTitle: 'How to Purchase Cell C Data Bundles',
    steps: [
      {
        title: 'Method 1: Using the *147# Menu',
        description: 'Dial *147# on your Cell C SIM, select the current data or bundle action shown on your line, and compare the available validity periods before confirming.'
      },
      {
        title: 'Method 2: Cell C App',
        description: 'Use the Cell C app or website and verify your number to view any MyConnecta offers available to your line. Compare those terms with the standard *147# bundle menu.'
      },
      {
        title: 'Method 3: Social Media Bundles',
        description: 'If you mainly use WhatsApp, Facebook, or YouTube, check whether Cell C currently offers a matching social bundle. Confirm the supported apps, validity and live price before comparing it with general anytime data.'
      }
    ],
    nextStepsTitle: 'Useful Cell C Guides',
    nextSteps: [
      { href: '/cell-c-ussd-codes/', label: 'Cell C USSD Codes', description: 'Find Cell C balance, recharge and account shortcuts.', action: 'route' },
      { href: '/network/cell-c/', label: 'Compare Cell C Data Bundles', description: 'Review listed bundles and their source-check notes before choosing.', action: 'route' }
    ],
    faq: [
      {
        question: 'What is the Cell C data USSD code?',
        answer: 'The primary code for all Cell C services, including data, is *147#.'
      },
      {
        question: 'Can I buy data with Cell C airtime?',
        answer: 'Yes, buying bundles via *147# will automatically deduct the cost from your available airtime balance.'
      },
      {
        question: 'How do I check my Cell C data balance?',
        answer: 'Dial *101# or *147# and select the "Balance" option.'
      },
      {
        question: 'Does Cell C have 1GB for R20?',
        answer: 'Cell C can run short-validity daily or night promotions, but price points can move. Check *147# and the official Cell C recharge pages for the current offer on your line before buying.'
      },
      {
        question: 'Does Cell C roaming use extra data?',
        answer: 'It depends on the bundle and plan. Some Cell C products permit use on named national partner networks, while others are Cell C-network-only and exclude national roaming. Check the exact bundle terms and coverage conditions before buying or using it.'
      }
    ]
  },
  {
    slug: 'how-to-check-mtn-data-balance',
    title: 'How to Check MTN Data Balance in South Africa',
    metaDescription: 'How to check MTN data balance in South Africa: start with *136# or *136*1#, then use the MTN app for bundle validity and usage details.',
    h1: 'How to Check MTN Data Balance',
    intro: 'To check your MTN data balance in South Africa, start with *136# or *136*1# from the MTN SIM you want to check. Use the MTN app when you need a fuller breakdown of remaining data, bundle validity, or recent usage before buying another bundle.',
    quickSummaryTitle: 'How to Check MTN Data Balance: Quick Answer',
    quickSummaryItems: [
      'Dial *136# for the main MTN balance menu.',
      'Use *136*1# if your line supports the direct MTN data balance shortcut.',
      'Use the MTN app to confirm bundle validity, remaining data, and recent usage.'
    ],
    jumpLinksTitle: 'On This Page',
    jumpLinks: [
      { label: 'USSD method', anchor: 'ussd-method' },
      { label: 'MTN app method', anchor: 'app-method' },
      { label: 'Other methods', anchor: 'alternative-methods' },
      { label: 'Troubleshooting', anchor: 'troubleshooting' },
      { label: 'FAQ', anchor: 'faq' }
    ],
    comparisonType: 'all',
    stepsTitle: 'MTN Data Balance Methods',
    steps: [
      {
        id: 'ussd-method',
        title: 'USSD method: dial *136# or *136*1#',
        description: 'From your MTN SIM, dial *136# and choose the balance option. Some lines also support *136*1# as a direct balance shortcut. If the direct shortcut does not return the detail you need, use the main *136# menu.'
      },
      {
        id: 'app-method',
        title: 'App method: check the MTN app',
        description: 'Open the MTN app while signed in on your MTN number. Look for balances or account summary, then check bundle validity as well as remaining MB or GB. The app is best when you need more detail than a USSD pop-up.'
      },
      {
        id: 'alternative-methods',
        title: 'SMS or alternative method',
        description: 'MTN menu options can change by tariff and SIM profile. If SMS balance options are not visible on your line, the safest route is USSD first and the MTN app second. Avoid third-party balance-check apps that ask for PINs or OTPs.'
      },
      {
        id: 'troubleshooting',
        title: 'Troubleshooting if the balance looks wrong',
        description: 'Wait a few minutes after buying or using data, then check again. Compare USSD with the MTN app, confirm you are looking at anytime versus promotional or night data, and restart the phone if the SIM has just reconnected.'
      }
    ],
    nextStepsTitle: 'Useful MTN Links',
    nextSteps: [
      { href: '/mtn-ussd-codes/', label: 'MTN USSD Codes', description: 'Open the MTN-specific code reference.', action: 'route' },
      { href: '/network/mtn/', label: 'MTN Network Page', description: 'Compare MTN data prices, bundle types, and savings notes.', action: 'route' },
      { href: '/ussd-codes-south-africa/', label: 'USSD Codes South Africa', description: 'See MTN and other network balance shortcuts in one place.', action: 'route' },
      { href: '/network/mtn/monthly-data/', label: 'MTN Monthly Data', description: 'Compare longer-validity MTN data options.', action: 'route' },
      { href: '/guides/why-is-my-airtime-disappearing-south-africa/', label: 'Why Is My Airtime Disappearing?', description: 'Use this if data runs out and airtime starts dropping.', action: 'guide', slug: 'why-is-my-airtime-disappearing-south-africa' },
      { href: '/guides/how-to-check-mtn-airtime-balance/', label: 'How to Check MTN Airtime Balance', description: 'Check airtime before out-of-bundle browsing starts.', action: 'guide', slug: 'how-to-check-mtn-airtime-balance' }
    ],
    faq: [
      {
        question: 'What is the MTN code to check data balance?',
        answer: 'Start with *136# from your MTN SIM. Some lines support *136*1# as a direct balance shortcut, but the main *136# menu is the safest fallback.'
      },
      {
        question: 'Can I check MTN data balance in the app?',
        answer: 'Yes. The MTN app is useful for checking remaining bundle amount, validity, and recent usage detail.'
      },
      {
        question: 'Why does my MTN data balance show different amounts?',
        answer: 'Different views can separate anytime, promotional, night, or app-specific data. Check each bundle category before assuming data is missing.'
      },
      {
        question: 'Should I buy more data before checking my balance?',
        answer: 'No. Check your data and airtime balance first so you know whether the issue is usage, expiry, or out-of-bundle billing.'
      }
    ]
  },
  {
    slug: 'how-to-check-mtn-airtime-balance',
    title: 'Check MTN Airtime Balance in South Africa',
    metaDescription: 'Check your MTN airtime balance with *136# and the MTN app, then confirm whether data or subscriptions are causing deductions.',
    h1: 'How to Check MTN Airtime Balance',
    intro: 'MTN airtime can drop quickly if a data bundle expires, a subscription renews, or browsing continues out of bundle. Start with *136#, then compare the result with your MTN app and recent usage if deductions look wrong.',
    quickSummaryTitle: 'Quick Answer',
    quickSummaryItems: [
      'Dial *136# from your MTN SIM and choose the balance option.',
      'Use the MTN app for a fuller account view when USSD is unclear.',
      'If airtime keeps dropping, check MTN data balance and active subscriptions next.'
    ],
    jumpLinksTitle: 'On This Page',
    jumpLinks: [
      { label: 'USSD method', anchor: 'ussd-method' },
      { label: 'MTN app method', anchor: 'app-method' },
      { label: 'Other methods', anchor: 'alternative-methods' },
      { label: 'Troubleshooting', anchor: 'troubleshooting' },
      { label: 'FAQ', anchor: 'faq' }
    ],
    comparisonType: 'all',
    stepsTitle: 'MTN Airtime Balance Methods',
    steps: [
      {
        id: 'ussd-method',
        title: 'USSD method: dial *136#',
        description: 'Dial *136# from your MTN phone and follow the balance prompts. This is the most practical method when you do not have mobile data available.'
      },
      {
        id: 'app-method',
        title: 'App method: use the MTN app',
        description: 'Open the MTN app and check your account summary. The app can help you compare airtime, active data bundles, and recent account activity in one place.'
      },
      {
        id: 'alternative-methods',
        title: 'SMS or alternative method',
        description: 'If your SIM menu does not show an SMS balance option, use USSD or the MTN app. Do not share OTPs, SIM PINs, or banking details with any third-party service promising airtime recovery.'
      },
      {
        id: 'troubleshooting',
        title: 'Troubleshooting if airtime keeps dropping',
        description: 'Check whether your data bundle expired, whether mobile data stayed on after depletion, and whether any paid subscriptions are active. Screenshot your before-and-after balance if you need to contact MTN support.'
      }
    ],
    nextStepsTitle: 'Useful MTN Links',
    nextSteps: [
      { href: '/mtn-ussd-codes/', label: 'MTN USSD Codes', description: 'Open the MTN-specific USSD reference.', action: 'route' },
      { href: '/network/mtn/', label: 'MTN Network Page', description: 'Review MTN pricing and network guidance.', action: 'route' },
      { href: '/ussd-codes-south-africa/', label: 'USSD Codes South Africa', description: 'Find balance and account shortcuts across networks.', action: 'route' },
      { href: '/network/mtn/monthly-data/', label: 'MTN Monthly Data', description: 'Compare MTN bundles before using raw airtime for browsing.', action: 'route' },
      { href: '/guides/why-is-my-airtime-disappearing-south-africa/', label: 'Why Is My Airtime Disappearing?', description: 'Diagnose common airtime deductions and subscription issues.', action: 'guide', slug: 'why-is-my-airtime-disappearing-south-africa' },
      { href: '/guides/how-to-check-mtn-data-balance/', label: 'How to Check MTN Data Balance', description: 'Confirm data before airtime pays for browsing.', action: 'guide', slug: 'how-to-check-mtn-data-balance' }
    ],
    faq: [
      {
        question: 'What is the MTN airtime balance code?',
        answer: 'Dial *136# from your MTN SIM and choose the balance option. This is the safest starting point because menu details can vary by SIM profile.'
      },
      {
        question: 'Can I check MTN airtime without data?',
        answer: 'Yes. USSD works from the dialler and does not require an active data bundle.'
      },
      {
        question: 'Why did my MTN airtime disappear after my data ended?',
        answer: 'If mobile data stays on after a bundle is depleted or expires, usage may continue from airtime at out-of-bundle rates. Check data balance and bundle validity.'
      },
      {
        question: 'What should I check after airtime disappears?',
        answer: 'Check your MTN data balance, active subscriptions, recent usage, and whether any app updates or cloud backups used mobile data.'
      }
    ],
    reviewDueDate: '2026-10-30',
    sourceSummary: 'Checked against current MTN-controlled guidance for the *136# balance route and applicable out-of-bundle treatment.',
    officialSources: [
      {
        label: 'MTN: airtime balance via *136#',
        href: 'https://www.mtn.co.za/home/terms-and-conditions/content/mtn-pulse-price-plan-terms-and-conditions',
        note: 'MTN confirms that customers can view their airtime balance by dialling *136#.'
      },
      {
        label: 'MTN: internet bundle terms',
        href: 'https://www.mtn.co.za/home/terms-and-conditions/content/mtn-internet-bundles',
        note: 'Official bundle rules and applicable out-of-bundle treatment.'
      }
    ]
  },
  {
    slug: 'how-to-check-vodacom-airtime-balance',
    title: 'How to Check Balance on Vodacom: Dial *135# for Airtime and Data',
    metaDescription: 'Check Vodacom balance by dialling *135# from your Vodacom SIM. Use VodaPay for airtime and data balances, then check bundle detail before topping up.',
    h1: 'How to Check Balance on Vodacom: Dial *135#',
    intro: 'If you searched for how to check balance on Vodacom, how to check airtime on Vodacom, or the Vodacom balance check number, start with *135# from your Vodacom SIM. This is the safest first route for airtime, data bundle balance, and account options before buying another bundle.',
    quickSummaryTitle: 'Quick Answer',
    quickSummaryItems: [
      'Dial *135# from your Vodacom SIM to check balance through the main self-service menu.',
      'Use VodaPay as the second check for airtime and data balances, then open the relevant balance for more detail.',
      'If your query is how to check airtime on Vodacom, use *135# first so you can confirm airtime, data, and account status from one menu path.',
      'Before buying another bundle, compare current Vodacom prepaid data prices on the Vodacom network page and use the Vodacom USSD page for the wider shortcut set.'
    ],
    jumpLinksTitle: 'On This Page',
    jumpLinks: [
      { label: 'USSD method', anchor: 'ussd-method' },
      { label: 'VodaPay method', anchor: 'app-method' },
      { label: 'Other methods', anchor: 'alternative-methods' },
      { label: 'Troubleshooting', anchor: 'troubleshooting' },
      { label: 'FAQ', anchor: 'faq' }
    ],
    comparisonType: 'all',
    stepsTitle: 'Vodacom Balance Check Methods',
    steps: [
      {
        id: 'ussd-method',
        title: 'USSD method: dial *135# to check balance on Vodacom',
        description: 'Dial *135# from your Vodacom SIM and choose balances. This is the safest starting point for Vodacom balance checks because it can show airtime, data bundle, and account menu options from one self-service path, making it the clearest answer to queries like "how to check balance on Vodacom", "how to check airtime on Vodacom", or "Vodacom balance check number".'
      },
      {
        id: 'app-method',
        title: 'App method: use the VodaPay app',
        description: 'Sign in to VodaPay to see balances on the home screen, then open the relevant balance for more detail before topping up. Vodacom recommends VodaPay for the balance and bundle features previously offered in My Vodacom.'
      },
      {
        id: 'alternative-methods',
        title: 'SMS or alternative method',
        description: 'Vodacom also lists TOBi on its official WhatsApp channel as a balance-check option. Use the contact link on Vodacom’s official support page. Avoid giving OTPs, PINs, or banking details to third-party services claiming to check airtime.'
      },
      {
        id: 'troubleshooting',
        title: 'Troubleshooting if airtime keeps dropping',
        description: 'Check whether your bundle expired, whether out-of-bundle usage is active, and whether paid content services or subscriptions are running. Keep a screenshot before contacting support.'
      }
    ],
    nextStepsTitle: 'Useful Vodacom Links',
    nextSteps: [
      { href: '/vodacom-ussd-codes/', label: 'Vodacom USSD Codes', description: 'Open the Vodacom-specific USSD reference and balance shortcuts.', action: 'route' },
      { href: '/network/vodacom/', label: 'Vodacom Data Prices and Bundles', description: 'Compare Vodacom prepaid data deals, prices, and bundle types before buying.', action: 'route' },
      { href: '/ussd-codes-south-africa/', label: 'USSD Codes South Africa', description: 'See Vodacom and other network balance shortcuts.', action: 'route' },
      { href: '/network/vodacom/monthly-data/', label: 'Vodacom Monthly Data', description: 'Compare bundle options before browsing from airtime.', action: 'route' },
      { href: '/fix/vodacom-data-not-working/', label: 'Vodacom Data Not Working', description: 'Use this if balance checks pass but mobile data still will not browse.', action: 'route' },
      { href: '/fix/stop-wasp-services-vodacom/', label: 'Stop WASP Services on Vodacom', description: 'Check this if airtime keeps dropping after balance checks.', action: 'route' },
      { href: '/guides/why-is-my-airtime-disappearing-south-africa/', label: 'Why Is My Airtime Disappearing?', description: 'Diagnose content services, out-of-bundle use, and repeat deductions.', action: 'guide', slug: 'why-is-my-airtime-disappearing-south-africa' },
      { href: '/data-problems/how-to-check-data-balance-vodacom-ussd/', label: 'How to Check Vodacom Data Balance', description: 'Check data balance before airtime starts paying for usage.', action: 'route' }
    ],
    faq: [
      {
        question: 'How do I check my Vodacom balance?',
        answer: 'Dial *135# from your Vodacom SIM and follow the balance prompts. Use VodaPay as a second check for airtime and data balances.'
      },
      {
        question: 'What is the Vodacom balance check number?',
        answer: 'The main Vodacom balance check number is *135#. Some lines may show a quick summary on *136#, but *135# is the safer fallback menu.'
      },
      {
        question: 'How do I check Vodacom data balance?',
        answer: 'Start with *135# and follow the balance prompts, or sign in to VodaPay and open the relevant data balance for more detail.'
      },
      {
        question: 'How do I check airtime on Vodacom?',
        answer: 'Use *135# first because it is the safest live Vodacom balance path for airtime and related account checks. If your line supports it, *136# can sometimes return a quick airtime summary.'
      },
      {
        question: 'Can I check Vodacom airtime without data?',
        answer: 'Yes. USSD balance checks work from the dialler and do not require an active mobile data bundle.'
      },
      {
        question: 'Why did my Vodacom airtime drop after my data finished?',
        answer: 'If your data bundle is depleted or expired, mobile usage can start deducting from airtime unless your settings or tariff block out-of-bundle usage.'
      },
      {
        question: 'What should I do if Vodacom airtime keeps disappearing?',
        answer: 'Check data balance, subscription or content-service status, and recent app usage. If deductions continue, contact Vodacom support with timestamps and screenshots.'
      }
    ],
    sourceSummary: 'Reviewed against Vodacom’s official balance help, VodaPay support and published direct-balance guidance. Private account balances and available menu options must still be checked on the customer’s line.',
    officialSources: [
      { label: 'Vodacom: balances, usage and billing help', href: 'https://www.vodacom.co.za/vodacom/help/balances-usage-and-billing', note: 'Confirms *135#, VodaPay and TOBi as balance-check routes.' },
      { label: 'Vodacom: VodaPay app support', href: 'https://www.vodacom.co.za/vodacom/help/vodapay-app-support', note: 'Vodacom recommends VodaPay for its balance and bundle features.' },
      { label: 'Vodacom: ways to check your balance', href: 'https://now.vodacom.co.za/do-it-yourself/the-three-easiest-ways-to-check-your-vodacom-balance/', note: 'Confirms *136# for detailed balances and the wider *135# services menu.' }
    ]
  },
  ...discoveryGuides
];

