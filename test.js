// Только для задачи №2 - 8 тестов (как на картинке)
describe("Домашнее задание к занятию 1. «Основные понятия»", function() {
    
    describe("Задача №2. Кредитный калькулятор", function() {
        
        it("верно считать кредит: кейс #1", function() {
            expect(calculateTotalMortgage(10, 0, 50000, 12)).toBe(52749.53);
        });
        
        it("верно считать кредит: кейс #2", function() {
            expect(calculateTotalMortgage(10, 1000, 50000, 12)).toBe(51694.54);
        });
        
        it("верно считать кредит: кейс #3", function() {
            expect(calculateTotalMortgage(10, 0, 20000, 24)).toBe(22149.56);
        });
        
        it("верно считать кредит: кейс #4", function() {
            expect(calculateTotalMortgage(10, 1000, 20000, 24)).toBe(21042.09);
        });
        
        it("верно считать кредит: кейс #5", function() {
            expect(calculateTotalMortgage(10, 20000, 20000, 24)).toBe(0);
        });
        
        it("верно считать кредит: кейс #6", function() {
            expect(calculateTotalMortgage(10, 0, 10000, 36)).toBe(11616.19);
        });
        
        it("верно считать кредит: кейс #7", function() {
            expect(calculateTotalMortgage(15, 0, 10000, 36)).toBe(12479.52);
        });
        
        it("должна вернуть false при нечисловых значениях", function() {
            expect(calculateTotalMortgage("abc", 0, 50000, 12)).toBe(false);
        });
    });
});