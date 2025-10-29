import { useState } from "react";
import { LoginMockup } from "./components/LoginMockup";
import { RegisterMockup } from "./components/RegisterMockup";
import { ExamGeneratorMockup } from "./components/ExamGeneratorMockup";
import { ExamPreviewMockup } from "./components/ExamPreviewMockup";
import { DashboardMockup } from "./components/DashboardMockup";
import { ExamListMockup } from "./components/ExamListMockup";
import { Toaster } from "./components/ui/sonner";
import { toast } from "sonner@2.0.3";

export default function App() {
  const [currentPage, setCurrentPage] = useState("login");
  const [examData, setExamData] = useState<any>(null);
  const [savedExams, setSavedExams] = useState<any[]>([]);

  const handleLogin = () => {
    setCurrentPage("home");
  };

  const handleGenerateExam = (data: any) => {
    setExamData(data);
    setCurrentPage("preview");
  };

  const handleSaveExam = (data: any) => {
    const newExam = {
      ...examData,
      ...data,
      fechaCreacion: new Date().toLocaleDateString('es-ES'),
    };
    setSavedExams([...savedExams, newExam]);
    toast.success("¡Examen guardado exitosamente!", {
      description: "Tu examen ha sido guardado y está listo para usarse.",
    });
    setTimeout(() => {
      setCurrentPage("home");
    }, 1000);
  };

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
  };

  return (
    <>
      <Toaster position="top-right" richColors />
      <div className="min-h-screen">
        {/* Development Navigation Bar - Only visible in mockup */}
        <div className="bg-white border-b sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-2">
          <div className="flex items-center gap-2 overflow-x-auto">
            <span className="text-xs text-gray-500 mr-2">Dev Navigation:</span>
            {[
              { id: 'login', label: '1. Login' },
              { id: 'register', label: '2. Registro' },
              { id: 'home', label: '3. Inicio' },
              { id: 'generator', label: '4. Generador' },
              { id: 'preview', label: '5. Previsualización' },
              { id: 'dashboard', label: '6. Dashboard' },
            ].map((page) => (
              <button
                key={page.id}
                onClick={() => setCurrentPage(page.id)}
                className={`px-3 py-1 text-xs rounded-md transition-colors whitespace-nowrap ${
                  currentPage === page.id
                    ? 'bg-indigo-100 text-indigo-700 font-medium'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {page.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      {currentPage === "login" && <LoginMockup onLogin={handleLogin} />}
      {currentPage === "register" && <RegisterMockup />}
      {currentPage === "home" && (
        <ExamListMockup 
          onNavigate={handleNavigate} 
          savedExams={savedExams}
        />
      )}
      {currentPage === "generator" && (
        <ExamGeneratorMockup 
          onGenerateExam={handleGenerateExam}
          onNavigate={handleNavigate}
        />
      )}
      {currentPage === "preview" && (
        <ExamPreviewMockup 
          examData={examData}
          onSave={handleSaveExam}
          onNavigate={handleNavigate}
        />
      )}
      {currentPage === "dashboard" && <DashboardMockup />}
      </div>
    </>
  );
}
