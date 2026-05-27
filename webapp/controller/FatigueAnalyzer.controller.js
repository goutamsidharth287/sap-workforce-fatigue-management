sap.ui.define([
    "sap/ui/core/mvc/Controller"
], function (Controller) {

    "use strict";

    return Controller.extend("project2.controller.FatigueAnalyzer", {

        onInit: function () {

        },

        onAnalyzeFatigue: function () {

            const oView = this.getView();

            const iDays =
                oView.byId("daysSlider").getValue();

            const iHours =
                oView.byId("hoursSlider").getValue();

            const iRisk =
                (iDays * 5) + (iHours * 3);

            const oIndicator =
                oView.byId("riskIndicator");

            const oRecommendation =
                oView.byId("aiRecommendation");

            if (iRisk < 40) {

                oIndicator.setPercentValue(iRisk);

                oIndicator.setDisplayValue("Low Risk");

                oIndicator.setState("Success");

                oRecommendation.setText(
                    "Employee workload is currently balanced."
                );

                oRecommendation.setType("Success");

            } else if (iRisk < 70) {

                oIndicator.setPercentValue(iRisk);

                oIndicator.setDisplayValue("Moderate Risk");

                oIndicator.setState("Warning");

                oRecommendation.setText(
                    "AI recommends monitoring workload balance."
                );

                oRecommendation.setType("Warning");

            } else {

                oIndicator.setPercentValue(iRisk);

                oIndicator.setDisplayValue("High Risk");

                oIndicator.setState("Error");

                oRecommendation.setText(
                    "Immediate shift rotation recommended to prevent burnout."
                );

                oRecommendation.setType("Error");
            }
        }
    });
});