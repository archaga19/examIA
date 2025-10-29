import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Checkbox } from "./ui/checkbox";
import { Card } from "./ui/card";
import { Progress } from "./ui/progress";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { 
  Upload, 
  FileText, 
  Sparkles, 
  GraduationCap,
  CheckCircle2,
  X,
  Home,
  BarChart3,
  FileStack,
  ChevronDown,
  LogOut,
  User
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { useState } from "react";

interface ExamGeneratorMockupProps {
  onGenerateExam?: (data: any) => void;
  onNavigate?: (page: string) => void;
}

export function ExamGeneratorMockup({ onGenerateExam, onNavigate }: ExamGeneratorMockupProps) {
  const [pdfUploaded, setPdfUploaded] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [materia, setMateria] = useState("");
  const [tematica, setTematica] = useState("");
  const [tiposPreguntas, setTiposPreguntas] = useState<string[]>(["multiple"]);
  const [cantidadPreguntas, setCantidadPreguntas] = useState("10");
  const [archivo, setArchivo] = useState("Análisis_de_Sistemas_y_Diagramas.pdf");

  const handleTipoPreguntaChange = (tipo: string, checked: boolean) => {
    if (checked) {
      setTiposPreguntas([...tiposPreguntas, tipo]);
    } else {
      setTiposPreguntas(tiposPreguntas.filter(t => t !== tipo));
    }
  };

  const handleGenerateExam = () => {
    if (!pdfUploaded || !materia || !tematica || tiposPreguntas.length === 0) {
      return;
    }
    
    const examData = {
      materia,
      tematica,
      tipoPreguntas: tiposPreguntas.join(", "),
      tiposArray: tiposPreguntas,
      cantidadPreguntas,
      archivo,
    };
    
    if (onGenerateExam) {
      onGenerateExam(examData);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-8">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center">
                  <GraduationCap className="h-6 w-6 text-white" />
                </div>
                <span className="font-bold text-xl bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  ExamAI
                </span>
              </div>

              {/* Navigation Menu */}
              <nav className="hidden md:flex items-center gap-1">
                <Button 
                  variant="ghost" 
                  className="gap-2"
                  onClick={() => onNavigate?.('home')}
                >
                  <Home className="h-4 w-4" />
                  Inicio
                </Button>
                <Button variant="ghost" className="gap-2 bg-indigo-50 text-indigo-700">
                  <FileStack className="h-4 w-4" />
                  Mis Exámenes
                </Button>
                <Button variant="ghost" className="gap-2">
                  <BarChart3 className="h-4 w-4" />
                  Reportes
                </Button>
              </nav>
            </div>

            {/* User Profile */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="gap-2">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="bg-indigo-100 text-indigo-700">
                      JP
                    </AvatarFallback>
                  </Avatar>
                  <div className="hidden sm:block text-left">
                    <p className="text-sm font-medium">Dr. Juan Pérez</p>
                    <p className="text-xs text-gray-500">Profesor</p>
                  </div>
                  <ChevronDown className="h-4 w-4 text-gray-500" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuItem>
                  <User className="h-4 w-4 mr-2" />
                  Mi Perfil
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-red-600">
                  <LogOut className="h-4 w-4 mr-2" />
                  Cerrar Sesión
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      {/* Main Title */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-3xl font-bold text-gray-900">Generar Nuevo Examen con IA</h1>
          <p className="text-gray-600 mt-1">Sube tu contenido y configura los parámetros del examen</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Paso 1: Carga de Contenido */}
            <Card className="p-8">
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 mb-2">
                    Paso 1: Sube el Contenido para tu Examen
                  </h2>
                  <p className="text-sm text-gray-600">
                    El archivo PDF servirá como base para que la IA genere las preguntas
                  </p>
                </div>

                {/* Upload Area */}
                {!pdfUploaded && !uploading && (
                  <div 
                    className="border-2 border-dashed border-gray-300 rounded-xl p-12 text-center hover:border-indigo-400 transition-colors cursor-pointer bg-gray-50"
                    onClick={() => setUploading(true)}
                  >
                    <div className="flex flex-col items-center gap-4">
                      <div className="h-20 w-20 rounded-full bg-indigo-100 flex items-center justify-center">
                        <Upload className="h-10 w-10 text-indigo-600" />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900 text-lg">
                          Arrastra y suelta tu archivo PDF aquí
                        </p>
                        <p className="text-gray-600 mt-1">
                          o haz clic para seleccionar el archivo
                        </p>
                      </div>
                      <Button className="mt-2 bg-indigo-600 hover:bg-indigo-700">
                        Seleccionar Archivo
                      </Button>
                      <p className="text-sm text-gray-500">
                        Formatos aceptados: PDF (Máximo 10MB)
                      </p>
                    </div>
                  </div>
                )}

                {/* Uploading Progress */}
                {uploading && !pdfUploaded && (
                  <div className="p-8 bg-blue-50 border border-blue-200 rounded-xl">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
                        <FileText className="h-6 w-6 text-blue-600 animate-pulse" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">
                          Análisis_de_Sistemas_y_Diagramas.pdf
                        </p>
                        <div className="mt-2">
                          <Progress value={75} className="h-2" />
                          <p className="text-sm text-gray-600 mt-1">Cargando... 75%</p>
                        </div>
                      </div>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => setUploading(false)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="mt-4 flex gap-2">
                      <Button 
                        size="sm"
                        onClick={() => {
                          setUploading(false);
                          setPdfUploaded(true);
                        }}
                        className="bg-blue-600 hover:bg-blue-700"
                      >
                        Simular Carga Completa
                      </Button>
                    </div>
                  </div>
                )}

                {/* Uploaded File */}
                {pdfUploaded && (
                  <div className="p-6 bg-green-50 border border-green-200 rounded-xl">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-lg bg-green-100 flex items-center justify-center flex-shrink-0">
                        <FileText className="h-6 w-6 text-green-600" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">
                          Análisis_de_Sistemas_y_Diagramas.pdf
                        </p>
                        <p className="text-sm text-gray-600 mt-1">3.2 MB • Cargado exitosamente</p>
                      </div>
                      <CheckCircle2 className="h-6 w-6 text-green-600 flex-shrink-0" />
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => setPdfUploaded(false)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </Card>

            {/* Paso 2: Configuración del Examen */}
            <Card className="p-8">
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 mb-2">
                    Paso 2: Define los Parámetros del Examen
                  </h2>
                  <p className="text-sm text-gray-600">
                    Completa la información para personalizar tu examen
                  </p>
                </div>

                <div className="space-y-5">
                  {/* Materia */}
                  <div className="space-y-2">
                    <Label htmlFor="materia" className="text-sm font-medium">
                      Materia <span className="text-red-600">*</span>
                    </Label>
                    <Select value={materia} onValueChange={setMateria}>
                      <SelectTrigger id="materia" className="h-11">
                        <SelectValue placeholder="Selecciona la materia" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Gerencia Informática">Gerencia Informática</SelectItem>
                        <SelectItem value="Cálculo I">Cálculo I</SelectItem>
                        <SelectItem value="Cálculo II">Cálculo II</SelectItem>
                        <SelectItem value="Programación">Programación</SelectItem>
                        <SelectItem value="Bases de Datos">Bases de Datos</SelectItem>
                        <SelectItem value="Análisis de Sistemas">Análisis de Sistemas</SelectItem>
                        <SelectItem value="Redes de Computadoras">Redes de Computadoras</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Temática/Unidad */}
                  <div className="space-y-2">
                    <Label htmlFor="tematica" className="text-sm font-medium">
                      Temática / Unidad <span className="text-red-600">*</span>
                    </Label>
                    <Input
                      id="tematica"
                      placeholder="Ej: Análisis de Sistemas y Diagrama de Flujo"
                      className="h-11"
                      value={tematica}
                      onChange={(e) => setTematica(e.target.value)}
                    />
                    <p className="text-xs text-gray-500">
                      Especifica el tema o unidad del contenido del archivo subido
                    </p>
                  </div>

                  {/* Tipo de Preguntas */}
                  <div className="space-y-3">
                    <Label className="text-sm font-medium">
                      Tipo de Preguntas <span className="text-red-600">*</span>
                    </Label>
                    <p className="text-xs text-gray-500">Puedes seleccionar uno o más tipos</p>
                    <div className="space-y-3">
                      <div className="flex items-start space-x-3 p-4 border rounded-lg hover:bg-gray-50">
                        <Checkbox 
                          id="multiple" 
                          checked={tiposPreguntas.includes("multiple")}
                          onCheckedChange={(checked) => handleTipoPreguntaChange("multiple", checked as boolean)}
                          className="mt-1"
                        />
                        <Label htmlFor="multiple" className="flex-1 cursor-pointer font-normal">
                          <span className="font-medium">Opción Múltiple</span>
                          <p className="text-sm text-gray-500">Preguntas con 4 opciones de respuesta</p>
                        </Label>
                      </div>
                      <div className="flex items-start space-x-3 p-4 border rounded-lg hover:bg-gray-50">
                        <Checkbox 
                          id="true-false" 
                          checked={tiposPreguntas.includes("true-false")}
                          onCheckedChange={(checked) => handleTipoPreguntaChange("true-false", checked as boolean)}
                          className="mt-1"
                        />
                        <Label htmlFor="true-false" className="flex-1 cursor-pointer font-normal">
                          <span className="font-medium">Verdadero / Falso</span>
                          <p className="text-sm text-gray-500">Preguntas de verificación</p>
                        </Label>
                      </div>
                      <div className="flex items-start space-x-3 p-4 border rounded-lg hover:bg-gray-50">
                        <Checkbox 
                          id="desarrollo" 
                          checked={tiposPreguntas.includes("desarrollo")}
                          onCheckedChange={(checked) => handleTipoPreguntaChange("desarrollo", checked as boolean)}
                          className="mt-1"
                        />
                        <Label htmlFor="desarrollo" className="flex-1 cursor-pointer font-normal">
                          <span className="font-medium">Desarrollo</span>
                          <p className="text-sm text-gray-500">Preguntas abiertas con respuesta extendida</p>
                        </Label>
                      </div>
                    </div>
                  </div>

                  {/* Cantidad de Preguntas */}
                  <div className="space-y-2">
                    <Label htmlFor="cantidad" className="text-sm font-medium">
                      Cantidad de Preguntas <span className="text-red-600">*</span>
                    </Label>
                    <Input
                      id="cantidad"
                      type="number"
                      placeholder="Ej: 20"
                      min="1"
                      max="100"
                      value={cantidadPreguntas}
                      onChange={(e) => setCantidadPreguntas(e.target.value)}
                      className="h-11"
                    />
                  </div>
                </div>
              </div>
            </Card>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <Button 
                variant="outline" 
                size="lg" 
                className="flex-1 h-12"
                onClick={() => onNavigate?.('home')}
              >
                Cancelar
              </Button>
              <Button 
                size="lg" 
                className="flex-1 h-12 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 gap-2"
                disabled={!pdfUploaded || !materia || !tematica || tiposPreguntas.length === 0}
                onClick={handleGenerateExam}
              >
                <Sparkles className="h-5 w-5" />
                Generar Examen
              </Button>
            </div>

            {(!pdfUploaded || !materia || !tematica || tiposPreguntas.length === 0) && (
              <p className="text-sm text-center text-amber-600 bg-amber-50 p-3 rounded-lg border border-amber-200">
                ⚠️ {!pdfUploaded ? 'Debes cargar un archivo PDF' : tiposPreguntas.length === 0 ? 'Selecciona al menos un tipo de pregunta' : 'Completa todos los campos obligatorios'} antes de generar el examen
              </p>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Progress Indicator */}
            <Card className="p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Progreso</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className={`h-8 w-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                    pdfUploaded ? 'bg-green-100' : 'bg-gray-200'
                  }`}>
                    {pdfUploaded ? (
                      <CheckCircle2 className="h-5 w-5 text-green-600" />
                    ) : (
                      <span className="text-gray-500">1</span>
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">Carga de Contenido</p>
                    <p className="text-sm text-gray-500">
                      {pdfUploaded ? 'Archivo cargado' : 'Sube tu archivo PDF'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center flex-shrink-0">
                    <span className="text-gray-500">2</span>
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">Configuración</p>
                    <p className="text-sm text-gray-500">Completa los parámetros</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center flex-shrink-0">
                    <span className="text-gray-500">3</span>
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">Generación</p>
                    <p className="text-sm text-gray-500">La IA creará el examen</p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Tips */}
            <Card className="p-6 bg-gradient-to-br from-indigo-50 to-purple-50 border-indigo-200">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="h-5 w-5 text-indigo-600" />
                <h3 className="font-semibold text-gray-900">Consejos</h3>
              </div>
              <ul className="space-y-3 text-sm text-gray-700">
                <li className="flex gap-2">
                  <span className="text-indigo-600 flex-shrink-0">•</span>
                  <span>Asegúrate de que el PDF sea claro y legible</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-indigo-600 flex-shrink-0">•</span>
                  <span>La temática específica ayuda a la IA a generar mejores preguntas</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-indigo-600 flex-shrink-0">•</span>
                  <span>Puedes editar las preguntas después de la generación</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-indigo-600 flex-shrink-0">•</span>
                  <span>El tiempo de generación es aproximadamente 30-60 segundos</span>
                </li>
              </ul>
            </Card>

            {/* Requirements */}
            <Card className="p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Campos Obligatorios</h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className={`h-4 w-4 ${pdfUploaded ? 'text-green-600' : 'text-gray-400'}`} />
                  <span className={pdfUploaded ? 'text-gray-900' : 'text-gray-500'}>
                    Archivo PDF cargado
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-4 w-4 rounded-full border-2 border-gray-400" />
                  <span className="text-gray-500">Materia seleccionada</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-4 w-4 rounded-full border-2 border-gray-400" />
                  <span className="text-gray-500">Temática definida</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-4 w-4 rounded-full border-2 border-gray-400" />
                  <span className="text-gray-500">Tipo de preguntas</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-4 w-4 rounded-full border-2 border-gray-400" />
                  <span className="text-gray-500">Cantidad de preguntas</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}