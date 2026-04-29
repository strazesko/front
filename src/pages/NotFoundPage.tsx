import { Link } from "react-router-dom";
import { Button } from "../components/ui/Button";

export const NotFoundPage = () => {
  return (
    <div className="container mx-auto px-4 max-w-3xl py-16 text-center">
      <h1 className="text-3xl md:text-4xl font-bold text-[var(--color-medical-blue)] mb-4">Сторінку не знайдено</h1>
      <p className="text-lg text-slate-600 mb-8">
        Можливо, матеріал ще переноситься зі старого сайту або посилання змінилося.
      </p>
      <div className="flex flex-col sm:flex-row justify-center gap-3">
        <Link to="/">
          <Button>На головну</Button>
        </Link>
        <Link to="/services">
          <Button variant="outline">Відділення</Button>
        </Link>
      </div>
    </div>
  );
};
