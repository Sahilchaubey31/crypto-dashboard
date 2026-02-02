export const cryptoStats = [
  {
    id: 1,
    amount: "$2,478.90",
    label: "Total Balance",
    change: "+2.5%",
    trend: "up",
    chartColor: "#8B5CF6",
    chartData: [
      { value: 20 }, { value: 35 }, { value: 25 }, { value: 45 }, 
      { value: 30 }, { value: 50 }, { value: 40 }, { value: 55 }
    ]
  },
  {
    id: 2,
    amount: "$3,27.23",
    label: "BTC & Coins",
    change: "+1.2%",
    trend: "up",
    chartColor: "#10B981",
    chartData: [
      { value: 30 }, { value: 25 }, { value: 40 }, { value: 35 }, 
      { value: 50 }, { value: 45 }, { value: 55 }, { value: 50 }
    ]
  },
  {
    id: 3,
    amount: "$2,478.90",
    label: "Total Deposit",
    change: "-0.8%",
    trend: "down",
    chartColor: "#EC4899",
    chartData: [
      { value: 40 }, { value: 30 }, { value: 45 }, { value: 35 }, 
      { value: 50 }, { value: 40 }, { value: 55 }, { value: 45 }
    ]
  },
  {
    id: 4,
    amount: "$52,478.90",
    label: "American Express",
    change: "+3.1%",
    trend: "up",
    chartColor: "#F59E0B",
    chartData: [
      { value: 25 }, { value: 40 }, { value: 30 }, { value: 50 }, 
      { value: 35 }, { value: 55 }, { value: 45 }, { value: 60 }
    ]
  }
];

export const orderBookData = {
  buy: [
    { price: "19,966", amount: "0.05400", total: "1,078.16" },
    { price: "19,965", amount: "0.05400", total: "1,078.11" },
    { price: "19,964", amount: "0.05400", total: "1,078.06" }
  ],
  sell: [
    { price: "19,967", amount: "0.05400", total: "1,078.22" },
    { price: "19,968", amount: "0.05400", total: "1,078.27" },
    { price: "19,969", amount: "0.05400", total: "1,078.33" }
  ]
};

export const tradingData = [
  { time: "09:00", price: 19800, volume: 120 },
  { time: "10:00", price: 19600, volume: 150 },
  { time: "11:00", price: 19900, volume: 180 },
  { time: "12:00", price: 19700, volume: 140 },
  { time: "13:00", price: 20100, volume: 200 },
  { time: "14:00", price: 20300, volume: 220 },
  { time: "15:00", price: 20000, volume: 190 },
  { time: "16:00", price: 20200, volume: 210 }
];
