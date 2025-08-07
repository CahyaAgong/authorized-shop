import Social from "@components/Social";
import config from "@config/config.json";
import menu from "@config/menu.json";
import social from "@config/social.json";
import { markdownify } from "@lib/utils/textConverter";
import Link from "next/link";

const Footer = () => {
  const { copyright } = config.params;
  return (
    <footer className="pt-5 pb-12 bg-theme-dark">
      <div className="container text-center">
        {/* footer menu */}
        <ul className="mb-8 hidden space-x-4">
          {menu.footer.map((menu) => (
            <li className="inline-block" key={menu.name}>
              <Link href={menu.url} className="p-4 text-light hover:text-white">
                {menu.name}
              </Link>
            </li>
          ))}
        </ul>
        {/* social icons */}
        <Social source={social} className="social-icons mb-8" />
        <div className="flex w-100 text-left mb-10">
          <div>
            <h3 className="text-light mb-2">Hubungi Kami</h3>
            <p>WhatsApp: 081528570986</p>
            <p>Email: cvafciptasemangat@gmail.com</p>
            <p>Alamat: Jl.Keputih tegal timur ruko City home kuning</p>
          </div>
        </div>
        {/* copyright */}
        {markdownify(copyright, "p", "text-light")}
      </div>
    </footer>
  );
};

export default Footer;
