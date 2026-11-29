import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import { trackRouterHelpAction } from '../utils/tracking';

const linkStyle = 'font-bold text-[#1b6d24] underline underline-offset-4';
const summaryStyle = 'cursor-pointer py-3 font-bold text-[#031636]';

export function HuaweiRouterHelp({ adminUrl }: { adminUrl: string }) {
  const [copyMessage, setCopyMessage] = useState('');

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(adminUrl);
      setCopyMessage('Address copied.');
    } catch {
      setCopyMessage('Select the address above and copy it.');
    }
  }

  return (
    <section aria-label="Huawei router login help" className="mb-8 rounded-2xl border border-slate-200 bg-white p-4 text-slate-700 sm:p-6">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
        <a href={adminUrl} target="_blank" rel="noopener noreferrer" onClick={() => trackRouterHelpAction('open_router')}
          className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-[#031636] px-5 font-bold text-white hover:bg-[#1b6d24]">
          Open 192.168.8.1 <ExternalLink aria-hidden="true" className="h-4 w-4" />
        </a>
        <div className="flex flex-wrap items-center gap-x-3 text-sm">
          <code className="select-all">{adminUrl}</code>
          <button type="button" onClick={copyAddress} className={`min-h-11 ${linkStyle}`}>Copy address</button>
        </div>
      </div>
      <p role="status" className="text-sm">{copyMessage}</p>
      <p className="mb-3 mt-2 text-sm">If a search page opens, paste the whole address into your browser’s address bar. The IP uses only numbers and dots.</p>

      <div className="divide-y divide-slate-200 border-y border-slate-200 text-base">
        <details onToggle={event => { if (event.currentTarget.open) trackRouterHelpAction('page_wont_open'); }}>
          <summary className={summaryStyle}>The login page won’t open</summary>
          <p className="pb-4">Open your phone’s Wi-Fi settings and join the network named on your router. Stay connected even if your phone reports “No internet”. Check the management address printed on the router or under its battery cover. If your mobile operator supplied a different address, enter that one. The settings page works locally even when your data bundle has run out.</p>
        </details>
        <details onToggle={event => { if (event.currentTarget.open) trackRouterHelpAction('password_rejected'); }}>
          <summary className={summaryStyle}>Which password do I use?</summary>
          <dl className="grid gap-3 pb-3 sm:grid-cols-2">
            <div><dt className="font-bold">Joining Wi-Fi</dt><dd>Use your Wi-Fi password. The original may be labelled “Wi-Fi Key” or “WLAN Key”.</dd></div>
            <div><dt className="font-bold">Signing in to router settings</dt><dd>Use the management or login password. Check the device label or setup card for the initial password. If someone changed it, use the one they set.</dd></div>
          </dl>
          <p className="pb-4">If the login password is lost, check the recovery instructions for your exact model with Huawei or the operator that supplied it. A factory reset erases saved settings.</p>
        </details>
        <details onToggle={event => { if (event.currentTarget.open) trackRouterHelpAction('change_wifi_password'); }}>
          <summary className={summaryStyle}>How do I change my Wi-Fi password?</summary>
          <ol className="list-decimal space-y-2 pb-4 pl-5">
            <li>Sign in to the router. On supported Huawei <strong>Mobile WiFi</strong> pocket hotspots, open the three-dot menu on the management page and choose the desktop version if the settings are hidden.</li>
            <li>On supported Mobile WiFi and <strong>4G/5G home routers (CPE)</strong>, open <strong>Wi-Fi Settings → Wi-Fi Basic Settings</strong>. Enter a new Wi-Fi password and save it. Operator-branded menus can differ.</li>
            <li>Reconnect your phone and other wireless devices using the new password. The router login password still opens the settings page.</li>
          </ol>
        </details>
      </div>
      <h2 className="mt-5 font-bold text-[#031636]">Logged in, but still offline?</h2>
      <p className="mt-1 text-sm">Check the <Link className={linkStyle} to="/fix/lte-router-connected-no-internet/">LTE router connection</Link>. For a South African SIM, <Link className={linkStyle} to="/guides/check-router-sim-data-balance-and-recharge/">check your remaining data or recharge</Link> through your network provider.</p>
    </section>
  );
}
