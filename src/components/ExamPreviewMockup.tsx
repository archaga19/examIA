import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Checkbox } from "./ui/checkbox";
import { 
  GraduationCap,
  Eye,
  Download,
  Share2,
  Edit3,
  Save,
  Trash2,
  Plus,
  Clock,
  FileText,
  CheckCircle2
} from "lucide-react";

interface ExamPreviewMockupProps {
  examData?: any;
  onSave?: (data: any) => void;
  onNavigate?: (page: string) => void;
}

export function ExamPreviewMockup({ examData, onSave, onNavigate }: ExamPreviewMockupProps) {
  const getTipoLabel = (tipo: string) => {
    const tipos: any = {
      'multiple': 'Opción Múltiple',
      'true-false': 'Verdadero/Falso',
      'desarrollo': 'Desarrollo',
      'mixto': 'Mixto'
    };
    return tipos[tipo] || 'Mixto';
  };

  const getTiposBadges = () => {
    if (examData?.tiposArray && examData.tiposArray.length > 0) {
      return examData.tiposArray.map((tipo: string) => getTipoLabel(tipo));
    }
    return [getTipoLabel(examData?.tipoPreguntas)];
  };

  const handleSave = () => {
    if (onSave) {
      onSave(examData);
    }
  };
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center">
                <GraduationCap className="h-6 w-6 text-white" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="font-bold text-gray-900">Previsualización de Examen</h1>
                  <Badge variant="secondary" className="bg-green-100 text-green-700">
                    Editable
                  </Badge>
                </div>
                <p className="text-sm text-gray-500">Examen Parcial IA - Unidad 1</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="gap-2">
                <Eye className="h-4 w-4" />
                Vista Previa
              </Button>
              <Button variant="outline" size="sm" className="gap-2">
                <Share2 className="h-4 w-4" />
                Compartir
              </Button>
              <Button variant="outline" size="sm" className="gap-2">
                <Download className="h-4 w-4" />
                Exportar PDF
              </Button>
              <Button 
                className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 gap-2"
                onClick={handleSave}
              >
                <Save className="h-4 w-4" />
                Guardar Cambios
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Exam Header Card */}
        <Card className="p-8 mb-6 bg-white">
          <div className="space-y-4">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <Input
                  defaultValue={`Examen - ${examData?.materia || 'Sin título'}`}
                  className="text-2xl font-bold border-0 p-0 h-auto focus-visible:ring-0"
                />
                <div className="flex items-center gap-4 mt-4 flex-wrap">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <FileText className="h-4 w-4" />
                    <span>{examData?.tematica || 'Sin temática'}</span>
                  </div>
                  <Badge variant="outline">{examData?.cantidadPreguntas || '0'} preguntas</Badge>
                  {getTiposBadges().map((label, index) => (
                    <Badge key={index} variant="outline" className="bg-indigo-50 text-indigo-700 border-indigo-200">
                      {label}
                    </Badge>
                  ))}
                </div>
              </div>
              <Button variant="ghost" size="sm" className="gap-2">
                <Edit3 className="h-4 w-4" />
                Editar
              </Button>
            </div>

            <Textarea
              defaultValue={`Instrucciones: Lee cuidadosamente cada pregunta antes de responder. Este examen contiene ${examData?.cantidadPreguntas || '0'} preguntas de tipo ${getTipoLabel(examData?.tipoPreguntas)}.`}
              rows={2}
              className="resize-none"
            />

            <div className="flex items-center gap-4 text-sm">
              <span className="text-gray-600">Profesor:</span>
              <Input defaultValue="Dr. Juan Pérez García" className="max-w-xs h-9" />
              <span className="text-gray-600">Fecha:</span>
              <Input type="date" defaultValue="2025-11-15" className="max-w-xs h-9" />
            </div>
          </div>
        </Card>

        {/* Questions Section */}
        <div className="space-y-6">
          {/* Section Header */}
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-gray-900">Preguntas del Examen</h2>
            <Button variant="outline" size="sm" className="gap-2">
              <Plus className="h-4 w-4" />
              Agregar Pregunta
            </Button>
          </div>

          {/* Question 1 - Multiple Choice */}
          <Card className="p-6 hover:shadow-md transition-shadow">
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex gap-3 flex-1">
                  <Badge className="bg-indigo-100 text-indigo-700 flex-shrink-0">
                    Opción Múltiple
                  </Badge>
                  <div className="flex-1">
                    <div className="flex items-start gap-2">
                      <span className="font-semibold text-gray-900">1.</span>
                      <Textarea
                        defaultValue="¿Cuál de las siguientes NO es una técnica de aprendizaje supervisado?"
                        className="flex-1 border-0 p-0 resize-none focus-visible:ring-1 min-h-0"
                        rows={2}
                      />
                    </div>
                  </div>
                </div>
                <div className="flex gap-1 flex-shrink-0">
                  <Button variant="ghost" size="sm">
                    <Edit3 className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Trash2 className="h-4 w-4 text-red-600" />
                  </Button>
                </div>
              </div>

              <div className="space-y-2 pl-8">
                <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer">
                  <input type="radio" name="q1" className="mt-1" />
                  <Input
                    defaultValue="A) Regresión lineal"
                    className="border-0 p-0 h-auto focus-visible:ring-1"
                  />
                </div>
                <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer">
                  <input type="radio" name="q1" className="mt-1" />
                  <Input
                    defaultValue="B) Árboles de decisión"
                    className="border-0 p-0 h-auto focus-visible:ring-1"
                  />
                </div>
                <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-green-50 cursor-pointer border border-green-200 bg-green-50">
                  <input type="radio" name="q1" className="mt-1" defaultChecked />
                  <Input
                    defaultValue="C) K-means clustering"
                    className="border-0 p-0 h-auto focus-visible:ring-1 bg-transparent"
                  />
                  <CheckCircle2 className="h-5 w-5 text-green-600 flex-shrink-0" />
                </div>
                <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer">
                  <input type="radio" name="q1" className="mt-1" />
                  <Input
                    defaultValue="D) Redes neuronales"
                    className="border-0 p-0 h-auto focus-visible:ring-1"
                  />
                </div>
              </div>


            </div>
          </Card>

          {/* Question 2 - True/False */}
          <Card className="p-6 hover:shadow-md transition-shadow">
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex gap-3 flex-1">
                  <Badge className="bg-purple-100 text-purple-700 flex-shrink-0">
                    Verdadero/Falso
                  </Badge>
                  <div className="flex-1">
                    <div className="flex items-start gap-2">
                      <span className="font-semibold text-gray-900">2.</span>
                      <Textarea
                        defaultValue="El overfitting ocurre cuando un modelo se ajusta demasiado a los datos de entrenamiento y no generaliza bien a datos nuevos."
                        className="flex-1 border-0 p-0 resize-none focus-visible:ring-1 min-h-0"
                        rows={2}
                      />
                    </div>
                  </div>
                </div>
                <div className="flex gap-1 flex-shrink-0">
                  <Button variant="ghost" size="sm">
                    <Edit3 className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Trash2 className="h-4 w-4 text-red-600" />
                  </Button>
                </div>
              </div>

              <div className="flex gap-4 pl-8">
                <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-green-50 cursor-pointer border border-green-200 bg-green-50 flex-1">
                  <input type="radio" name="q2" defaultChecked />
                  <span className="font-medium">Verdadero</span>
                  <CheckCircle2 className="h-5 w-5 text-green-600 ml-auto" />
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer flex-1">
                  <input type="radio" name="q2" />
                  <span className="font-medium">Falso</span>
                </div>
              </div>


            </div>
          </Card>

          {/* Question 3 - Open Question */}
          <Card className="p-6 hover:shadow-md transition-shadow">
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex gap-3 flex-1">
                  <Badge className="bg-blue-100 text-blue-700 flex-shrink-0">
                    Pregunta Abierta
                  </Badge>
                  <div className="flex-1">
                    <div className="flex items-start gap-2">
                      <span className="font-semibold text-gray-900">3.</span>
                      <Textarea
                        defaultValue="Explica la diferencia entre aprendizaje supervisado y no supervisado. Proporciona al menos un ejemplo de cada uno."
                        className="flex-1 border-0 p-0 resize-none focus-visible:ring-1 min-h-0"
                        rows={2}
                      />
                    </div>
                  </div>
                </div>
                <div className="flex gap-1 flex-shrink-0">
                  <Button variant="ghost" size="sm">
                    <Edit3 className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Trash2 className="h-4 w-4 text-red-600" />
                  </Button>
                </div>
              </div>

              <div className="pl-8">
                <Textarea
                  placeholder="Espacio para la respuesta del estudiante..."
                  rows={4}
                  className="resize-none bg-gray-50"
                  disabled
                />
              </div>

              <div className="pl-8 pt-2 border-t">
                <div>
                  <p className="text-sm font-medium text-gray-700 mb-2">Criterios de Evaluación:</p>
                  <Textarea
                    defaultValue="- Definición clara de ambos conceptos (2 pts)&#10;- Ejemplos apropiados de cada tipo (2 pts)&#10;- Claridad y coherencia (1 pt)"
                    rows={3}
                    className="text-sm resize-none"
                  />
                </div>
              </div>
            </div>
          </Card>

          {/* Summary Card */}
          <Card className="p-6 bg-gradient-to-br from-indigo-50 to-purple-50 border-indigo-200">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <h3 className="font-semibold text-gray-900">Resumen del Examen</h3>
                <div className="flex items-center gap-6 text-sm text-gray-600 flex-wrap">
                  <span>Total de preguntas: <strong className="text-gray-900">{examData?.cantidadPreguntas || '0'}</strong></span>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span>Tipos:</span>
                    {getTiposBadges().map((label, index) => (
                      <Badge key={index} className="bg-indigo-100 text-indigo-700 text-xs">
                        {label}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <Button 
                  variant="outline"
                  onClick={() => onNavigate?.('generator')}
                >
                  Volver al Generador
                </Button>
                <Button 
                  className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 gap-2"
                  onClick={() => {
                    handleSave();
                    onNavigate?.('home');
                  }}
                >
                  <Save className="h-4 w-4" />
                  Guardar y Publicar
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
