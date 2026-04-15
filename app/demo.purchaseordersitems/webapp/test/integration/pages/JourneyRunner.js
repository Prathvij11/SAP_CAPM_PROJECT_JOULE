sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"demo/purchaseordersitems/test/integration/pages/PurchaseOrderItemsList",
	"demo/purchaseordersitems/test/integration/pages/PurchaseOrderItemsObjectPage"
], function (JourneyRunner, PurchaseOrderItemsList, PurchaseOrderItemsObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('demo/purchaseordersitems') + '/test/flpSandbox.html#demopurchaseordersitems-tile',
        pages: {
			onThePurchaseOrderItemsList: PurchaseOrderItemsList,
			onThePurchaseOrderItemsObjectPage: PurchaseOrderItemsObjectPage
        },
        async: true
    });

    return runner;
});

