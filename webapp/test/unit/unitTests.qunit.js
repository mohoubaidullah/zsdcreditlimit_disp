/* global QUnit */
QUnit.config.autostart = false;

sap.ui.getCore().attachInit(function () {
	"use strict";

	sap.ui.require([
		"contract/zsdcreditlimit_disp/test/unit/AllTests"
	], function () {
		QUnit.start();
	});
});