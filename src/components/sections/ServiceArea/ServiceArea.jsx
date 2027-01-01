export default function ServiceArea() {
  const cities = [
    "Гайсин",
    "Ладижин",
    "Тростянець",
    "Немирів",
    "Бершадь",
    "Теплик",
    "Вінниця",
    "Умань",
  ];

  return (
    <section className="py-10 bg-orange-50 dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-slate-900 dark:text-slate-100 mb-4">
          Працюємо по Вінницькій області
        </h2>

        <p className="text-center text-slate-600 dark:text-slate-400 mb-8">
          Виїзд на об'єкти та консультації по домовленості
        </p>

        <div className="flex flex-wrap justify-center gap-3">
          {cities.map((city) => (
            <span
              key={city}
              className="
                px-4
                py-2
                bg-white
                dark:bg-slate-800
                text-slate-800
                dark:text-slate-200
                rounded-full
                shadow-sm
                border
                border-orange-100
                dark:border-slate-700
              "
            >
              {city}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}