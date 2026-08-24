import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import { savePayment } from '../../hooks/useOrders'

const METHODS = [
  { id: 'mobile_money', label: 'Mobile Money' },
  { id: 'carte', label: 'Carte bancaire' },
  { id: 'paiement_livraison', label: 'Paiement à la livraison' },
]

export default function PaymentForm() {
  const [params] = useSearchParams()
  const orderId = params.get('order')
  const { total, clearCart } = useCart()
  const navigate = useNavigate()
  const [method, setMethod] = useState('mobile_money')
  const [loading, setLoading] = useState(false)

  const handleConfirm = async () => {
    setLoading(true)
    await savePayment({ orderId, method, amount: total })
    clearCart()
    navigate(`/confirmation?order=${orderId}`)
  }

  return (
    <div className="max-w-lg mx-auto space-y-4">
      <p className="text-graphite text-sm mb-2">Montant à payer</p>
      <p className="text-3xl font-display font-semibold mb-6">{total.toLocaleString('fr-FR')} FCFA</p>

      <div className="space-y-2">
        {METHODS.map((m) => (
          <button
            key={m.id}
            onClick={() => setMethod(m.id)}
            className={`w-full text-left border rounded-lg px-4 py-3 text-sm ${method === m.id ? 'border-ink bg-mist' : 'border-line'}`}
          >
            {m.label}
          </button>
        ))}
      </div>

      <button disabled={loading} onClick={handleConfirm} className="btn-primary w-full mt-4">
        {loading ? 'Traitement...' : 'Confirmer le paiement'}
      </button>
    </div>
  )
}
