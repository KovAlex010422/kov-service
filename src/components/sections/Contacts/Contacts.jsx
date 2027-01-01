import {
  Phone,
  MapPin,
  MessageCircle,
  Send,
} from "lucide-react";

import { FaYoutube } from "react-icons/fa";

import { company } from "@/src/data/company";

export default function Contacts() {
  return (
    <section
      id="contacts"
      className="pt-8 pb-8 bg-white dark:bg-slate-950 transition-colors duration-300"
    >
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-slate-900 dark:text-slate-100 mb-4">
          Контакти
        </h2>

        <p className="text-center text-slate-600 dark:text-slate-400 mb-6">
          Зв'яжіться з нами будь-яким зручним способом
        </p>

        <div className="grid md:grid-cols-2 gap-4">
          {/* Телефон */}
          <a
            href={`tel:${company.phone}`}
            className="
              bg-white
              dark:bg-slate-900
              p-6
              rounded-2xl
              border
              border-transparent
              dark:border-slate-800
              shadow-sm
              hover:shadow-lg
              dark:hover:bg-slate-800
              dark:hover:border-orange-500/40
              transition
              flex
              gap-4
              items-center
            "
          >
            <Phone className="text-orange-500 dark:text-orange-400" />

            <div>
              <h3 className="font-semibold text-slate-900 dark:text-slate-100">
                Телефон
              </h3>

              <p className="text-slate-600 dark:text-slate-400">
                {company.phoneDisplay}
              </p>
            </div>
          </a>

          {/* Telegram */}
          <a
            href={company.telegram}
            target="_blank"
            rel="noopener noreferrer"
            className="
              bg-white
              dark:bg-slate-900
              p-6
              rounded-2xl
              border
              border-transparent
              dark:border-slate-800
              shadow-sm
              hover:shadow-lg
              dark:hover:bg-slate-800
              dark:hover:border-orange-500/40
              transition
              flex
              gap-4
              items-center
            "
          >
            <Send className="text-orange-500 dark:text-orange-400" />

            <div>
              <h3 className="font-semibold text-slate-900 dark:text-slate-100">
                Telegram
              </h3>

              <p className="text-slate-600 dark:text-slate-400">
                Написати повідомлення
              </p>
            </div>
          </a>

          {/* WhatsApp */}
          <a
            href={company.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="
              bg-white
              dark:bg-slate-900
              p-6
              rounded-2xl
              border
              border-transparent
              dark:border-slate-800
              shadow-sm
              hover:shadow-lg
              dark:hover:bg-slate-800
              dark:hover:border-orange-500/40
              transition
              flex
              gap-4
              items-center
            "
          >
            <MessageCircle className="text-orange-500 dark:text-orange-400" />

            <div>
              <h3 className="font-semibold text-slate-900 dark:text-slate-100">
                WhatsApp
              </h3>

              <p className="text-slate-600 dark:text-slate-400">
                Швидкий зв'язок
              </p>
            </div>
          </a>

          {/* YouTube */}
          <a
            href={company.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="
              bg-white
              dark:bg-slate-900
              p-6
              rounded-2xl
              border
              border-transparent
              dark:border-slate-800
              shadow-sm
              hover:shadow-lg
              dark:hover:bg-slate-800
              dark:hover:border-orange-500/40
              transition
              flex
              gap-4
              items-center
            "
          >
            <FaYoutube className="text-orange-500 dark:text-orange-400" />

            <div>
              <h3 className="font-semibold text-slate-900 dark:text-slate-100">
                YouTube
              </h3>

              <p className="text-slate-600 dark:text-slate-400">
                Переглянути наші відео
              </p>
            </div>
          </a>

          {/* Локація */}
          <div
            className="
              bg-white
              dark:bg-slate-900
              p-6
              rounded-2xl
              border
              border-transparent
              dark:border-slate-800
              shadow-sm
              flex
              gap-4
              items-center
              md:col-span-2
            "
          >
            <MapPin className="text-orange-500 dark:text-orange-400" />

            <div>
              <h3 className="font-semibold text-slate-900 dark:text-slate-100">
                Локація
              </h3>

              <p className="text-slate-600 dark:text-slate-400">
                {company.location}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}