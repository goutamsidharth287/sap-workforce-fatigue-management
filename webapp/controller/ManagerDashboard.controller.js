sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], function (Controller, MessageToast) {

    "use strict";

    return Controller.extend("project2.controller.ManagerDashboard", {

        onApprove: function () {

            MessageToast.show(
                "Request Approved Successfully"
            );
        },

        onReject: function () {

            MessageToast.show(
                "Request Rejected"
            );
        }
    });
});