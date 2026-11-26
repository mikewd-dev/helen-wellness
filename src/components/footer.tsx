import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLocationDot, faPhone } from '@fortawesome/free-solid-svg-icons';
import { faFacebook, faXTwitter, faInstagram } from '@fortawesome/free-brands-svg-icons';
import Link from 'next/link';

export function Footer() {
  return (
    <footer id="contact" className="w-full scroll-mt-20 border-t border-border/60 py-12 pb-16">
      <div className="container mx-auto px-6 sm:px-8 max-w-6xl">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          <div className="space-y-4">
            <h2 className="font-heading text-lg font-semibold tracking-wide md:text-xl text-foreground">
              Contact Info
            </h2>
            <div className="space-y-3 text-slate-600 text-sm md:text-base">
              <div className="flex items-start gap-3">
                <FontAwesomeIcon icon={faLocationDot} className="mt-1 h-4 w-4 shrink-0 text-slate-700" />
                <div>
                  <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase mb-0.5">Address</p>
                  <p className="text-foreground font-medium">Pembroke Broadway</p>
                  <p>Camberley GU15 3XD</p>
                </div>
              </div>
              <div className="flex items-start gap-3 pt-1">
                <FontAwesomeIcon icon={faPhone} className="mt-1 h-4 w-4 shrink-0 text-slate-700" />
                <div>
                  <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase mb-0.5">Phone</p>
                  <a href="tel:+447379151728" className="text-foreground hover:underline font-medium">
                    +44 7379 151728
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="font-heading text-lg font-semibold tracking-wide md:text-xl text-foreground">
              Opening Hours
            </h2>
            <div className="space-y-1 text-slate-600 text-sm md:text-base">
              <p className="font-medium text-foreground">Monday – Sunday</p>
              <p className="text-muted-foreground text-xs uppercase tracking-wider">By appointment only</p>
              <p className="pt-1 text-slate-700">10:00 AM – 5:00 PM</p>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="font-heading text-lg font-semibold tracking-wide md:text-xl text-foreground">
              Follow Us
            </h2>
            <ul className="space-y-2.5 text-sm md:text-base">
              <li>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 text-slate-600 hover:text-foreground transition-colors"
                >
                  <FontAwesomeIcon icon={faFacebook} className="h-5 w-5 shrink-0" />
                  <span>Facebook</span>
                </a>
              </li>
              <li>
                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 text-slate-600 hover:text-foreground transition-colors"
                >
                  <FontAwesomeIcon icon={faXTwitter} className="h-5 w-5 shrink-0" />
                  <span>Twitter</span>
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 text-slate-600 hover:text-foreground transition-colors"
                >
                  <FontAwesomeIcon icon={faInstagram} className="h-5 w-5 shrink-0" />
                  <span>Instagram</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border/40 pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} Camberley Wellness &amp; Massage. All rights reserved.</p>
          <Link href="/privacy" className="hover:text-foreground hover:underline transition-colors">
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}