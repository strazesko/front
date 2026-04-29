import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Layout } from "./components/layout/Layout";
import { Home } from "./pages/Home";
import { AppointmentPage } from "./pages/AppointmentPage";
import { HospitalizationPage } from "./pages/HospitalizationPage";
import { PricesPage } from "./pages/PricesPage";
import { ContactsPage } from "./pages/ContactsPage";
import { AdministrationPage } from "./pages/AdministrationPage";
import { PatientRoutePage } from "./pages/PatientRoutePage";
import { FaqPage } from "./pages/FaqPage";
import { NszuPage } from "./pages/NszuPage";
import { ReferralInstructionPage } from "./pages/ReferralInstructionPage";
import { ServicesPage } from "./pages/ServicesPage";
import { DepartmentPage } from "./pages/DepartmentPage";
import { AboutPage } from "./pages/AboutPage";
import { AboutHistoryPage, AboutMediaPage, AboutNewsPage } from "./pages/AboutSectionPages";
import { EducationPage } from "./pages/EducationPage";
import { EducationDetailPage } from "./pages/EducationDetailPage";
import { DoctorsPage } from "./pages/DoctorsPage";
import { ProfessionalsPage } from "./pages/ProfessionalsPage";
import { NotFoundPage } from "./pages/NotFoundPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="patients/appointment" element={<AppointmentPage />} />
          <Route path="patients/hospitalization" element={<HospitalizationPage />} />
          <Route path="patients/route" element={<PatientRoutePage />} />
          <Route path="prices" element={<PricesPage />} />
          <Route path="contacts" element={<ContactsPage />} />
          <Route path="administration" element={<AdministrationPage />} />
          <Route path="services" element={<ServicesPage />} />
          <Route path="services/:slug" element={<DepartmentPage />} />
          <Route path="doctors" element={<DoctorsPage />} />
          <Route path="professionals" element={<ProfessionalsPage />} />
          <Route path="education" element={<EducationPage />} />
          <Route path="education/:slug" element={<EducationDetailPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="about/history" element={<AboutHistoryPage />} />
          <Route path="about/news" element={<AboutNewsPage />} />
          <Route path="about/media" element={<AboutMediaPage />} />
          <Route path="faq" element={<FaqPage />} />
          <Route path="nszu" element={<NszuPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
        <Route path="nszu/referral-instruction" element={<ReferralInstructionPage />} />
      </Routes>
    </BrowserRouter>
  );
}
