// 设备数据配置文件

export interface Device {
	name: string;
	image: string;
	specs: string;
	description: string;
	link: string;
}

// 设备类别类型，支持品牌和自定义类别
export type DeviceCategory = Record<string, Device[]> & {
	自定义?: Device[];
};

export const devicesData: DeviceCategory = {
	"手机": [
		{
			"name": "Xiaomi 14",
			"image": "https://m.media-amazon.com/images/I/51tzoPJpLbL._AC_SL1500_.jpg",
			"specs": "黑 / 12+256",
			"description": "不知道被我折腾了多少次的搬砖（）",
			"link": "https://www.mi.com/hk/product/xiaomi-14/"
		}
	],
	"主机": [
		{
			"name": "Xbox Series X",
			"image": "https://cms-assets.xboxservices.com/assets/bc/40/bc40fdf3-85a6-4c36-af92-dca2d36fc7e5.png?n=642227_Hero-Gallery-0_A1_857x676.png",
			"specs": "HK / 1TB / 黑",
			"description": "服役六年的老资历（）",
			"link": "https://www.xbox.com/ja-JP/consoles/xbox-series-x"
		}
	]
};
