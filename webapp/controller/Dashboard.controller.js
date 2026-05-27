sap.ui.define([
    "sap/ui/core/mvc/Controller"
], function (Controller) {

    "use strict";

    return Controller.extend("project2.controller.Dashboard", {

        onInit: function () {

        },

        onTilePress: function (oEvent) {

            const sRoute = oEvent
                .getSource()
                .getCustomData()[0]
                .getValue();

            const oRouter =
                sap.ui.core.UIComponent.getRouterFor(this);

            oRouter.navTo(sRoute);
        }

    });
});