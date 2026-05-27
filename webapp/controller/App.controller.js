sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/Core"
], function (Controller, Core) {

    "use strict";

    return Controller.extend("project2.controller.App", {

        onInit: function () {

            this._bDarkMode = false;
        },

        onItemSelect: function (oEvent) {

            const sKey =
                oEvent.getSource().getKey();

            const oRouter =
                sap.ui.core.UIComponent.getRouterFor(this);

            oRouter.navTo(sKey);
        },

        onToggleTheme: function () {

            this._bDarkMode = !this._bDarkMode;

            if (this._bDarkMode) {

                Core.applyTheme("sap_horizon_dark");

            } else {

                Core.applyTheme("sap_horizon");
            }
        }
    });
});