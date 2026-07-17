"use client";

import { useEffect } from "react";
import { registrarVisita } from "@/lib/historico";

export default function RegistrarVisita({ id }: { id: string }) {
  useEffect(() => {
    registrarVisita(id);
  }, [id]);

  return null;
}
