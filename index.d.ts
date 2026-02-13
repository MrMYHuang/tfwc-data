export interface IFreeChargingItem {
  主管機關: string;
  地區: string;
  充電站名稱: string;
  地址: string;
  緯度: number;
  經度: number;
}

export declare class FreeChargingItem implements IFreeChargingItem {
  主管機關: string;
  地區: string;
  充電站名稱: string;
  地址: string;
  緯度: number;
  經度: number;
  constructor(json: any);
}

export interface IFreeWifiItem {
  主管機關: string;
  地區: string;
  機關: string;
  熱點名稱: string;
  地址: string;
  管理單位: string;
  緯度: number;
  經度: number;
}

export declare class FreeWifiItem implements IFreeWifiItem {
  主管機關: string;
  地區: string;
  機關: string;
  熱點名稱: string;
  地址: string;
  管理單位: string;
  緯度: number;
  經度: number;
  constructor(json: any);
}
