import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Footer } from '../components/Footer';
import { MobileNav } from '../components/MobileNav';
import { ChevronRight } from 'lucide-react';
import { TrustPanel } from '../components/TrustPanel';
import { TravelEsimComparison } from '../components/TravelEsimComparison';
import { priceCheck, travelTitle as pageTitle, travelDescription as metaDescription, travelRoute } from '../data/travelEsims';
import { NavigateFunction } from '../types';
import { formatIsoForDisplay, getDefaultPublishedIso, getRouteModifiedIso } from '../seo/contentDates';
import { DEFAULT_OG_IMAGE_URL, SITE_BRAND_NAME, SITE_PRODUCT_NAME, SITE_URL, toCanonicalUrl } from '../seo/siteConstants';

interface TravelSimsPageProps {
  onNavigate: NavigateFunction;
  onScrollTo: (id: string) => void;
}

export const TravelSimsPage: React.FC<TravelSimsPageProps> = ({ onNavigate, onScrollTo }) => {
  const link = 'font-bold text-[#176329] underline decoration-emerald-700/50 underline-offset-4 hover:decoration-current';
  const heading = 'text-2xl sm:text-3xl font-black tracking-tight text-[#031636]';
  const canonicalUrl = toCanonicalUrl(travelRoute);
  const datePublishedIso = getDefaultPublishedIso();
  const dateModifiedIso = getRouteModifiedIso(travelRoute);
  const lastUpdated = formatIsoForDisplay(dateModifiedIso);

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": SITE_URL
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Travel SIMs and eSIMs",
        "item": canonicalUrl
      }
    ]
  };

  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": pageTitle,
    "description": metaDescription,
    "url": canonicalUrl,
    "datePublished": datePublishedIso,
    "dateModified": dateModifiedIso,
    "isPartOf": {
      "@type": "WebSite",
      "name": SITE_PRODUCT_NAME,
      "url": SITE_URL
    }
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": pageTitle,
    "description": metaDescription,
    "url": canonicalUrl,
    "datePublished": datePublishedIso,
    "dateModified": dateModifiedIso,
    "author": {
      "@type": "Organization",
      "name": SITE_BRAND_NAME,
      "url": SITE_URL
    },
    "image": DEFAULT_OG_IMAGE_URL
  };

  const faqs = [
    {
      question: 'Can I use a travel eSIM for WhatsApp, Uber and maps?',
      answer: 'Yes, these apps can use mobile data from the travel line. Keep WhatsApp registered to your existing number. A data-only plan does not provide ordinary calls, SMS or a local number for verification codes.'
    },
    {
      question: 'How much data can I share on an unlimited eSIM?',
      answer: 'Check the hotspot allowance separately. Holafly’s seven-day South Africa example allows 7 GB of sharing across the trip. Other plans have different rules and fair-use limits.'
    },
    {
      question: 'Can I buy a SIM card at Cape Town or Johannesburg airport?',
      answer: 'Vodacom lists airport stores and participating retailers for its tourist SIM. Confirm the outlet’s hours, registration service and available SIM format at Cape Town International or OR Tambo before your flight.'
    },
    {
      question: 'Do tourists need RICA for a South African eSIM?',
      answer: 'A local line needs registration even when the SIM is digital. Check the operator’s passport and address requirements. An international travel eSIM can have its own identity checks.'
    },
    {
      question: 'How should I compare travel eSIM ratings?',
      answer: 'Look at the app score for your phone, the number of ratings and recent customer comments about activation or support. Check the local network separately for each place you will visit.'
    }
  ];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(f => ({
      "@type": "Question",
      "name": f.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": f.answer
      }
    }))
  };

  return (
    <div className="min-h-screen bg-[#f5f8f7] text-[#1a1c1c] font-sans pb-24">
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={metaDescription} />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:type" content="article" />
        <meta property="og:site_name" content={SITE_PRODUCT_NAME} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:image" content={DEFAULT_OG_IMAGE_URL} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={metaDescription} />
        <meta name="twitter:image" content={DEFAULT_OG_IMAGE_URL} />
        <script type="application/ld+json">{JSON.stringify(webPageSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(articleSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>

      <nav aria-label="Breadcrumb" className="border-b border-slate-200 bg-white/90">
        <div className="max-w-5xl mx-auto flex items-center gap-2 px-4 sm:px-8 py-4 text-sm font-bold">
          <a href="/" className={link}>DataCost</a>
          <ChevronRight className="size-4 text-slate-500" aria-hidden="true" />
          <span aria-current="page">Travel SIMs and eSIMs</span>
        </div>
      </nav>

      <main className="google-anno-skip max-w-5xl mx-auto px-3 sm:px-8 pt-5 sm:pt-9 pb-12 space-y-6 sm:space-y-10">
        <header id="direct-answers" className="px-1">
          <p className="text-xs font-bold uppercase tracking-widest text-[#176329]">South Africa · Updated {lastUpdated}</p>
          <h1 className="mt-2 mb-3 text-[1.85rem] sm:text-5xl font-black leading-[1.08] tracking-tight text-[#031636]">
            Travel SIMs and eSIMs for <span className="text-[#176329]">South Africa</span>
          </h1>
          <p className="max-w-3xl text-base sm:text-lg text-slate-700 leading-normal">Set up a travel eSIM for data on arrival. For a South African number, compare local prepaid and allow time for RICA.</p>
          <nav aria-label="On this page" className="flex flex-wrap gap-x-3 sm:gap-x-5 gap-y-3 mt-4 text-[13px] sm:text-sm">
            <a href="#esim-options" className={link}>Prices</a>
            <a href="#local-sims" className={link}>Local SIMs</a>
            <a href="#ratings" className={link}>Ratings</a>
            <a href="#timing-your-connection" className={link}>Setup</a>
            <a href="#going-abroad" className={link}>Leaving SA</a>
          </nav>
        </header>

        <TravelEsimComparison />

        <section id="timing-your-connection" className="scroll-mt-20 space-y-5">
          <h2 className={heading}>Getting connected when you land</h2>
          <ol className="grid gap-5 sm:grid-cols-3 list-none text-sm leading-relaxed text-slate-700">
            <li><h3 className="font-bold text-base mb-1 text-[#031636]">1. Before you fly</h3>Check that your exact phone model supports eSIM and is unlocked. Save your setup instructions and install over Wi-Fi if your provider allows it. Check what starts the validity clock.</li>
            <li><h3 className="font-bold text-base mb-1 text-[#031636]">2. On arrival</h3>Choose the travel line for mobile data. Turn on roaming for that line if required. Turn off home-line data roaming and automatic data switching. Check home-network call and SMS charges separately.</li>
            <li><h3 className="font-bold text-base mb-1 text-[#031636]">3. Before leaving the airport</h3>Switch off Wi-Fi and load a map. If it fails, check the selected line, plan start and provider settings. Keep the profile installed while you contact support. Save offline directions for remote roads.</li>
          </ol>
          <div className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200 space-y-3 text-sm leading-relaxed text-slate-700">
            <h3 className="font-black text-lg text-[#031636]">Buying a local SIM at OR Tambo or Cape Town airport</h3>
            <p>Confirm the outlet, opening hours and stock before relying on an arrivals counter. Allow time for registration. Ask whether the quote includes the SIM, activation and the full data bundle. If you arrive late, a small travel plan can cover the first night.</p>
            <p><a className={link} href="https://www.vodacom.co.za/vodacom/help/rica">Vodacom’s RICA checklist</a> asks foreign nationals for a valid passport. Address evidence depends on the registration route. Confirm acceptable documents with the operator before travelling.</p>
            <p>For a new <a className={link} href="/guides/vodacom-prepaid-esim-setup/">Vodacom prepaid eSIM</a>, register before scanning the store QR code. <a className={link} href="https://www.mtn.co.za/home/esim/">MTN</a> offers online registration for a new prepaid number and directs existing prepaid customers to a store to convert.</p>
          </div>
        </section>

        <section id="best-by-scenario" className="scroll-mt-20 space-y-4">
          <h2 className={heading}>Which SIM fits your trip?</h2>
          <div className="space-y-3 leading-relaxed text-slate-700">
            <p><strong>City break or family visit.</strong> For maps and messaging, try the 1 GB or 3 GB setting. If you’ll be sharing with family, check the hotspot allowance. A phone plan with unlimited data can have a separate sharing limit.</p>
            <p><strong>Driving to Kruger or the Drakensberg.</strong> Ask your accommodation which network works there. Check that the exact package includes it. A provider listing several networks cannot guarantee signal on every road.</p>
            <p><strong>Staying for several weeks.</strong> Compare the current total cost, allowance and validity of <a href="/network/vodacom/" className={link}>Vodacom</a>, <a href="/network/mtn/" className={link}>MTN</a> and <a href="/guides/mvnos-south-africa/" className={link}>other local providers</a>. Include setup, top-ups and any automatic renewal. Check your <a href="/ussd-codes-south-africa/" className={link}>local balance and recharge codes</a>.</p>
          </div>
        </section>

        <section id="going-abroad" className="scroll-mt-20 bg-[#042939] text-white rounded-3xl p-6 sm:p-8 space-y-4 leading-relaxed">
          <h2 className="text-2xl font-black tracking-tight">Travelling abroad from South Africa?</h2>
          <p>The prices above cover use in South Africa. For a week in the UK, for example, compare 1 GB valid for all seven days. Check your network’s roaming price against other options such as a <a className="underline underline-offset-4 font-bold" href="https://www.vodacom.co.za/vodacom/services/convenience-and-security/calling/data-travel-bundles">Vodacom travel bundle</a>, a <a className="underline underline-offset-4 font-bold" href="https://www.cellc.co.za/cellc/travel-esim">Cell C travel eSIM</a>, <a className="underline underline-offset-4 font-bold" href="https://melonmobile.co.za/personal/plans/travel-esim">Melon Travel</a> or a <a className="underline underline-offset-4 font-bold" href="https://saily.com/esim-united-kingdom/">UK travel eSIM</a>. Include any daily charge and check whether calls on your South African number cost extra.</p>
          <p>Crossing borders in Africa? Check every stop in the <a className="underline underline-offset-4 font-bold" href="https://afri-data-cost.com/africa/esim/">Afri Data Cost regional eSIM guide</a>. Do not rely on a South Africa-only plan in another country.</p>
        </section>

        <section className="space-y-4">
          <h2 className={heading}>Travel SIM questions</h2>
          <div className="bg-white rounded-2xl border border-slate-200 divide-y divide-slate-200">
            {faqs.map(({ question, answer }) => (
              <details key={question} className="p-5">
                <summary className="font-bold cursor-pointer">{question}</summary>
                <p className="mt-2 leading-relaxed text-slate-700">{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className={heading}>How we compare</h2>
          <p className="text-sm leading-relaxed text-slate-700">We sort qualifying plans by price. Providers cannot pay for a higher position. Names in the price table link directly to the sources we checked. Only the buttons marked as affiliate links use referral tracking.</p>
          <p className="text-sm leading-relaxed text-slate-700">Before recommending a service, we look for credible customer feedback or test it ourselves. We have not bought or tested these plans in South Africa. Read our <a href="/methodology/" className={link}>methodology</a> and <a href="/editorial-policy/" className={link}>editorial policy</a>.</p>
          <TrustPanel lastReviewed={formatIsoForDisplay(priceCheck)} sources="Provider price lists and activation terms, local operator guidance, European Central Bank reference rates, Trustpilot and the South African app store listings." />
        </section>
      </main>

      <Footer onScrollTo={onScrollTo} onNavigateTo={onNavigate} />
      <MobileNav onScrollTo={onScrollTo} activeSection="guides" />    </div>
  );
};
