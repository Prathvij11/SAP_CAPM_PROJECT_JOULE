sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"demo/products/test/integration/pages/AddressList",
	"demo/products/test/integration/pages/AddressObjectPage"
], function (JourneyRunner, AddressList, AddressObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('demo/products') + '/test/flpSandbox.html#demoproducts-tile',
        pages: {
			onTheAddressList: AddressList,
			onTheAddressObjectPage: AddressObjectPage
        },
        async: true
    });

    return runner;
});

