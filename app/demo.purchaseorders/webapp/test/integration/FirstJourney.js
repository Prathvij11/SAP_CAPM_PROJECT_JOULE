sap.ui.define([
    "sap/ui/test/opaQunit",
    "./pages/JourneyRunner"
], function (opaTest, runner) {
    "use strict";

    function journey() {
        QUnit.module("First journey");

        opaTest("Start application", function (Given, When, Then) {
            Given.iStartMyApp();

            Then.onThePurchaseOrderList.iSeeThisPage();
            Then.onThePurchaseOrderList.onFilterBar().iCheckFilterField("Business Partner");
            Then.onThePurchaseOrderList.onTable().iCheckColumns(4, {"orderID":{"header":"Order ID"},"status":{"header":"Status"},"amounts":{"header":"Amounts"},"businessPartner_ID":{"header":"Business Partner"}});

        });


        opaTest("Navigate to ObjectPage", function (Given, When, Then) {
            // Note: this test will fail if the ListReport page doesn't show any data
            
            When.onThePurchaseOrderList.onFilterBar().iExecuteSearch();
            
            Then.onThePurchaseOrderList.onTable().iCheckRows();

            When.onThePurchaseOrderList.onTable().iPressRow(0);
            Then.onThePurchaseOrderObjectPage.iSeeThisPage();

        });

        opaTest("Teardown", function (Given, When, Then) { 
            // Cleanup
            Given.iTearDownMyApp();
        });
    }

    runner.run([journey]);
});