sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"demo/myemployee/test/integration/pages/EmployeeList",
	"demo/myemployee/test/integration/pages/EmployeeObjectPage"
], function (JourneyRunner, EmployeeList, EmployeeObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('demo/myemployee') + '/test/flpSandbox.html#demomyemployee-tile',
        pages: {
			onTheEmployeeList: EmployeeList,
			onTheEmployeeObjectPage: EmployeeObjectPage
        },
        async: true
    });

    return runner;
});

