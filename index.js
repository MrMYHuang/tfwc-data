export class FreeChargingItem {
  主管機關 = "";
  地區 = "";
  充電站名稱 = "";
  地址 = "";
  緯度 = 0;
  經度 = 0;

  constructor(json) {
    this.主管機關 = json.主管機關;
    this.地區 = json.地區;
    this.充電站名稱 = json.充電站名稱;
    this.地址 = json.地址;
    this.緯度 = +json.緯度;
    this.經度 = +json.經度;
  }
}

export class FreeWifiItem {
  主管機關 = "";
  地區 = "";
  機關 = "";
  熱點名稱 = "";
  地址 = "";
  管理單位 = "";
  緯度 = 0;
  經度 = 0;

  constructor(json) {
    this.主管機關 = json.Ministry ?? json.主管機關 ?? "";
    this.地區 = json.Area ?? json.地區 ?? "";
    this.機關 = json.Agency ?? json.機關 ?? "";
    this.熱點名稱 = json.Name ?? json.熱點名稱 ?? "";
    this.地址 = json.Address ?? json.地址 ?? "";
    this.管理單位 = json.Administration ?? json.管理單位 ?? "";
    const lat = +(json.Latitude ?? json.緯度 ?? 0);
    const lng = +(json.Longitude ?? json.經度 ?? 0);
    this.緯度 = Number.isFinite(lat) ? lat : 0;
    this.經度 = Number.isFinite(lng) ? lng : 0;
  }
}
