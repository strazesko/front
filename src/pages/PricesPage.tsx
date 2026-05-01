import { Fragment, useMemo, useState } from "react";
import { Download, HelpCircle, Loader2, Printer, Search, ServerCrash } from "lucide-react";
import { Button } from "../components/ui/Button";
import {
  useGetCategoriesQuery,
  useGetPricesSettingsQuery,
  useGetTariffsQuery,
} from "../store/api/strapi";

const ALL_CATEGORY = "Всі";

const formatPrice = (value: number) =>
  value.toLocaleString("uk-UA", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

export const PricesPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>(ALL_CATEGORY);

  const categoriesQuery = useGetCategoriesQuery();
  const tariffsQuery = useGetTariffsQuery();
  const settingsQuery = useGetPricesSettingsQuery();

  const isLoading = categoriesQuery.isLoading || tariffsQuery.isLoading || settingsQuery.isLoading;
  const error = categoriesQuery.error || tariffsQuery.error || settingsQuery.error;

  const categoriesList = useMemo(
    () => (categoriesQuery.data ?? []).map((c) => c.name),
    [categoriesQuery.data],
  );
  const tariffs = tariffsQuery.data ?? [];

  const filteredTariffs = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    return tariffs.filter((tariff) => {
      const matchesSearch =
        !query ||
        tariff.name.toLowerCase().includes(query) ||
        tariff.shortName.toLowerCase().includes(query) ||
        tariff.code.toLowerCase().includes(query);
      const matchesCategory = activeCategory === ALL_CATEGORY || tariff.category === activeCategory;

      return matchesSearch && matchesCategory;
    });
  }, [activeCategory, searchTerm, tariffs]);

  const groupedTariffs = useMemo(() => {
    const visibleCategories = activeCategory === ALL_CATEGORY ? categoriesList : [activeCategory];

    return visibleCategories
      .map((category) => ({
        category,
        items: filteredTariffs.filter((tariff) => tariff.category === category),
      }))
      .filter((group) => group.items.length > 0);
  }, [activeCategory, categoriesList, filteredTariffs]);

  const handlePrint = () => window.print();

  return (
    <div className="container mx-auto px-4 max-w-6xl py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-[var(--color-medical-blue)] mb-8 text-center md:text-left">
        Платні послуги та ціни
      </h1>

      <section className="bg-slate-50 border border-slate-200 rounded-xl p-6 text-slate-700 mb-10 max-w-4xl">
        <p className="text-lg leading-relaxed">
          Платні послуги надаються у випадках, коли послуга не покривається державною програмою за пакетами НСЗУ,
          виконується без електронного направлення або обирається пацієнтом додатково як послуга підвищеного комфорту.
        </p>
        {settingsQuery.data && (
          <p className="mt-4 text-sm font-semibold text-slate-500">
            Дані перенесено з файлу {settingsQuery.data.sourceFile || "—"}. Тарифи вводяться в дію з{" "}
            {settingsQuery.data.effectiveDate || "—"}.
          </p>
        )}
      </section>

      <div className="flex flex-col lg:flex-row gap-8 mb-12">
        <div className="lg:w-3/4">
          <div className="flex flex-col md:flex-row gap-4 justify-between mb-5">
            <div className="relative w-full md:w-1/2">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Пошук за назвою або кодом..."
                className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-[var(--color-medical-teal)] focus:border-[var(--color-medical-teal)] outline-none"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                disabled={isLoading || !!error}
              />
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="flex items-center" onClick={handlePrint}>
                <Download className="w-4 h-4 mr-2" /> Завантажити PDF
              </Button>
              <Button variant="outline" onClick={handlePrint} className="hidden sm:flex" aria-label="Роздрукувати">
                <Printer className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {!isLoading && !error && categoriesList.length > 0 && (
            <div className="mb-5 rounded-xl border border-slate-200 bg-white p-3">
              <div className="flex max-h-56 flex-wrap gap-2 overflow-y-auto pr-1">
                {[ALL_CATEGORY, ...categoriesList].map((category) => {
                  const count =
                    category === ALL_CATEGORY
                      ? tariffs.length
                      : tariffs.filter((tariff) => tariff.category === category).length;

                  return (
                    <button
                      key={category}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                        activeCategory === category
                          ? "bg-[var(--color-medical-blue)] text-white"
                          : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                      }`}
                      onClick={() => setActiveCategory(category)}
                    >
                      {category}
                      <span
                        className={
                          activeCategory === category ? "ml-2 text-blue-100" : "ml-2 text-slate-400"
                        }
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {!isLoading && !error && (
            <div className="mb-3 flex flex-col gap-2 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
              <p>
                Показано {filteredTariffs.length} з {tariffs.length} послуг у {categoriesList.length}{" "}
                категоріях.
              </p>
              <p className="italic">Вартість вказана у гривнях за 1 послугу.</p>
            </div>
          )}

          <div className="bg-white border rounded-xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[760px]">
                <thead>
                  <tr className="bg-slate-50 border-b">
                    <th className="p-4 font-semibold text-slate-600 w-24">Код</th>
                    <th className="p-4 font-semibold text-slate-600">Назва послуги</th>
                    <th className="p-4 font-semibold text-slate-600 w-32">Одиниця</th>
                    <th className="p-4 font-semibold text-[var(--color-medical-blue)] text-right w-40">
                      Вартість (грн)
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {isLoading ? (
                    <tr>
                      <td colSpan={4} className="p-12 text-center text-slate-500">
                        <Loader2 className="mx-auto mb-3 h-8 w-8 animate-spin text-[var(--color-medical-teal)]" />
                        Завантажуємо тарифи з бази...
                      </td>
                    </tr>
                  ) : error ? (
                    <tr>
                      <td colSpan={4} className="p-12 text-center text-rose-600">
                        <ServerCrash className="mx-auto mb-3 h-8 w-8" />
                        Не вдалося завантажити прайс. Спробуйте оновити сторінку пізніше.
                      </td>
                    </tr>
                  ) : groupedTariffs.length > 0 ? (
                    groupedTariffs.map((group) => (
                      <Fragment key={group.category}>
                        <tr key={`${group.category}-heading`} className="bg-blue-50">
                          <td colSpan={4} className="px-4 py-3 text-sm font-bold uppercase tracking-wide text-blue-900">
                            {group.category}
                          </td>
                        </tr>
                        {group.items.map((tariff) => (
                          <tr
                            key={tariff.code}
                            className="border-b last:border-0 hover:bg-slate-50 transition-colors"
                          >
                            <td className="p-4 align-top text-sm font-bold text-slate-500">{tariff.code}</td>
                            <td className="p-4 align-top text-slate-800 font-medium">
                              <span>{tariff.name}</span>
                            </td>
                            <td className="p-4 align-top text-slate-500 text-sm">{tariff.unit}</td>
                            <td className="p-4 align-top text-right font-bold text-[var(--color-medical-teal)]">
                              {formatPrice(tariff.price)}
                            </td>
                          </tr>
                        ))}
                      </Fragment>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={4} className="p-8 text-center text-slate-500">
                        Послуг за вашим запитом не знайдено.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="lg:w-1/4 space-y-6">
          <div className="bg-[var(--color-medical-blue)] text-white p-6 rounded-xl shadow-md">
            <h3 className="font-bold text-xl mb-4">Як оплатити</h3>
            <ul className="space-y-3 font-medium text-sm text-blue-50">
              <li>
                <strong className="text-white block">Де оплатити:</strong> У касі Інституту (1 поверх поліклініки).
              </li>
              <li>
                <strong className="text-white block">Спосіб оплати:</strong> Приймаються банківські картки через термінал та готівка.
              </li>
              <li>
                <strong className="text-white block">Підтвердження:</strong> На кожну оплачену послугу обов&apos;язково видається фіскальний чек.
              </li>
            </ul>
          </div>

          <div className="bg-white border p-6 rounded-xl shadow-sm">
            <h3 className="font-bold text-lg mb-4 flex items-center">
              <HelpCircle className="w-5 h-5 mr-2 text-[var(--color-medical-teal)]" /> Часті питання
            </h3>
            <div className="space-y-4 text-sm">
              <div>
                <p className="font-semibold text-slate-800">Чи можна отримати консультацію без направлення?</p>
                <p className="text-slate-600 mt-1">Так, але в такому випадку консультація буде платною згідно з тарифами.</p>
              </div>
              <hr className="border-slate-100" />
              <div>
                <p className="font-semibold text-slate-800">Чи остаточна вартість у таблиці?</p>
                <p className="text-slate-600 mt-1">Так, у таблиці показана підсумкова вартість послуги згідно з чинним тарифом.</p>
              </div>
              <hr className="border-slate-100" />
              <div>
                <p className="font-semibold text-slate-800">Де видається чек?</p>
                <p className="text-slate-600 mt-1">Фіскальний чек та акт виконаних робіт видаються безпосередньо у касі під час оплати.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
