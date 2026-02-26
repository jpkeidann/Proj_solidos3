const Cone = require('./Models/Cone')

const cone = new Cone(2,2)

const areaBase = cone.calcularAreaBase()
const areaLateral = cone.calcularAreaLateral()
console.log(`área da base = ${areaBase}`)
console.log(`área da lateral = ${areaLateral}`)
