sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], function (Controller, JSONModel) {

    "use strict";

    return Controller.extend("project2.controller.Analytics", {

        onInit: function () {

            const oData = {

                workloadData: [

                    {
                        department: "Operations",
                        workload: 78
                    },

                    {
                        department: "Logistics",
                        workload: 92
                    },

                    {
                        department: "Customer Support",
                        workload: 66
                    },

                    {
                        department: "Manufacturing",
                        workload: 88
                    }
                ]
            };

            const oModel = new JSONModel(oData);

            this.getView().setModel(oModel);
        }

    });
});