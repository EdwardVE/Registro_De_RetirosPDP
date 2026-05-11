"use client";

import { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import { createWithdrawal } from "../services/withdrawalService";

const MySwal = withReactContent(Swal);

export default function WithdrawalForm() {
  const [correspondentId, setCorrespondentId] = useState("");
  const [amount, setAmount] = useState("");
  const [channel, setChannel] = useState("ventanilla");
  const [loading, setLoading] = useState(false);

  // Estilo personalizado para SweetAlert2 acorde a tu tema
  const toastConfig = {
    background: "#111827", // gray-900
    color: "#fff",
    confirmButtonColor: "#9333ea", // purple-600
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await createWithdrawal({
        correspondent_id: correspondentId,
        amount: Number(amount),
        channel,
      });

      MySwal.fire({
        ...toastConfig,
        title: "¡Éxito!",
        text: `Retiro aprobado. ID: ${response.id.substring(0, 8)}`,
        icon: "success",
      });

      setAmount("");
    } catch (error: unknown) {
      // Cambiamos any por unknown
      let errorMsg = "Error inesperado en el sistema";

      // Verificamos si el error es de Axios
      if (axios.isAxiosError(error)) {
        // Ahora TypeScript sabe que error tiene la estructura de Axios
        errorMsg =
          error.response?.data?.detail ||
          "Error en la comunicación con el servidor";
      } else if (error instanceof Error) {
        // Errores genéricos de JavaScript
        errorMsg = error.message;
      }

      MySwal.fire({
        ...toastConfig,
        title: "Operación Rechazada",
        text: errorMsg,
        icon: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-lg bg-gray-900/80 p-8 rounded-xl border border-gray-800 shadow-2xl backdrop-blur-sm"
    >
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-white">Nuevo Registro</h2>
        <p className="text-gray-400 text-sm">
          Ingrese los datos de la transacción bancaria
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-purple-400 mb-2">
            ID Corresponsal
          </label>
          <input
            required
            type="text"
            value={correspondentId}
            onChange={(e) => setCorrespondentId(e.target.value)}
            className="w-full bg-gray-950 border border-gray-800 text-white rounded-lg px-4 py-3 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none transition"
            placeholder="UUID del corresponsal"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-purple-400 mb-2">
            Monto del Retiro (COP)
          </label>
          <input
            required
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full bg-gray-950 border border-gray-800 text-white rounded-lg px-4 py-3 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none transition"
            placeholder="Min $10.000 - Max $1.000.000"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-purple-400 mb-2">
            Canal de Atención
          </label>
          <select
            value={channel}
            onChange={(e) => setChannel(e.target.value)}
            className="w-full bg-gray-950 border border-gray-800 text-white rounded-lg px-4 py-3 focus:border-purple-500 outline-none transition appearance-none"
          >
            <option value="ventanilla">Ventanilla</option>
            <option value="movil">Dispositivo Móvil</option>
          </select>
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          disabled={loading}
          type="submit"
          className={`w-full py-4 rounded-lg font-bold text-white shadow-lg transition duration-300 ${
            loading
              ? "bg-gray-800 cursor-not-allowed"
              : "bg-purple-600 hover:bg-purple-700 shadow-purple-500/20"
          }`}
        >
          {loading ? "Procesando..." : "REGISTRAR OPERACIÓN"}
        </motion.button>
      </form>
    </motion.div>
  );
}
