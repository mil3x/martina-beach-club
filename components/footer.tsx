"use client"

import Link from "next/link"
import { Facebook, Instagram, MapPin, Phone, Clock } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Opening Hours - Left Section */}
          <div className="text-center md:text-left">
            <h3 className="text-lg font-bold text-[#EC168C] mb-4">Opening Hours.</h3>
            <div className="flex items-center justify-center md:justify-start gap-3">
              <Clock className="h-5 w-5 text-[#EC168C]" />
              <span className="text-[#EC168C] font-medium">Friday & Saturday - 22:00 to 03:00 hrs</span>
            </div>
          </div>

          {/* Location - Center Section */}
          <div className="text-center">
            <h3 className="text-lg font-bold text-[#EC168C] mb-4">Location.</h3>
            <div className="space-y-2">
              <div className="flex items-center justify-center gap-3">
                <MapPin className="h-5 w-5 text-[#EC168C] flex-shrink-0" />
                <span className="text-[#EC168C] font-medium text-sm leading-relaxed">
                  Blvd. Kukulcán km. 14.2, No.1, Zona Hotelera, Cancún, Q. Roo. C.P.77500
                </span>
              </div>
              <div className="flex items-center justify-center gap-3">
                <Phone className="h-5 w-5 text-[#EC168C]" />
                <span className="text-[#EC168C] font-medium">(998) 740 3887</span>
              </div>
            </div>
          </div>

          {/* Social Media - Right Section */}
          <div className="text-center md:text-right">
            <h3 className="text-lg font-bold text-[#EC168C] mb-4">Find us on social media.</h3>
            <div className="flex gap-4 justify-center md:justify-end">
              <Link
                href="#"
                className="p-2 hover:bg-[#EC168C]/10 rounded-full transition-colors duration-200"
                aria-label="Facebook"
              >
                <Facebook className="h-6 w-6 text-[#EC168C]" />
              </Link>
              <Link
                href="#"
                className="p-2 hover:bg-[#EC168C]/10 rounded-full transition-colors duration-200"
                aria-label="Instagram"
              >
                <Instagram className="h-6 w-6 text-[#EC168C]" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-100 mt-8 pt-8 text-center">
          <p className="text-gray-500 text-sm">© 2024 Martina Beach Club. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
