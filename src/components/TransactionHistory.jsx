function Transaction({ type, amount, currency }) {
  return (
    <>
      <td>{type}</td>
      <td>{amount}</td>
      <td>{currency}</td>
    </>
  );
}

export function TransactionHistory({items}) {
  return (
    <table className="transaction-history">
      <thead>
        <tr>
          <th>Type</th>
          <th>Amount</th>
          <th>Currency</th>
        </tr>
      </thead>

      <tbody>
        {items.map(a => {
            return (
                <tr key={a.id}>
                    <Transaction 
                        type={a.type}
                        amount={a.amount}
                        currency={a.currency}
                    />
                </tr>
            )
        })}
        <tr>
          <td>Invoice</td>
          <td>125</td>
          <td>USD</td>
        </tr>
      </tbody>
    </table>
  );
}
