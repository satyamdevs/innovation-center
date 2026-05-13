"use client";

import { MapPin, Phone, Mail } from "lucide-react";
import { siteConfig } from "@/data/site";
import { SvgLinkedin, SvgFacebook, SvgInstagram, SvgYoutube } from "./SocialIcons";
import Image from "next/image";

const socialIcons: Record<string, React.ElementType> = {
  linkedin: SvgLinkedin,
  facebook: SvgFacebook,
  instagram: SvgInstagram,
  youtube: SvgYoutube,
};

export default function Footer() {
  return (
    <footer id="contact" className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <div className="relative w-10 h-10">
                <Image
                  src={siteConfig.logos.college}
                  alt={siteConfig.collegeName}
                  fill
                  className="object-contain brightness-0 invert opacity-70"
                  onError={(e) => {
                    const img = e.target as HTMLImageElement;
                    img.style.display = "none";
                  }}
                />
              </div>
              <div className="w-px h-10 bg-gray-700" />
              <div className="relative w-10 h-10">
                <Image
                  src={siteConfig.logos.center}
                  alt={siteConfig.centerName}
                  fill
                  className="object-contain brightness-0 invert opacity-70"
                  onError={(e) => {
                    const img = e.target as HTMLImageElement;
                    img.style.display = "none";
                  }}
                />
              </div>
              <div>
                <h3 className="text-white font-semibold text-base">{siteConfig.centerName}</h3>
                <p className="text-gray-500 text-xs">{siteConfig.collegeName}</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              A dynamic hub where ideas turn into innovation. Empowering students to explore, experiment, and build solutions beyond classroom learning.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2.5">
              {siteConfig.navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-white text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="mt-0.5 text-blue-400 shrink-0" />
                <span className="text-sm text-gray-400">{siteConfig.contact.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-blue-400 shrink-0" />
                <a href={`tel:${siteConfig.contact.phone}`} className="text-sm text-gray-400 hover:text-white transition-colors">
                  {siteConfig.contact.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-blue-400 shrink-0" />
                <a href={`mailto:${siteConfig.contact.email}`} className="text-sm text-gray-400 hover:text-white transition-colors">
                  {siteConfig.contact.email}
                </a>
              </li>
            </ul>
            <div className="flex gap-3 mt-6">
              {Object.entries(socialIcons).map(([key, Icon]) => {
                const url = siteConfig.socialLinks[key as keyof typeof siteConfig.socialLinks];
                if (!url) return null;
                return (
                  <a
                    key={key}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-lg bg-gray-800 hover:bg-blue-600 flex items-center justify-center transition-all"
                  >
                    <Icon size={16} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <p className="text-center text-sm text-gray-600">
            &copy; {new Date().getFullYear()} {siteConfig.centerName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
