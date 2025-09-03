"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CurrencyType = exports.Brand = exports.Model = exports.ProductType = void 0;
var ProductType;
(function (ProductType) {
    ProductType[ProductType["Alcoholic"] = 0] = "Alcoholic";
    ProductType[ProductType["NonAlcoholic"] = 1] = "NonAlcoholic";
})(ProductType || (exports.ProductType = ProductType = {}));
var Model;
(function (Model) {
    Model["Silver"] = "Silver";
    Model["Platinum"] = "Platinum";
    Model["XV"] = "XV";
    Model["Legend"] = "Legend";
    Model["Light_Normal"] = "Light/Normal";
    Model["SevenUp"] = "SevenUp";
    Model["Apple"] = "Apple";
    Model["Purple"] = "Purple";
})(Model || (exports.Model = Model = {}));
var Brand;
(function (Brand) {
    Brand["Patron"] = "Patron";
    Brand["Brugal"] = "Brugal";
    Brand["Presidente"] = "Presidente";
    Brand["SevenUp"] = "SevenUp";
    Brand["Mott"] = "Mott";
    Brand["Gatorade"] = "Gatorade";
})(Brand || (exports.Brand = Brand = {}));
var CurrencyType;
(function (CurrencyType) {
    CurrencyType[CurrencyType["RD"] = 0] = "RD";
    CurrencyType[CurrencyType["USD"] = 1] = "USD";
    CurrencyType[CurrencyType["EUR"] = 2] = "EUR";
})(CurrencyType || (exports.CurrencyType = CurrencyType = {}));
//# sourceMappingURL=enums.js.map