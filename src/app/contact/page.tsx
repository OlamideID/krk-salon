import type { Metadata } from "next";
import { share } from "@/lib/share";
import { salon, hours, fullAddress } from "@/lib/content";
import PageHead from "@/components/sub/PageHead";
import MapEmbed from "@/components/ui/MapEmbed";
import ContactForm from "./ContactForm";
import s from "./Contact.module.css";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact Krk Threading Salon and Spa, ${fullAddress}. Call ${salon.phone} or send us a message.`,
  alternates: { canonical: "/contact" },
  ...share("Contact", `Contact Krk Threading Salon and Spa, ${fullAddress}. Call ${salon.phone} or send us a message.`, "/contact"),
};

export default function ContactPage() {
  return (
    <main id="main" className="page">
      <div className="sub__wrap">
        <PageHead
          tag="Contact"
          title="Contact Krk Threading Salon and Spa"
          accent="today!"
          lead="Send us a message and we'll get back to you, or call to book an appointment."
        />
        <div className={s.grid}>
          <ContactForm />
          <aside className={s.side} aria-label="Salon details">
            <div className={s.block}>
              <h2 className="u-small-text-1 u-fonts-64">Call to book</h2>
              <a href={salon.phoneHref} className={s.phone}>
                {salon.phone}
              </a>
            </div>
            <div className={s.block}>
              <h2 className="u-small-text-1 u-fonts-64">Address</h2>
              <address className={s.addr}>
                {salon.address.street}
                <br />
                {salon.address.city}, {salon.address.region} {salon.address.postalCode}
              </address>
            </div>
            <MapEmbed className={s.map} />
            <div className={s.block}>
              <h2 className="u-small-text-1 u-fonts-64">Hours</h2>
              <table className={s.hours}>
                <tbody>
                  {hours.map((d) => (
                    <tr key={d.day}>
                      <th scope="row">{d.day}</th>
                      <td>{d.hours}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
