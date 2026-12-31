import { ArrowUpRight, CalendarCheck, Clock, Mail, MapPin, MessageCircle, Phone, ShieldCheck, Sparkles } from "lucide-react";
import ContactForm from "@/components/contact/ContactForm";
import {
  CALENDLY_URL,
  COMPANY_ADDRESS_LINE,
  MAP_EMBED_URL,
  MAP_LINK_URL,
  OFFICE_HOURS_IST,
  OFFICE_HOURS_NOTE,
  OFFICE_PHONE,
  US_PHONE,
  WHATSAPP_BUSINESS_URL,
} from "@/data/company";
import s from "./agency.module.css";
import launch from "./launch-preview.module.css";

export function ProjectEnquiry({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <section id="start-project" tabIndex={-1} className={`${launch.enquiry} ${standalone ? launch.enquiryPage : ""}`} aria-labelledby="enquiry-heading">
      <div className={`${s.wrap} ${launch.enquiryFrame}`}>
        <div className={`${launch.enquiryIntro} ${launch.reveal}`}>
          <p className={launch.sectionLabel}><Sparkles size={15} aria-hidden="true" /> Start a project</p>
          <Heading id="enquiry-heading">What would you like to <em>build?</em></Heading>
          <p>Tell us about your idea. On a free discovery call, we can talk through the goals and timing before putting together a proposal.</p>
          <div className={launch.enquiryActions}>
            <a href={WHATSAPP_BUSINESS_URL} className={launch.goldButton} target="_blank" rel="noopener noreferrer">
              <MessageCircle size={18} aria-hidden="true" /> Chat on WhatsApp <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <a href={standalone ? "#book" : "/contact#book"} className={launch.enquirySecondary}>
              <CalendarCheck size={18} aria-hidden="true" /> Book a free call
            </a>
          </div>
          {standalone && (
            <dl className={launch.contactDetails}>
              <div>
                <dt><Mail size={17} aria-hidden="true" /> Email</dt>
                <dd><a href="mailto:abhi@amextech.org">abhi@amextech.org</a></dd>
              </div>
              <div>
                <dt><Phone size={17} aria-hidden="true" /> Phone</dt>
                <dd><a href={`tel:${OFFICE_PHONE.tel}`}>{OFFICE_PHONE.display}</a> (India)</dd>
                <dd><a href={`tel:${US_PHONE.tel}`}>{US_PHONE.display}</a> (US)</dd>
              </div>
              <div>
                <dt><Clock size={17} aria-hidden="true" /> Office hours</dt>
                <dd>Monday–Saturday, {OFFICE_HOURS_IST} ({OFFICE_HOURS_NOTE}).</dd>
              </div>
              <div>
                <dt><ShieldCheck size={17} aria-hidden="true" /> Need an NDA?</dt>
                <dd>We can discuss one before you share sensitive details.</dd>
              </div>
            </dl>
          )}
        </div>
        <div className={`${launch.formPanel} ${launch.reveal}`}>
          <h3 className={launch.formTitle}>Send a project brief</h3>
          <p className={launch.formNote}>A few sentences are enough. Fields marked * are required.</p>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}

export default function AgencyContact() {
  return (
    <div className={s.site}>
      <ProjectEnquiry standalone />
      <section id="book" className={`${s.wrap} ${launch.contactBody} ${launch.bookingSection}`}>
        <h2 className="mb-2 text-3xl tracking-tight">Book a free call</h2>
        <p className="mb-5 text-sm text-[#48463e]">Pick a time that suits you. The calendar shows times in your time zone.</p>
        <iframe
          title="Book a call with Amex Technology"
          src={`${CALENDLY_URL}?hide_gdpr_banner=1&background_color=ffffff&primary_color=94712e`}
          width="100%"
          height="700"
          loading="lazy"
          className="w-full rounded-lg border border-[#ded9cb] bg-white"
        />
        <a href={CALENDLY_URL} className={s.textLink} target="_blank" rel="noopener noreferrer">
          Open Calendly directly <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </section>
      <section className={`${s.wrap} ${launch.contactBody}`}>
        <h2 className="mb-2 text-3xl tracking-tight">Find us in Ahmedabad</h2>
        <a href={MAP_LINK_URL} className={`${s.textLink} mb-4`}>
          <MapPin size={17} aria-hidden="true" /> {COMPANY_ADDRESS_LINE}
        </a>
        <iframe
          title="Map showing the Amex Technology office in Ahmedabad, Gujarat"
          src={MAP_EMBED_URL}
          width="100%"
          height="400"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="w-full rounded-lg border border-[#ded9cb]"
        />
      </section>
    </div>
  );
}
