const products = [
  { id: 1, name: "product01" },
  { id: 2, name: "product02" },
]

const pr01Update = { ...products[0], name: "prod01Upd" }

const pr01ArrUpdXX = [...products, { ...products[0] }]
// const pr01ArrUpdXX = [...products, { ...pr01Update }]

const pr01ArrUpdVV = products.map((i) =>
  i.id === products[0].id ? { ...i, name: "prod01Upd" } : i,
)

console.log({ pr01Update, pr01ArrUpdXX, pr01ArrUpdVV })
