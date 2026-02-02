import React from 'react';
import { orderBookData } from '../data/cryptoData';
import '../styles/OrderBook.css';

const OrderBook = () => {
  return (
    <div className="order-book">
      <h3>Order Book</h3>
      <div className="order-tabs">
        <button className="active">Buy Orders</button>
        <button>Sell Orders</button>
      </div>
      <div className="order-table">
        <div className="table-header">
          <span>Price</span>
          <span>Amount</span>
          <span>Total</span>
        </div>
        {orderBookData.buy.map((order, index) => (
          <div key={index} className="table-row buy">
            <span className="price">{order.price}</span>
            <span>{order.amount}</span>
            <span>{order.total}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrderBook;
