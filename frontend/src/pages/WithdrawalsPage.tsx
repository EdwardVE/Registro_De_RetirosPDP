"use client";

import { motion } from "framer-motion";
import WithdrawalForm from "../components/WithdrawalForm";

export default function WithdrawalsPage() {
  return (
    <main className="min-h-screen bg-gray-950 text-white flex flex-col items-center justify-center p-6">
      {/* Círculos decorativos de fondo (opcional para estilo moderno) */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-900/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-900/10 rounded-full blur-[120px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-10"
      >
        <h1 className="text-5xl font-extrabold tracking-tight mb-4">
          Registro de retiros <span className="text-purple-500">PDP</span>
        </h1>
        <div className="h-1 w-20 bg-purple-600 mx-auto rounded-full" />
        <p className="mt-4 text-gray-400 font-medium uppercase tracking-widest text-xs">
          Sistema de Corresponsalía Bancaria
        </p>
      </motion.div>

      <WithdrawalForm />

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-12 text-gray-500 text-sm italic"
      >
        Horario de atención: 07:00 AM — 07:00 PM
      </motion.p>
    </main>
  );
}
