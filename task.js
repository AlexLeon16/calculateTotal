function calculateTotalMortgage(percent, contribution, amount, countMonths) {
  // Проверка и преобразование аргументов в числа
  const parsedPercent = parseFloat(percent);
  const parsedContribution = parseFloat(contribution);
  const parsedAmount = parseFloat(amount);
  const parsedCountMonths = parseFloat(countMonths);
  
  // Если хотя бы один аргумент не является числом (или NaN), возвращаем false
  if (isNaN(parsedPercent) || isNaN(parsedContribution) || 
      isNaN(parsedAmount) || isNaN(parsedCountMonths)) {
    return false;
  }
  
  // Если тело кредита меньше или равно 0, возвращаем 0
  const loanBody = parsedAmount - parsedContribution;
  if (loanBody <= 0) {
    return 0;
  }
  
  // Преобразование процентной ставки: из годовой в месячную (от 0 до 1)
  const monthlyRate = (parsedPercent / 100) / 12;
  
  // Расчёт ежемесячного платежа по формуле:
  // Платёж = S * (P + (P / (((1 + P)^n) - 1)))
  const monthlyPayment = loanBody * (monthlyRate + (monthlyRate / (Math.pow(1 + monthlyRate, parsedCountMonths) - 1)));
  
  // Общая сумма выплат = ежемесячный платёж * количество месяцев
  const totalPayment = monthlyPayment * parsedCountMonths;
  
  // Округление до двух знаков после запятой
  const roundedTotal = Math.round(totalPayment * 100) / 100;
  
  return roundedTotal;
}

// Для проверки работы функции (раскомментируйте при необходимости)
/*
console.log(calculateTotalMortgage(10, 0, 50000, 12));   // 52749.53
console.log(calculateTotalMortgage(10, 1000, 50000, 12)); // 51694.54
console.log(calculateTotalMortgage(10, 0, 20000, 24));   // 22149.56
console.log(calculateTotalMortgage(10, 1000, 20000, 24)); // 21042.09
console.log(calculateTotalMortgage(10, 20000, 20000, 24)); // 0
console.log(calculateTotalMortgage(10, 0, 10000, 36));   // 11616.19
console.log(calculateTotalMortgage(15, 0, 10000, 36));   // 12479.52
*/