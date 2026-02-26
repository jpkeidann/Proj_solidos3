const Cone = require('../Models/Cone')

describe('Testes de Versão 1.0.0 - Sólidos Geométricos', () => {
    test('Teste unitário da Área da Base', () => {
        const cone = new Cone(2, 2)
        const resultado = 12.566
        expect(cone.calcularAreaBase()).toBeCloseTo(resultado, 3)

    })
    test('Teste unitário da Área da Base', () => {
        const cone = new Cone(2, 2)
        const resultado = 2.828
        expect(cone.calcularGeratriz()).toBeCloseTo(resultado, 3)

    })
    test('Teste unitário da Área da Lateral', () => {
        const cone = new Cone(2, 2)
        const resultado = 17.772
        expect(cone.calcularAreaLateral()).toBeCloseTo(resultado, 3)

    })
    test('Teste unitário da Área Total', () => {
        const cone = new Cone(2, 2)
        const resultado = 30.338
        expect(cone.calcularAreaTotal()).toBeCloseTo(resultado, 3)

    })
})