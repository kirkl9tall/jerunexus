import { redirect, permanentRedirect } from 'next/navigation';
import { cookies } from 'next/headers';
import { locales, type Locale } from '@/lib/translations';

/** 
 * Send visitors to their last-chosen language (persisted by LocalePersist).
 * For first-time visitors (like Googlebot), permanently redirect to de-CH 
 * so search engines correctly map the root to the default locale. 
 */
export default function RootPage() {
  const cookieLocale = cookies().get('jn_locale')?.value;
  if (cookieLocale && locales.includes(cookieLocale as Locale)) {
    redirect(`/${cookieLocale}`);
  } else {
    permanentRedirect('/de-CH');
  }
}
