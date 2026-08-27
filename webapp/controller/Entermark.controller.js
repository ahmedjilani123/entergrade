sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("slcm.entergrade.controller.Entermark", {
        onInit() {
        },
        onAcademicYearChange: function (oEvent) {
    var oDatePicker = oEvent.getSource();
    var oDate = oDatePicker.getDateValue();

    if (oDate) {
        var startYear = oDate.getFullYear();
        var endYear = (startYear + 1).toString().slice(-2);

        oDatePicker.setValue(startYear + "-" + endYear);
    }
}
    });
});