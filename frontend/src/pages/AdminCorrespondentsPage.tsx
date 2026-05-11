"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import type { CorrespondentResponse } from "../types/correspondent";
import { getCorrespondents } from "../services/correspondentService";
import { isAxiosError } from "axios";
import Swal from "sweetalert2";

export default function AdminCorrespondentsPage() {
  const [correspondents, setCorrespondents] = useState<CorrespondentResponse[]>(
    [],
  );
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    try {
      setLoading(true);

      const data = await getCorrespondents();

      setCorrespondents(data);
    } catch (error) {
      let msg = "No se pudo conectar con el servidor";

      if (isAxiosError(error)) {
        msg = error.response?.data?.detail || msg;
      }

      Swal.fire({
        title: "Error",
        text: msg,
        icon: "error",
        background: "#111827",
        color: "#fff",
        confirmButtonColor: "#9333ea",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      await loadData();
    };

    fetchData();
  }, []);
  return (
    <main className="min-h-screen bg-gray-950 text-white pt-24 px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-6xl mx-auto"
      >
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-purple-400">
              Panel de Corresponsales
            </h1>
            <p className="text-gray-400 text-sm">
              Monitoreo de límites y estados de bloqueo
            </p>
          </div>
          <button
            onClick={loadData}
            className="bg-gray-900 border border-gray-800 p-2 rounded-lg hover:border-purple-500 transition"
          >
            🔄 Actualizar
          </button>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-purple-500"></div>
          </div>
        ) : (
          <div className="overflow-x-auto bg-gray-900/50 border border-gray-800 rounded-xl backdrop-blur-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-800 bg-gray-800/30 text-purple-300">
                  <th className="p-4 font-semibold uppercase text-xs">
                    Nombre
                  </th>
                  <th className="p-4 font-semibold uppercase text-xs">
                    Límite Diario
                  </th>
                  <th className="p-4 font-semibold uppercase text-xs">
                    Saldo Actual
                  </th>
                  <th className="p-4 font-semibold uppercase text-xs">
                    Estado
                  </th>
                  <th className="p-4 font-semibold uppercase text-xs text-right">
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody>
                {correspondents.map((c) => (
                  <tr
                    key={c.id}
                    className="border-b border-gray-800 hover:bg-purple-500/5 transition group"
                  >
                    <td className="p-4">
                      <div className="font-medium text-white">{c.name}</div>
                      <div className="text-[10px] text-gray-500 font-mono">
                        {c.id}
                      </div>
                    </td>
                    <td className="p-4 text-gray-300">
                      ${parseFloat(c.daily_limit).toLocaleString()}
                    </td>
                    <td className="p-4">
                      <span className="text-purple-400 font-semibold">
                        ${parseFloat(c.current_balance).toLocaleString()}
                      </span>
                    </td>
                    <td className="p-4">
                      {c.is_blocked ? (
                        <span className="flex items-center gap-1.5 text-red-400 text-xs bg-red-400/10 px-2 py-1 rounded-full border border-red-400/20">
                          <span className="w-1.5 h-1.5 bg-red-400 rounded-full animate-pulse" />
                          Bloqueado
                        </span>
                      ) : (
                        <span className="flex items-center gap-1.5 text-green-400 text-xs bg-green-400/10 px-2 py-1 rounded-full border border-green-400/20">
                          <span className="w-1.5 h-1.5 bg-green-400 rounded-full" />
                          Activo
                        </span>
                      )}
                    </td>
                    <td className="p-4 text-right">
                      <button className="text-gray-500 hover:text-purple-400 text-sm transition font-medium">
                        Ver Detalles
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </motion.div>
    </main>
  );
}
