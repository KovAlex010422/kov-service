import { company } from "@/src/data/company";
import HeroProjectSlider from "../HeroProjectSlider/HeroProjectSlider";

export default function Hero() {
  return (
    <section className="overflow-x-clip bg-gradient-to-br from-orange-50 via-white to-orange-100 py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          {/* Ліва колонка */}
          <div className="min-w-0">
            <span className="inline-block rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-orange-600">
              Інженерні системи • Будинок • Сад
            </span>

            <h1 className="mt-5 text-3xl font-bold leading-tight text-slate-900 sm:mt-6 md:text-5xl">
              Комплексні послуги для дому та подвір'я
            </h1>

            <p className="mt-4 text-lg leading-relaxed text-slate-600 sm:mt-6 sm:text-xl">
              Електрика, сантехніка, опалення, вентиляція, автополив та догляд
              за територією.
            </p>

            {/* Кнопки + контакти */}
            <div className="mt-5 flex flex-wrap items-center gap-5 sm:gap-6">
              <div className="flex flex-wrap gap-2.5 sm:gap-3">
                <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700 sm:text-sm">
                  ⚡ Відповідь протягом дня
                </span>

                <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-medium text-orange-700 sm:text-sm">
                  ✅ Безкоштовна консультація по телефону
                </span>
              </div>

              {/* Локація та графік */}
              <div className="flex flex-col justify-center gap-1">
                <a
                  href={`tel:${company.phoneDisplay.replace(/[^\d+]/g, "")}`}
                  className="font-semibold text-slate-800 hover:text-orange-600"
                >
                  📞 {company.phoneDisplay}
                </a>

                <p className="text-sm text-slate-600 sm:text-base">
                  📍 {company.location}
                </p>

                <p className="text-sm text-slate-600 sm:text-base">
                  🕒 {company.workTime}
                </p>
              </div>
            </div>
          </div>

          {/* Права колонка */}
          <div className="min-w-0">
            <HeroProjectSlider />
          </div>
        </div>
      </div>
    </section>
  );
}