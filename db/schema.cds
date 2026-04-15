namespace Demo;

using { cuid, Currency } from '@sap/cds/common';

entity BusinessPartner : cuid {
  email: String(100);
  phoneNumber: String(20);
  companyName: String(100);
  address: Association to Address;
  products: Association to many Product on products.businessPartner1 = $self;
  purchaseOrders: Association to many PurchaseOrder on purchaseOrders.businessPartner = $self;
  product: Association to Product;
}

entity Address : cuid {
  city: String(50);
  street: String(100);
  building: String(50);
  country: String(50);
  businessPartner: Association to BusinessPartner;
}

@assert.unique: { productID: [productID] }
entity Product : cuid {
  productID: String(50) @mandatory;
  category: String(50);
  description: String(200);
  price: Decimal(10,2);
  Currency: Currency;
  dimensions: String(100);
  businessPartner: Association to many BusinessPartner on businessPartner.product = $self;
  purchaseOrderItems: Association to many PurchaseOrderItems on purchaseOrderItems.product = $self;
  businessPartner1: Association to BusinessPartner;
}

@assert.unique: { orderID: [orderID] }
entity PurchaseOrder : cuid {
  orderID: String(50) @mandatory;
  status: String(20);
  amounts: Decimal(10,2);
  businessPartner: Association to BusinessPartner;
  purchaseOrderItems: Association to many PurchaseOrderItems on purchaseOrderItems.purchaseOrder = $self;
}

entity PurchaseOrderItems : cuid {
  itemPosition: Integer;
  amounts: Decimal(10,2);
  purchaseOrder: Association to PurchaseOrder;
  product: Association to Product;
}

entity Employee : cuid {
  employeeID: String(50) @mandatory;
  employeeName: String(100);
  employeeSalary: Decimal(10,2);
  businessPartner: Association to BusinessPartner;
}