import { useState } from "react";
import { createWithdrawal } from "../services/withdrawalService";

export default function WithdrawalsPage() {
  const [correspondentId, setCorrespondentId] = useState("");

  const [amount, setAmount] = useState("");

  const [channel, setChannel] = useState("");

  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await createWithdrawal({
        correspondent_id: correspondentId,
        amount: Number(amount),
        channel,
      });

      setMessage(`Retiro aprobado ✅ ID: ${response.id}`);
    } catch (error: unknown) {
      if (typeof error === "object" && error !== null && "response" in error) {
        const err = error as {
          response?: {
            data?: {
              detail?: string;
            };
          };
        };

        setMessage(err.response?.data?.detail || "Error inesperado");
      } else {
        setMessage("Error inesperado");
      }
    }
  };

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold mb-6">Crear Retiro</h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4 max-w-md">
        <input
          type="text"
          placeholder="Correspondent ID"
          value={correspondentId}
          onChange={(e) => setCorrespondentId(e.target.value)}
          className="border p-2 rounded"
        />

        <input
          type="number"
          placeholder="Monto"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="border p-2 rounded"
        />

        <input
          type="text"
          placeholder="Canal"
          value={channel}
          onChange={(e) => setChannel(e.target.value)}
          className="border p-2 rounded"
        />

        <button type="submit" className="border p-2 rounded">
          Enviar
        </button>
      </form>

      {message && <p className="mt-4">{message}</p>}
    </div>
  );
}
