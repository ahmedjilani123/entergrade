sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], (Controller,MessageToast) => {
    "use strict";

    return Controller.extend("slcm.entergrade.controller.Initial", {
        onInit() {
        },
        onItemSelect(oEvent){
var Router = this.getOwnerComponent().getRouter();
Router.navTo(oEvent.getParameter("key"));
        }
    });
});