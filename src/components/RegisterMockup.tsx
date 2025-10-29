import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Checkbox } from "./ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { GraduationCap, User, Mail, Lock, Building2 } from "lucide-react";

export function RegisterMockup() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-8 text-white">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-12 w-12 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center">
                <GraduationCap className="h-7 w-7 text-white" />
              </div>
              <span className="text-2xl font-bold">ExamAI</span>
            </div>
            <h1 className="text-3xl font-bold mb-2">Crear Nueva Cuenta</h1>
            <p className="text-indigo-100">Completa el formulario para registrarte en la plataforma</p>
          </div>

          {/* Form */}
          <div className="p-8 lg:p-12">
            <div className="space-y-6">
              {/* Personal Information */}
              <div className="space-y-4">
                <h3 className="font-semibold text-gray-900">Información Personal</h3>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">Nombre *</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <Input
                        id="firstName"
                        type="text"
                        placeholder="Juan"
                        className="pl-10 h-12"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="lastName">Apellidos *</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <Input
                        id="lastName"
                        type="text"
                        placeholder="Pérez García"
                        className="pl-10 h-12"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email-register">Correo Electrónico *</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <Input
                      id="email-register"
                      type="email"
                      placeholder="correo@ejemplo.com"
                      className="pl-10 h-12"
                    />
                  </div>
                </div>
              </div>

              {/* Organization Information */}
              <div className="space-y-4 pt-4 border-t">
                <h3 className="font-semibold text-gray-900">Información Académica</h3>
                
                <div className="space-y-2">
                  <Label htmlFor="institution">Institución Académica *</Label>
                  <div className="relative">
                    <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <Input
                      id="institution"
                      type="text"
                      placeholder="Universidad Nacional Autónoma"
                      className="pl-10 h-12"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="country">País *</Label>
                  <Select>
                    <SelectTrigger id="country" className="h-12">
                      <SelectValue placeholder="Selecciona un país" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="mx">México</SelectItem>
                      <SelectItem value="es">España</SelectItem>
                      <SelectItem value="ar">Argentina</SelectItem>
                      <SelectItem value="co">Colombia</SelectItem>
                      <SelectItem value="pe">Perú</SelectItem>
                      <SelectItem value="cl">Chile</SelectItem>
                      <SelectItem value="us">Estados Unidos</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Security */}
              <div className="space-y-4 pt-4 border-t">
                <h3 className="font-semibold text-gray-900">Seguridad</h3>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="password-register">Contraseña *</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <Input
                        id="password-register"
                        type="password"
                        placeholder="Mínimo 8 caracteres"
                        className="pl-10 h-12"
                      />
                    </div>
                    <p className="text-xs text-gray-500">
                      Debe contener mayúsculas, minúsculas y números
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="confirm-password">Confirmar Contraseña *</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <Input
                        id="confirm-password"
                        type="password"
                        placeholder="Repite la contraseña"
                        className="pl-10 h-12"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Terms and Conditions */}
              <div className="space-y-4 pt-4 border-t">
                <div className="flex items-start space-x-3">
                  <Checkbox id="terms" className="mt-1" />
                  <label htmlFor="terms" className="text-sm text-gray-700 leading-relaxed cursor-pointer">
                    Acepto los{" "}
                    <a href="#" className="text-indigo-600 hover:text-indigo-700 font-semibold">
                      Términos y Condiciones
                    </a>{" "}
                    y la{" "}
                    <a href="#" className="text-indigo-600 hover:text-indigo-700 font-semibold">
                      Política de Privacidad
                    </a>
                  </label>
                </div>

                <div className="flex items-start space-x-3">
                  <Checkbox id="newsletter" className="mt-1" />
                  <label htmlFor="newsletter" className="text-sm text-gray-700 cursor-pointer">
                    Deseo recibir notificaciones sobre actualizaciones y nuevas funcionalidades
                  </label>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-4 pt-6">
                <Button
                  variant="outline"
                  className="flex-1 h-12"
                >
                  Cancelar
                </Button>
                <Button
                  className="flex-1 h-12 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700"
                >
                  Crear Cuenta
                </Button>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-blue-800">
                  📧 Al crear tu cuenta, recibirás un correo de confirmación para activar tu registro.
                </p>
              </div>

              <div className="text-center text-sm text-gray-600 pt-4">
                ¿Ya tienes una cuenta?{" "}
                <a href="#" className="text-indigo-600 hover:text-indigo-700 font-semibold">
                  Inicia sesión aquí
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}