"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { LogOut, Send, UserPlus, CheckCircle } from "lucide-react";

const formSchema = z.object({
  cedula: z.string().min(1, "La cédula es requerida.").regex(/^\d+$/, "La cédula solo debe contener números."),
  nombre: z.string().min(1, "El nombre es requerido."),
  apellido: z.string().min(1, "El apellido es requerido."),
  password: z.string().min(1, "La contraseña es requerida."),
});

type UserData = z.infer<typeof formSchema>;

export function JachoRegistrationForm() {
  const router = useRouter();
  const [users, setUsers] = useState<UserData[]>([]);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const form = useForm<UserData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      cedula: "",
      nombre: "",
      apellido: "",
      password: "",
    },
  });

  useEffect(() => {
    if (successMessage) {
      const timer = setTimeout(() => {
        setSuccessMessage(null);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [successMessage]);

  function onSubmit(data: UserData) {
    const updatedUsers = [...users, data];
    setUsers(updatedUsers);
    
    console.log("Nuevo registro agregado:", data);
    console.log("Todos los registros:", updatedUsers);

    setSuccessMessage(`Registro exitoso. Total de registros: ${updatedUsers.length}`);

    form.reset();
  }

  function handleExit() {
    router.push("/");
  }

  return (
    <Card className="w-full max-w-lg border-2 border-primary/20 shadow-xl">
      <CardHeader>
        <div className="flex items-center gap-3">
            <UserPlus className="h-8 w-8 text-primary"/>
            <CardTitle className="text-2xl font-headline">Registro de Usuario</CardTitle>
        </div>
        <CardDescription>
          Complete el formulario para agregar un nuevo usuario.
        </CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent className="grid gap-4">
            {successMessage && (
                <Alert className="border-green-500/50">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <AlertTitle className="text-green-700">¡Éxito!</AlertTitle>
                    <AlertDescription className="text-green-700">
                        {successMessage}
                    </AlertDescription>
                </Alert>
            )}
            <FormField
              control={form.control}
              name="cedula"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Cédula</FormLabel>
                  <FormControl>
                    <Input placeholder="1234567890" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <FormField
                  control={form.control}
                  name="nombre"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nombre</FormLabel>
                      <FormControl>
                        <Input placeholder="Juan" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="apellido"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Apellido</FormLabel>
                      <FormControl>
                        <Input placeholder="Pérez" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
            </div>
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Contraseña</FormLabel>
                  <FormControl>
                    <Input type="password" placeholder="••••••••" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardFooter className="flex justify-end gap-4 mt-2">
            <Button type="button" variant="outline" onClick={handleExit}>
              <LogOut className="mr-2 h-4 w-4" />
              Salir
            </Button>
            <Button type="submit" className="bg-accent hover:bg-accent/90">
              <Send className="mr-2 h-4 w-4" />
              Aceptar
            </Button>
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
