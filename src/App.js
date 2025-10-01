import "./styles.css";
import { useState, useEffect } from "react";

export default function App() {
  const [amount, setAmount] = useState(1);
  const [fromCur, setFromCur] = useState("EUR");
  const [toCur, setToCur] = useState("USD");
  const [resultat, setResultat] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(
    function () {
      async function convert() {
        setLoading(true);
        const res = await fetch(
          `https://api.frankfurter.app/latest?amount=${amount}&from=${fromCur}&to=${toCur}`
        );
        const data = await res.json();
        console.log(data.rates[toCur]);
        setResultat(data.rates[toCur]);
        setLoading(false);
      }
      if (fromCur === toCur) {
        return setResultat(amount);
      }

      convert();
    },
    [amount, fromCur, toCur]
  );

  return (
    <div className="App">
      <input
        disabled={loading}
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        type="text"
      />
      <select
        disabled={loading}
        value={fromCur}
        onChange={(e) => setFromCur(e.target.value)}
      >
        <option value="USD">USD</option>
        <option value="EUR">EUR</option>
        <option value="CAD">CAD</option>
        <option value="INR">INR</option>
      </select>

      <select
        disabled={loading}
        value={toCur}
        onChange={(e) => setToCur(e.target.value)}
      >
        <option value="USD">USD</option>
        <option value="EUR">EUR</option>
        <option value="CAD">CAD</option>
        <option value="INR">INR</option>
      </select>

      <p>
        {resultat}
        {toCur}
      </p>
    </div>
  );
}
