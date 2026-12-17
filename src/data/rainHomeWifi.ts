// A dated home broadband comparison. The historical mobile catalogue and its
// evidence IDs remain separate from these fixed-wireless packages.
export const rainHomeWifi = {
  checked: '2026-12-17',
  sources: {
    plans: 'https://www.rain.co.za/5Ghomewifi',
    terms: 'https://www.rain.co.za/legal',
    faq: 'https://www.rain.co.za/faqs',
    homeAndMobile: 'https://www.rain.co.za/rainoneunlimited'
  },
  plans: [
    { name: 'Unlimited Home', monthly: 679, speed: 'Up to 30 Mbps', equipment: 'the101 router' },
    { name: 'Unlimited Home Pro', monthly: 799, speed: 'Up to 60 Mbps', equipment: 'the101 Pro router' },
    { name: 'Unlimited Home Premium', monthly: 1199, speed: 'No plan speed cap', equipment: 'the101 Pro router and two WiFi extenders' }
  ],
  rainOneMonthly: 995
} as const;

export function rainHomeWifiSchema(url: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Rain 5G home WiFi packages',
    url,
    itemListElement: rainHomeWifi.plans.map((plan, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Service',
        name: `Rain ${plan.name}`,
        serviceType: '5G home WiFi',
        areaServed: 'ZA',
        provider: { '@type': 'Organization', name: 'Rain' },
        description: `${plan.speed}. Includes ${plan.equipment} on loan.`,
        url,
        offers: {
          '@type': 'Offer',
          priceSpecification: {
            '@type': 'UnitPriceSpecification',
            price: plan.monthly,
            priceCurrency: 'ZAR',
            unitCode: 'MON'
          }
        }
      }
    }))
  };
}
