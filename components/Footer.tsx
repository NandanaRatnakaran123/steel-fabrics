import Link from "next/link";
import FooterScene from "@/components/FooterScene";
import { company, nav } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="footer">
      <FooterScene />
      <div className="wrap grid three">
        <div>
          <h3>{company.name}</h3>
          <p>{company.tagline}</p>
        </div>
        <div>
          <h3>Explore</h3>
          {nav.map((item) => (
            <p key={item.href}><Link href={item.href}>{item.label}</Link></p>
          ))}
        </div>
        <div>
          <h3>Contact</h3>
          <p>{company.address}</p>
          <p>{company.phone}</p>
          <p><a href={`mailto:${company.email}`}>{company.email}</a></p>
        </div>
      </div>
      <p className="wrap legal">© {new Date().getFullYear()} {company.name}. All rights reserved.</p>
    </footer>
  );
}
