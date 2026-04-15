/**
 * 
 * @On(event = { "CREATE" }, entity = "demoSrv.Employee")
 * @param {cds.Request} request - User information, tenant-specific CDS model, headers and query parameters
 * @param {Function} next - Callback function to the next handler
 */
module.exports = async function(request, next) {
  const { Employee } = cds.entities;
  
  // Retrieve the highest salary from the Employee entity
  const highestSalaryEmployee = await SELECT.one.from(Employee).orderBy({ ref: ['employeeSalary'], sort: 'desc' });

  // Check if a result was found
  if (highestSalaryEmployee) {
    console.log(`Highest salary is: ${highestSalaryEmployee.employeeSalary}`);
  } else {
    console.log('No employees found.');
  }

  return next();
}