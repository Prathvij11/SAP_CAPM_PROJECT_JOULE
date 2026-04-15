/**
 * 
 * @On(event = { "CREATE" }, entity = "demoSrv.Product")
 * @param {cds.Request} request - User information, tenant-specific CDS model, headers and query parameters
 * @param {Function} next - Callback function to the next handler
*/
module.exports = async function(request, next) {
  const { Product } = cds.entities;
  const { productID } = request.data;

  if (!productID) {
    return request.reject(400, 'Product ID is required');
  }

  const existingProduct = await SELECT.one.from(Product).where({ productID });

  if (existingProduct) {
    return request.reject(400, `Product with ID ${productID} already exists`);
  }

  return next();
}