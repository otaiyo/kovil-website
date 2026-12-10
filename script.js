document.addEventListener('DOMContentLoaded', () => {

    // --- Premises Gallery Logic ---
    const galleries = {
        'main': [
            { src: 'images/hero_background_v2.jpg', caption: 'Main Temple Sanctum' },
            { src: 'images/hero_background_v2.jpg', caption: 'Kumbhabhishegam Procession' },
            { src: 'images/welcome_2.jpg', caption: 'Priests Performing Rituals' },
            { src: 'images/welcome_new.jpg', caption: 'Temple Kalasams' },
        ],
        'talaimalaiyur': [
            { src: 'assets/images/talaymaleyur/talaye_1.webp', caption: 'Garden Sanctuary - Entrance' },
            { src: 'assets/images/talaymaleyur/talaye_2.webp', caption: 'Garden Sanctuary - Lush View' },
            { src: 'assets/images/talaymaleyur/talaye_3.webp', caption: 'Garden Sanctuary - Sacred Grove' },
            { src: 'assets/images/talaymaleyur/talaye_4.webp', caption: 'Garden Sanctuary - Path to Peace' },
            { src: 'assets/images/talaymaleyur/talaye_5.webp', caption: 'Garden Sanctuary - Quiet Reflection' },
            { src: 'assets/images/talaymaleyur/talaye_6.webp', caption: 'Garden Sanctuary - Morning Light' },
            { src: 'assets/images/talaymaleyur/talaye_7.webp', caption: 'Garden Sanctuary - Sacred Flora' },
            { src: 'assets/images/talaymaleyur/talaye_8.webp', caption: 'Garden Sanctuary - Temple Grounds' },
            { src: 'assets/images/talaymaleyur/talaye_9.webp', caption: 'Garden Sanctuary - Ancient Wisdom' },
            { src: 'assets/images/talaymaleyur/talaye_10.webp', caption: 'Garden Sanctuary - Devotional Space' },
            { src: 'assets/images/talaymaleyur/talaye_11.webp', caption: 'Garden Sanctuary - Divine Nature' },
        ],
        'kumba': [
            { src: 'assets/images/kumba_main.JPG', caption: 'Mahakumbabhishegam 2018 - Main Group' },
            { src: "assets/images/kumba/IMG_5120.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5120.JPG" },
            { src: "assets/images/kumba/IMG_5123.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5123.JPG" },
            { src: "assets/images/kumba/IMG_5124.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5124.JPG" },
            { src: "assets/images/kumba/IMG_5126.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5126.JPG" },
            { src: "assets/images/kumba/IMG_5127.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5127.JPG" },
            { src: "assets/images/kumba/IMG_5128.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5128.JPG" },
            { src: "assets/images/kumba/IMG_5129.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5129.JPG" },
            { src: "assets/images/kumba/IMG_5130.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5130.JPG" },
            { src: "assets/images/kumba/IMG_5131.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5131.JPG" },
            { src: "assets/images/kumba/IMG_5138.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5138.JPG" },
            { src: "assets/images/kumba/IMG_5139.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5139.JPG" },
            { src: "assets/images/kumba/IMG_5141.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5141.JPG" },
            { src: "assets/images/kumba/IMG_5142.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5142.JPG" },
            { src: "assets/images/kumba/IMG_5143.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5143.JPG" },
            { src: "assets/images/kumba/IMG_5146.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5146.JPG" },
            { src: "assets/images/kumba/IMG_5149.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5149.JPG" },
            { src: "assets/images/kumba/IMG_5152.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5152.JPG" },
            { src: "assets/images/kumba/IMG_5153.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5153.JPG" },
            { src: "assets/images/kumba/IMG_5155.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5155.JPG" },
            { src: "assets/images/kumba/IMG_5160.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5160.JPG" },
            { src: "assets/images/kumba/IMG_5161.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5161.JPG" },
            { src: "assets/images/kumba/IMG_5163.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5163.JPG" },
            { src: "assets/images/kumba/IMG_5164.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5164.JPG" },
            { src: "assets/images/kumba/IMG_5167.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5167.JPG" },
            { src: "assets/images/kumba/IMG_5179.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5179.JPG" },
            { src: "assets/images/kumba/IMG_5180.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5180.JPG" },
            { src: "assets/images/kumba/IMG_5181.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5181.JPG" },
            { src: "assets/images/kumba/IMG_5182.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5182.JPG" },
            { src: "assets/images/kumba/IMG_5183.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5183.JPG" },
            { src: "assets/images/kumba/IMG_5184.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5184.JPG" },
            { src: "assets/images/kumba/IMG_5185.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5185.JPG" },
            { src: "assets/images/kumba/IMG_5186.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5186.JPG" },
            { src: "assets/images/kumba/IMG_5188.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5188.JPG" },
            { src: "assets/images/kumba/IMG_5190.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5190.JPG" },
            { src: "assets/images/kumba/IMG_5191.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5191.JPG" },
            { src: "assets/images/kumba/IMG_5192.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5192.JPG" },
            { src: "assets/images/kumba/IMG_5193.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5193.JPG" },
            { src: "assets/images/kumba/IMG_5194.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5194.JPG" },
            { src: "assets/images/kumba/IMG_5195.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5195.JPG" },
            { src: "assets/images/kumba/IMG_5196.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5196.JPG" },
            { src: "assets/images/kumba/IMG_5197.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5197.JPG" },
            { src: "assets/images/kumba/IMG_5198.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5198.JPG" },
            { src: "assets/images/kumba/IMG_5199.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5199.JPG" },
            { src: "assets/images/kumba/IMG_5200.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5200.JPG" },
            { src: "assets/images/kumba/IMG_5201.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5201.JPG" },
            { src: "assets/images/kumba/IMG_5202.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5202.JPG" },
            { src: "assets/images/kumba/IMG_5203.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5203.JPG" },
            { src: "assets/images/kumba/IMG_5204.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5204.JPG" },
            { src: "assets/images/kumba/IMG_5205.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5205.JPG" },
            { src: "assets/images/kumba/IMG_5206.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5206.JPG" },
            { src: "assets/images/kumba/IMG_5207.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5207.JPG" },
            { src: "assets/images/kumba/IMG_5208.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5208.JPG" },
            { src: "assets/images/kumba/IMG_5209.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5209.JPG" },
            { src: "assets/images/kumba/IMG_5210.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5210.JPG" },
            { src: "assets/images/kumba/IMG_5213.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5213.JPG" },
            { src: "assets/images/kumba/IMG_5214.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5214.JPG" },
            { src: "assets/images/kumba/IMG_5215.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5215.JPG" },
            { src: "assets/images/kumba/IMG_5216.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5216.JPG" },
            { src: "assets/images/kumba/IMG_5217.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5217.JPG" },
            { src: "assets/images/kumba/IMG_5218.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5218.JPG" },
            { src: "assets/images/kumba/IMG_5220.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5220.JPG" },
            { src: "assets/images/kumba/IMG_5221.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5221.JPG" },
            { src: "assets/images/kumba/IMG_5222.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5222.JPG" },
            { src: "assets/images/kumba/IMG_5223.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5223.JPG" },
            { src: "assets/images/kumba/IMG_5224.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5224.JPG" },
            { src: "assets/images/kumba/IMG_5225.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5225.JPG" },
            { src: "assets/images/kumba/IMG_5226.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5226.JPG" },
            { src: "assets/images/kumba/IMG_5227.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5227.JPG" },
            { src: "assets/images/kumba/IMG_5228.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5228.JPG" },
            { src: "assets/images/kumba/IMG_5229.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5229.JPG" },
            { src: "assets/images/kumba/IMG_5230.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5230.JPG" },
            { src: "assets/images/kumba/IMG_5231.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5231.JPG" },
            { src: "assets/images/kumba/IMG_5232.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5232.JPG" },
            { src: "assets/images/kumba/IMG_5233.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5233.JPG" },
            { src: "assets/images/kumba/IMG_5234.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5234.JPG" },
            { src: "assets/images/kumba/IMG_5235.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5235.JPG" },
            { src: "assets/images/kumba/IMG_5236.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5236.JPG" },
            { src: "assets/images/kumba/IMG_5237.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5237.JPG" },
            { src: "assets/images/kumba/IMG_5238.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5238.JPG" },
            { src: "assets/images/kumba/IMG_5239.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5239.JPG" },
            { src: "assets/images/kumba/IMG_5240.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5240.JPG" },
            { src: "assets/images/kumba/IMG_5241.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5241.JPG" },
            { src: "assets/images/kumba/IMG_5242.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5242.JPG" },
            { src: "assets/images/kumba/IMG_5243.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5243.JPG" },
            { src: "assets/images/kumba/IMG_5244.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5244.JPG" },
            { src: "assets/images/kumba/IMG_5245.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5245.JPG" },
            { src: "assets/images/kumba/IMG_5246.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5246.JPG" },
            { src: "assets/images/kumba/IMG_5247.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5247.JPG" },
            { src: "assets/images/kumba/IMG_5248.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5248.JPG" },
            { src: "assets/images/kumba/IMG_5249.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5249.JPG" },
            { src: "assets/images/kumba/IMG_5250.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5250.JPG" },
            { src: "assets/images/kumba/IMG_5251.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5251.JPG" },
            { src: "assets/images/kumba/IMG_5252.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5252.JPG" },
            { src: "assets/images/kumba/IMG_5253.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5253.JPG" },
            { src: "assets/images/kumba/IMG_5254.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5254.JPG" },
            { src: "assets/images/kumba/IMG_5255.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5255.JPG" },
            { src: "assets/images/kumba/IMG_5256.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5256.JPG" },
            { src: "assets/images/kumba/IMG_5257.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5257.JPG" },
            { src: "assets/images/kumba/IMG_5258.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5258.JPG" },
            { src: "assets/images/kumba/IMG_5259.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5259.JPG" },
            { src: "assets/images/kumba/IMG_5260.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5260.JPG" },
            { src: "assets/images/kumba/IMG_5261.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5261.JPG" },
            { src: "assets/images/kumba/IMG_5262.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5262.JPG" },
            { src: "assets/images/kumba/IMG_5263.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5263.JPG" },
            { src: "assets/images/kumba/IMG_5264.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5264.JPG" },
            { src: "assets/images/kumba/IMG_5265.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5265.JPG" },
            { src: "assets/images/kumba/IMG_5266.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5266.JPG" },
            { src: "assets/images/kumba/IMG_5267.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5267.JPG" },
            { src: "assets/images/kumba/IMG_5268.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5268.JPG" },
            { src: "assets/images/kumba/IMG_5269.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5269.JPG" },
            { src: "assets/images/kumba/IMG_5270.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5270.JPG" },
            { src: "assets/images/kumba/IMG_5271.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5271.JPG" },
            { src: "assets/images/kumba/IMG_5272.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5272.JPG" },
            { src: "assets/images/kumba/IMG_5273.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5273.JPG" },
            { src: "assets/images/kumba/IMG_5274.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5274.JPG" },
            { src: "assets/images/kumba/IMG_5275.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5275.JPG" },
            { src: "assets/images/kumba/IMG_5276.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5276.JPG" },
            { src: "assets/images/kumba/IMG_5277.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5277.JPG" },
            { src: "assets/images/kumba/IMG_5278.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5278.JPG" },
            { src: "assets/images/kumba/IMG_5279.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5279.JPG" },
            { src: "assets/images/kumba/IMG_5280.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5280.JPG" },
            { src: "assets/images/kumba/IMG_5281.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5281.JPG" },
            { src: "assets/images/kumba/IMG_5282.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5282.JPG" },
            { src: "assets/images/kumba/IMG_5283.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5283.JPG" },
            { src: "assets/images/kumba/IMG_5284.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5284.JPG" },
            { src: "assets/images/kumba/IMG_5285.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5285.JPG" },
            { src: "assets/images/kumba/IMG_5286.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5286.JPG" },
            { src: "assets/images/kumba/IMG_5287.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5287.JPG" },
            { src: "assets/images/kumba/IMG_5288.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5288.JPG" },
            { src: "assets/images/kumba/IMG_5289.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5289.JPG" },
            { src: "assets/images/kumba/IMG_5290.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5290.JPG" },
            { src: "assets/images/kumba/IMG_5291.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5291.JPG" },
            { src: "assets/images/kumba/IMG_5292.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5292.JPG" },
            { src: "assets/images/kumba/IMG_5293.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5293.JPG" },
            { src: "assets/images/kumba/IMG_5294.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5294.JPG" },
            { src: "assets/images/kumba/IMG_5295.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5295.JPG" },
            { src: "assets/images/kumba/IMG_5296.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5296.JPG" },
            { src: "assets/images/kumba/IMG_5297.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5297.JPG" },
            { src: "assets/images/kumba/IMG_5298.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5298.JPG" },
            { src: "assets/images/kumba/IMG_5299.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5299.JPG" },
            { src: "assets/images/kumba/IMG_5300.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5300.JPG" },
            { src: "assets/images/kumba/IMG_5301.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5301.JPG" },
            { src: "assets/images/kumba/IMG_5302.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5302.JPG" },
            { src: "assets/images/kumba/IMG_5303.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5303.JPG" },
            { src: "assets/images/kumba/IMG_5304.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5304.JPG" },
            { src: "assets/images/kumba/IMG_5305.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5305.JPG" },
            { src: "assets/images/kumba/IMG_5306.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5306.JPG" },
            { src: "assets/images/kumba/IMG_5307.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5307.JPG" },
            { src: "assets/images/kumba/IMG_5308.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5308.JPG" },
            { src: "assets/images/kumba/IMG_5309.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5309.JPG" },
            { src: "assets/images/kumba/IMG_5310.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5310.JPG" },
            { src: "assets/images/kumba/IMG_5311.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5311.JPG" },
            { src: "assets/images/kumba/IMG_5316.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5316.JPG" },
            { src: "assets/images/kumba/IMG_5319.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5319.JPG" },
            { src: "assets/images/kumba/IMG_5323.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5323.JPG" },
            { src: "assets/images/kumba/IMG_5326.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5326.JPG" },
            { src: "assets/images/kumba/IMG_5329.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5329.JPG" },
            { src: "assets/images/kumba/IMG_5330.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5330.JPG" },
            { src: "assets/images/kumba/IMG_5333.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5333.JPG" },
            { src: "assets/images/kumba/IMG_5334.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5334.JPG" },
            { src: "assets/images/kumba/IMG_5335.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5335.JPG" },
            { src: "assets/images/kumba/IMG_5336.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5336.JPG" },
            { src: "assets/images/kumba/IMG_5337.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5337.JPG" },
            { src: "assets/images/kumba/IMG_5338.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5338.JPG" },
            { src: "assets/images/kumba/IMG_5339.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5339.JPG" },
            { src: "assets/images/kumba/IMG_5340.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5340.JPG" },
            { src: "assets/images/kumba/IMG_5341.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5341.JPG" },
            { src: "assets/images/kumba/IMG_5342.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5342.JPG" },
            { src: "assets/images/kumba/IMG_5343.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5343.JPG" },
            { src: "assets/images/kumba/IMG_5344.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5344.JPG" },
            { src: "assets/images/kumba/IMG_5345.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5345.JPG" },
            { src: "assets/images/kumba/IMG_5346.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5346.JPG" },
            { src: "assets/images/kumba/IMG_5347.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5347.JPG" },
            { src: "assets/images/kumba/IMG_5348.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5348.JPG" },
            { src: "assets/images/kumba/IMG_5349.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5349.JPG" },
            { src: "assets/images/kumba/IMG_5350.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5350.JPG" },
            { src: "assets/images/kumba/IMG_5351.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5351.JPG" },
            { src: "assets/images/kumba/IMG_5352.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5352.JPG" },
            { src: "assets/images/kumba/IMG_5355.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5355.JPG" },
            { src: "assets/images/kumba/IMG_5356.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5356.JPG" },
            { src: "assets/images/kumba/IMG_5357.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5357.JPG" },
            { src: "assets/images/kumba/IMG_5358.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5358.JPG" },
            { src: "assets/images/kumba/IMG_5359.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5359.JPG" },
            { src: "assets/images/kumba/IMG_5360.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5360.JPG" },
            { src: "assets/images/kumba/IMG_5361.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5361.JPG" },
            { src: "assets/images/kumba/IMG_5362.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5362.JPG" },
            { src: "assets/images/kumba/IMG_5363.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5363.JPG" },
            { src: "assets/images/kumba/IMG_5364.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5364.JPG" },
            { src: "assets/images/kumba/IMG_5365.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5365.JPG" },
            { src: "assets/images/kumba/IMG_5366.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5366.JPG" },
            { src: "assets/images/kumba/IMG_5368.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5368.JPG" },
            { src: "assets/images/kumba/IMG_5369.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5369.JPG" },
            { src: "assets/images/kumba/IMG_5371.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5371.JPG" },
            { src: "assets/images/kumba/IMG_5372.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5372.JPG" },
            { src: "assets/images/kumba/IMG_5374.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5374.JPG" },
            { src: "assets/images/kumba/IMG_5376.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5376.JPG" },
            { src: "assets/images/kumba/IMG_5377.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5377.JPG" },
            { src: "assets/images/kumba/IMG_5378.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5378.JPG" },
            { src: "assets/images/kumba/IMG_5379.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5379.JPG" },
            { src: "assets/images/kumba/IMG_5381.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5381.JPG" },
            { src: "assets/images/kumba/IMG_5382.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5382.JPG" },
            { src: "assets/images/kumba/IMG_5383.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5383.JPG" },
            { src: "assets/images/kumba/IMG_5384.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5384.JPG" },
            { src: "assets/images/kumba/IMG_5385.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5385.JPG" },
            { src: "assets/images/kumba/IMG_5386.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5386.JPG" },
            { src: "assets/images/kumba/IMG_5387.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5387.JPG" },
            { src: "assets/images/kumba/IMG_5388.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5388.JPG" },
            { src: "assets/images/kumba/IMG_5389.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5389.JPG" },
            { src: "assets/images/kumba/IMG_5390.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5390.JPG" },
            { src: "assets/images/kumba/IMG_5391.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5391.JPG" },
            { src: "assets/images/kumba/IMG_5392.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5392.JPG" },
            { src: "assets/images/kumba/IMG_5393.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5393.JPG" },
            { src: "assets/images/kumba/IMG_5394.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5394.JPG" },
            { src: "assets/images/kumba/IMG_5395.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5395.JPG" },
            { src: "assets/images/kumba/IMG_5397.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5397.JPG" },
            { src: "assets/images/kumba/IMG_5400.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5400.JPG" },
            { src: "assets/images/kumba/IMG_5401.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5401.JPG" },
            { src: "assets/images/kumba/IMG_5403.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5403.JPG" },
            { src: "assets/images/kumba/IMG_5404.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5404.JPG" },
            { src: "assets/images/kumba/IMG_5405.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5405.JPG" },
            { src: "assets/images/kumba/IMG_5406.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5406.JPG" },
            { src: "assets/images/kumba/IMG_5407.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5407.JPG" },
            { src: "assets/images/kumba/IMG_5408.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5408.JPG" },
            { src: "assets/images/kumba/IMG_5409.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5409.JPG" },
            { src: "assets/images/kumba/IMG_5410.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5410.JPG" },
            { src: "assets/images/kumba/IMG_5411.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5411.JPG" },
            { src: "assets/images/kumba/IMG_5412.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5412.JPG" },
            { src: "assets/images/kumba/IMG_5413.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5413.JPG" },
            { src: "assets/images/kumba/IMG_5414.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5414.JPG" },
            { src: "assets/images/kumba/IMG_5415.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5415.JPG" },
            { src: "assets/images/kumba/IMG_5416.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5416.JPG" },
            { src: "assets/images/kumba/IMG_5417.JPG", caption: "Mahakumbabhishegam 2018 - IMG_5417.JPG" },
            { src: "assets/images/kumba/kumba_1.jpg", caption: "Mahakumbabhishegam 2018 - kumba_1.jpg" },
            { src: "assets/images/kumba/kumba_2.jpg", caption: "Mahakumbabhishegam 2018 - kumba_2.jpg" },
            { src: "assets/images/kumba/kumba_3.jpg", caption: "Mahakumbabhishegam 2018 - kumba_3.jpg" },
            { src: "assets/images/kumba/kumba_4.jpg", caption: "Mahakumbabhishegam 2018 - kumba_4.jpg" },
            { src: "assets/images/kumba/kumba_5.jpg", caption: "Mahakumbabhishegam 2018 - kumba_5.jpg" },
            { src: "assets/images/kumba/kumba_6.jpg", caption: "Mahakumbabhishegam 2018 - kumba_6.jpg" },
            { src: "assets/images/kumba/kumba_7.jpg", caption: "Mahakumbabhishegam 2018 - kumba_7.jpg" },
            { src: "assets/images/kumba/kumba_8.jpg", caption: "Mahakumbabhishegam 2018 - kumba_8.jpg" },
            { src: "assets/images/kumba/kumba_9.jpg", caption: "Mahakumbabhishegam 2018 - kumba_9.jpg" },
            { src: "assets/images/kumba/kumba_10.jpg", caption: "Mahakumbabhishegam 2018 - kumba_10.jpg" },
        ],
        'history': [
            { src: 'assets/images/old_kovil/old_kovil_main.webp', caption: 'Old Kovil Terminus - Main View' },
            { src: 'assets/images/old_kovil/old_kovil_v2_6.jpg', caption: 'Old Kovil Terminus - Scenic View' },
            { src: 'assets/images/old_kovil/old_kovil_v2_1.jpg', caption: 'Old Kovil Terminus - Entrance Gate' },
            { src: 'assets/images/old_kovil/old_kovil_v2_2.jpg', caption: 'Old Kovil Terminus - Interior Rituals' },
            { src: 'assets/images/old_kovil/old_kovil_v2_3.jpg', caption: 'Old Kovil Terminus - Main Hall' },
            { src: 'assets/images/old_kovil/old_kovil_v2_4.jpg', caption: 'Old Kovil Terminus - Deity Sanctum' },
            { src: 'assets/images/old_kovil/old_kovil_v2_5.jpg', caption: 'Old Kovil Terminus - Vibrant Exterior' },
            { src: 'assets/images/old_kovil/old_kovil_1.jpg', caption: 'Old Kovil Terminus - Rituals' },
            { src: 'assets/images/old_kovil/old_kovil_2.jpg', caption: 'Old Kovil Terminus - Sanctum' },
            { src: 'assets/images/old_kovil/old_kovil_3.jpg', caption: 'Old Kovil Terminus - Interior' },
            { src: 'assets/images/old_kovil/old_kovil_4.jpg', caption: 'Old Kovil Terminus - Exterior' },
            { src: 'assets/images/old_kovil/old_kovil_5.jpg', caption: 'Old Kovil Terminus - Historical View' },
        ],
        'old_taleye': Array.from({ length: 39 }, (_, i) => {
            const number = i + 1;
            // Photos 21 and 35 were converted to WebP for the history timeline.
            const extension = number === 21 || number === 35 ? 'webp' : 'jpg';
            return {
                src: `assets/images/old_taleye/${number}.${extension}`,
                caption: `Old Taleye Maleiyur - View ${number}`
            };
        }),
    };

    // --- Enhanced Lightbox Logic (v89) ---
    let currentGallery = [];
    let currentImageIndex = 0;
    let isTransitioning = false;
    let isGridView = false;

    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCounter = document.getElementById('lightbox-counter');
    const lightboxLoader = document.getElementById('lightbox-loader');
    const lightboxGrid = document.getElementById('lightbox-grid');
    const gridThumbnails = document.getElementById('grid-thumbnails');

    window.openGallery = (category) => {
        if (!galleries[category]) return;
        currentGallery = galleries[category];
        currentImageIndex = 0;
        
        // Reset state
        closeGrid();
        
        lightbox.classList.add('active');
        updateLightboxImage(true); 
        document.body.style.overflow = 'hidden';
    };

    function closeLightbox() {
        if (document.fullscreenElement) {
            document.exitFullscreen();
        }
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
        closeGrid();
    }

    function updateLightboxImage(isInitial = false) {
        if (isTransitioning && !isInitial) return;
        
        const image = currentGallery[currentImageIndex];
        if (!image) return;

        if (lightboxCounter) {
            lightboxCounter.textContent = `${currentImageIndex + 1} / ${currentGallery.length}`;
        }

        if (isInitial) {
            lightboxImg.src = image.src;
            preloadAdjacent();
            return;
        }

        isTransitioning = true;
        lightbox.classList.add('changing');
        if (lightboxLoader) lightboxLoader.style.display = 'block';

        setTimeout(() => {
            const tempImg = new Image();
            tempImg.onload = () => {
                lightboxImg.src = image.src;
                setTimeout(() => {
                    lightbox.classList.remove('changing');
                    if (lightboxLoader) lightboxLoader.style.display = 'none';
                    isTransitioning = false;
                    preloadAdjacent();
                }, 50);
            };
            tempImg.src = image.src;
        }, 300);
    }

    function preloadAdjacent() {
        const nextIdx = (currentImageIndex + 1) % currentGallery.length;
        new Image().src = currentGallery[nextIdx].src;
        const prevIdx = (currentImageIndex - 1 + currentGallery.length) % currentGallery.length;
        new Image().src = currentGallery[prevIdx].src;
    }

    function nextImage() {
        if (isTransitioning) return;
        currentImageIndex = (currentImageIndex + 1) % currentGallery.length;
        updateLightboxImage();
    }

    function prevImage() {
        if (isTransitioning) return;
        currentImageIndex = (currentImageIndex - 1 + currentGallery.length) % currentGallery.length;
        updateLightboxImage();
    }

    // Grid View Logic
    function toggleGrid() {
        if (isGridView) closeGrid();
        else openGrid();
    }

    function openGrid() {
        if (!gridThumbnails) return;
        isGridView = true;
        
        gridThumbnails.innerHTML = '';
        currentGallery.forEach((img, idx) => {
            const thumb = document.createElement('div');
            thumb.className = `grid-thumb ${idx === currentImageIndex ? 'active' : ''}`;
            thumb.innerHTML = `<img src="${img.src}" alt="Thumb ${idx}">`;
            thumb.onclick = () => {
                currentImageIndex = idx;
                updateLightboxImage();
                closeGrid();
            };
            gridThumbnails.appendChild(thumb);
        });
        
        lightboxGrid.classList.add('active');
    }

    function closeGrid() {
        isGridView = false;
        if (lightboxGrid) lightboxGrid.classList.remove('active');
    }

    // --- Fullscreen & Immersive Mode Logic ---
    let uiTimer;
    
    function toggleFullscreen() {
        if (!document.fullscreenElement) {
            lightbox.requestFullscreen().catch(err => {
                console.error(`Error attempting to enable fullscreen: ${err.message}`);
            });
        } else {
            document.exitFullscreen();
        }
    }

    function showUI() {
        lightbox.classList.remove('ui-hidden');
        resetUITimer();
    }

    function resetUITimer() {
        clearTimeout(uiTimer);
        if (document.fullscreenElement) {
            uiTimer = setTimeout(() => {
                lightbox.classList.add('ui-hidden');
            }, 3000); // Hide after 3 seconds of inactivity
        }
    }

    // Handle Fullscreen state changes (Sync UI)
    document.addEventListener('fullscreenchange', () => {
        if (document.fullscreenElement) {
            lightbox.classList.add('fullscreen-active');
            resetUITimer();
        } else {
            lightbox.classList.remove('fullscreen-active');
            lightbox.classList.remove('ui-hidden');
            clearTimeout(uiTimer);
        }
    });

    // Interaction listeners for Smart UI
    lightbox.addEventListener('mousemove', showUI);
    lightbox.addEventListener('touchstart', showUI, { passive: true });

    // Touch support (Swipe)
    let touchStartX = 0, touchEndX = 0, touchStartY = 0, touchEndY = 0;
    lightbox.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
        touchStartY = e.changedTouches[0].screenY;
    }, { passive: true });

    lightbox.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        touchEndY = e.changedTouches[0].screenY;
        if (!isGridView) handleSwipe();
    }, { passive: true });

    function handleSwipe() {
        const dx = touchEndX - touchStartX;
        const dy = touchEndY - touchStartY;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
            if (dx < 0) nextImage(); else prevImage();
        } else if (dy > 100 && Math.abs(dy) > Math.abs(dx)) {
            closeLightbox();
        }
    }

    // 1. Initial Visibility Check for Fullscreen Support
    const fsBtn = document.getElementById('lightbox-fullscreen-btn');
    if (fsBtn && !(document.fullscreenEnabled || document.webkitFullscreenEnabled || document.mozFullScreenEnabled || document.msFullscreenEnabled)) {
        fsBtn.style.display = 'none'; // Hide if not supported (e.g., iPhone)
        console.log('Fullscreen not supported on this device/browser');
    }

    // 2. High-Performance Event Binding (v91)
    function attachSafeListener(selector, handler) {
        const el = typeof selector === 'string' ? document.querySelector(selector) : selector;
        if (!el) return;
        
        // Handle both touch and click for maximum reactivity
        const wrappedHandler = (e) => {
            e.preventDefault();
            e.stopPropagation();
            handler(e);
        };
        
        el.addEventListener('click', wrappedHandler, { passive: false });
        el.addEventListener('touchstart', wrappedHandler, { passive: false });
    }

    // Apply listeners with priority
    attachSafeListener('.lightbox-close', closeLightbox);
    attachSafeListener('#lightbox-grid-btn', toggleGrid);
    attachSafeListener('#lightbox-fullscreen-btn', toggleFullscreen);
    attachSafeListener('.grid-close-btn', closeGrid);
    attachSafeListener('#nav-zone-right', nextImage);
    attachSafeListener('#nav-zone-left', prevImage);
    attachSafeListener('.lightbox-next', nextImage);
    attachSafeListener('.lightbox-prev', prevImage);

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox || e.target.classList.contains('lightbox-content')) {
            if (isGridView) closeGrid(); else closeLightbox();
        }
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') { if (isGridView) closeGrid(); else closeLightbox(); }
        if (!isGridView) {
            if (e.key === 'ArrowRight') nextImage();
            if (e.key === 'ArrowLeft') prevImage();
        }
        if (e.key.toLowerCase() === 'g') toggleGrid();
        if (e.key.toLowerCase() === 'f') toggleFullscreen();
    });


    // --- Scroll Spy (Active Nav Highlight) ---
    const sections = document.querySelectorAll('section, header#home');
    const scrollSpyNavLinks = document.querySelectorAll('.nav-links li a');
    
    // Smooth scroll for nav links to handle renaming
    scrollSpyNavLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    const offset = 80; // Navbar height
                    window.scrollTo({
                        top: target.offsetTop - offset,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    let isScrollingSpy = false;
    window.addEventListener('scroll', () => {
        if (!isScrollingSpy) {
            window.requestAnimationFrame(() => {
                let current = '';
                let sectionChanged = false;
                sections.forEach(section => {
                    const sectionTop = section.offsetTop;
                    const sectionHeight = section.clientHeight || 0;
                    if (pageYOffset >= sectionTop - 150) {
                        current = section.getAttribute('id');
                    }
                });

                scrollSpyNavLinks.forEach(link => {
                    const isActive = link.getAttribute('href').includes(current) && current !== '';
                    if (isActive && !link.classList.contains('active')) {
                        sectionChanged = true;
                    }
                    link.classList.toggle('active', isActive);
                });

                if (sectionChanged) {
                    scrollActiveNavLinkIntoView();
                }
                isScrollingSpy = false;
            });
            isScrollingSpy = true;
        }
    });

    // Mobile Navigation Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');

            // Change icon
            const icon = menuToggle.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('bi-list');
                icon.classList.add('bi-x');
            } else {
                icon.classList.remove('bi-x');
                icon.classList.add('bi-list');
            }
        });
    }

    // Close mobile menu when clicking outside or on a link
    document.addEventListener('click', (e) => {
        if (navLinks.classList.contains('active') && !e.target.closest('.nav-content') && !e.target.closest('.menu-toggle')) {
            navLinks.classList.remove('active');
            menuToggle.querySelector('i').classList.remove('bi-x');
            menuToggle.querySelector('i').classList.add('bi-list');
        }
    });

    const links = document.querySelectorAll('.nav-links a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                menuToggle.querySelector('i').classList.remove('bi-x');
                menuToggle.querySelector('i').classList.add('bi-list');
            }
        });
    });

    // Navbar Scroll Effect: only write when the 50px state actually changes
    const navbar = document.querySelector('.navbar');
    let isScrollingNavbar = false;
    let navbarScrolled = null;

    const syncNavbar = () => {
        const scrolled = window.scrollY > 50;
        if (scrolled === navbarScrolled) return;
        navbarScrolled = scrolled;
        navbar.style.boxShadow = scrolled ? '0 4px 6px rgba(0,0,0,0.1)' : 'var(--shadow-sm)';
        navbar.style.padding = scrolled ? '8px 0' : '10px 0';
    };

    window.addEventListener('scroll', () => {
        if (isScrollingNavbar) return;
        isScrollingNavbar = true;
        window.requestAnimationFrame(() => {
            syncNavbar();
            isScrollingNavbar = false;
        });
    });

    // Deep links restore their scroll position after load. Checking then avoids
    // reading scrollY before the first layout, which forces the whole page to lay out.
    window.addEventListener('load', () => {
        if (window.scrollY > 50) syncNavbar();
    }, { once: true });

    // Scroll Animation Observer
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    const matchElements = document.querySelectorAll('.scroll-animate');
    matchElements.forEach(el => observer.observe(el));

    // Deities Carousel Scroll
    const carousel = document.querySelector('.deities-carousel');
    const prevBtn = document.querySelector('.carousel-btn.prev');
    const nextBtn = document.querySelector('.carousel-btn.next');

    if (carousel && prevBtn && nextBtn) {
        const step = () => {
            const card = carousel.querySelector('.deity-card');
            return card ? card.offsetWidth + 30 : carousel.clientWidth;
        };

        // Arrows reflect whether there is more to scroll in that direction
        const syncButtons = () => {
            const maxScroll = carousel.scrollWidth - carousel.clientWidth;
            prevBtn.disabled = carousel.scrollLeft <= 2;
            nextBtn.disabled = carousel.scrollLeft >= maxScroll - 2;
        };

        prevBtn.addEventListener('click', () => {
            carousel.scrollBy({ left: -step(), behavior: 'smooth' });
        });

        nextBtn.addEventListener('click', () => {
            carousel.scrollBy({ left: step(), behavior: 'smooth' });
        });

        // The strip is focusable, so it can also be scrolled with the keyboard
        carousel.addEventListener('keydown', (event) => {
            if (event.key === 'ArrowRight') {
                event.preventDefault();
                carousel.scrollBy({ left: step(), behavior: 'smooth' });
            } else if (event.key === 'ArrowLeft') {
                event.preventDefault();
                carousel.scrollBy({ left: -step(), behavior: 'smooth' });
            } else if (event.key === 'Home') {
                event.preventDefault();
                carousel.scrollTo({ left: 0, behavior: 'smooth' });
            } else if (event.key === 'End') {
                event.preventDefault();
                carousel.scrollTo({ left: carousel.scrollWidth, behavior: 'smooth' });
            }
        });

        // The strip starts at its left edge, so the initial button state comes
        // from the markup. Measurements only happen after a scroll or resize.
        let carouselScrollFrame = 0;
        carousel.addEventListener('scroll', () => {
            if (carouselScrollFrame) return;
            carouselScrollFrame = window.requestAnimationFrame(() => {
                carouselScrollFrame = 0;
                syncButtons();
            });
        }, { passive: true });

        // A resize dirties layout; measuring immediately forces the whole page
        // to lay out inside the resize task. Wait for the browser to settle.
        let carouselResizeTimer;
        window.addEventListener('resize', () => {
            window.clearTimeout(carouselResizeTimer);
            carouselResizeTimer = window.setTimeout(syncButtons, 200);
        });
    }

    // Stories Carousel Logic
    const stories = document.querySelectorAll('.story-card');
    const prevStoryBtn = document.querySelector('.story-btn.prev');
    const nextStoryBtn = document.querySelector('.story-btn.next');
    let currentStoryIndex = 0;

    function showStory(index) {
        // Hide all stories
        stories.forEach(story => {
            story.classList.remove('active');
        });

        // Show current story
        if (stories[index]) {
            stories[index].classList.add('active');
        }
    }

    if (stories.length > 0 && prevStoryBtn && nextStoryBtn) {

        prevStoryBtn.addEventListener('click', () => {
            currentStoryIndex--;
            if (currentStoryIndex < 0) {
                currentStoryIndex = stories.length - 1;
            }
            showStory(currentStoryIndex);
        });

        nextStoryBtn.addEventListener('click', () => {
            currentStoryIndex++;
            if (currentStoryIndex >= stories.length) {
                currentStoryIndex = 0;
            }
            showStory(currentStoryIndex);
        });
    } else {
        // console.error('Stories carousel elements missing!');
    }

    // --- Devotional hymns: click-to-play YouTube facades ---
    const videoCards = document.querySelectorAll('.video-card');
    const prevVideoBtn = document.querySelector('.video-btn.prev');
    const nextVideoBtn = document.querySelector('.video-btn.next');
    let currentVideoIndex = 0;

    // Watches one player and reports when the hymn reaches its end
    let videoEndCleanup = null;

    function stopWatchingVideoEnd() {
        if (videoEndCleanup) {
            videoEndCleanup();
            videoEndCleanup = null;
        }
    }

    function watchForVideoEnd(iframe, onEnd) {
        stopWatchingVideoEnd();

        const announce = () => {
            if (!iframe.contentWindow) return;
            iframe.contentWindow.postMessage(JSON.stringify({ event: 'listening', id: 1 }), '*');
        };

        let fired = false;
        const finish = () => {
            if (fired) return;
            fired = true;
            stopWatchingVideoEnd();
            onEnd();
        };

        const onMessage = (event) => {
            if (event.origin !== 'https://www.youtube.com') return;
            if (!iframe.isConnected) {
                stopWatchingVideoEnd();
                return;
            }
            if (event.source !== iframe.contentWindow) return;

            let data;
            try {
                data = JSON.parse(event.data);
            } catch (e) {
                return;
            }
            if (!data || !data.info) return;
            // playerState 0 means the video finished
            if ((data.event === 'onStateChange' || data.event === 'infoDelivery') && data.info.playerState === 0) {
                finish();
            }
        };

        iframe.addEventListener('load', () => {
            announce();
            window.setTimeout(announce, 700);
        });
        window.addEventListener('message', onMessage);
        videoEndCleanup = () => window.removeEventListener('message', onMessage);
    }

    // The poster is a button; the YouTube player is only created when asked for
    function mountPlayer(card) {
        const facade = card.querySelector('.video-facade');
        if (!facade || card.querySelector('iframe')) return;

        const iframe = document.createElement('iframe');
        iframe.src = 'https://www.youtube.com/embed/' + facade.dataset.videoId +
            '?autoplay=1&rel=0&enablejsapi=1&origin=' + encodeURIComponent(window.location.origin);
        iframe.title = facade.dataset.title;
        iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
        iframe.referrerPolicy = 'strict-origin-when-cross-origin';
        iframe.allowFullscreen = true;
        iframe.setAttribute('frameborder', '0');

        facade.parentElement.appendChild(iframe);
        facade.hidden = true;

        // A finished hymn hands over to the next one and starts it
        watchForVideoEnd(iframe, () => {
            if (!videoCards.length) return;
            showVideo(currentVideoIndex + 1);
            const nextCard = videoCards[currentVideoIndex];
            if (nextCard) mountPlayer(nextCard);
        });
    }

    // Leaving a hymn also stops it: the player is removed, the poster returns
    function unmountPlayers(keepIndex) {
        videoCards.forEach((card, index) => {
            if (index === keepIndex) return;
            const iframe = card.querySelector('iframe');
            if (iframe) iframe.remove();
            const facade = card.querySelector('.video-facade');
            if (facade) facade.hidden = false;
        });
    }

    function showVideo(index) {
        if (!videoCards.length) return;
        currentVideoIndex = (index + videoCards.length) % videoCards.length;
        videoCards.forEach((card, i) => {
            card.classList.toggle('active', i === currentVideoIndex);
        });
        unmountPlayers(currentVideoIndex);
    }

    document.querySelectorAll('.video-facade').forEach((facade) => {
        facade.addEventListener('click', () => mountPlayer(facade.closest('.video-card')));
    });

    if (videoCards.length > 0 && prevVideoBtn && nextVideoBtn) {
        prevVideoBtn.addEventListener('click', () => showVideo(currentVideoIndex - 1));
        nextVideoBtn.addEventListener('click', () => showVideo(currentVideoIndex + 1));
    }

    // --- Dynamic Festivals Logic ---
    // --- Dynamic Festivals Logic ---
    const KOVIL_CALENDAR = [
        { name: "Tamize puttaandu", date: "2026-04-14", desc: "Tamil New Year celebrations." },
        { name: "Aadi Canjee", date: "2026-08-16", desc: "Traditional prayer and offering of porridge." },
        { name: "Varaluxmi Poosai", date: "2026-08-21", desc: "Special prayer dedicated to Goddess Lakshmi." },
        { name: "Vinayagar Sadourthi", date: "2026-09-14", desc: "Celebration of the birth of Lord Ganesha." },
        { name: "Govinden Thiruvizha (2nd Saturday)", date: "2026-09-26", desc: "Special prayers dedicated to Lord Krishna." },
        { name: "Navaratree Starts", date: "2026-10-11", desc: "Beginning of the nine nights dedicated to Goddess Durga." },
        { name: "Saraspadee Poosai", date: "2026-10-19", desc: "Worship of the Goddess of Knowledge and Arts." },
        { name: "Vijaya Dasami", date: "2026-10-20", desc: "Culmination of Navaratree, celebrating the victory of good over evil." },
        { name: "Kartigai Theebam", date: "2026-11-24", desc: "Festival of Lights." },
        { name: "Kodi Ettram", date: "2026-11-20", desc: "Flag hoisting ceremony." },
        { name: "Karagam & Katti Poosai", date: "2026-11-29", desc: "Traditional folk dance and rituals." },
        { name: "Kodi Irrakam", date: "2026-11-29", desc: "Flag lowering ceremony at conclusion." },
        { name: "New Year 2027", date: "2027-01-01", desc: "Prayers for the New Year." },
        { name: "Kodi Ettram", date: "2027-01-13", desc: "Flag hoisting ceremony." },
        { name: "Thaipoosum Cavadee", date: "2027-01-22", desc: "Grand procession of devotion and penance honoring Lord Murugan." },
        { name: "Kodi Irrakam", date: "2027-01-23", desc: "Flag lowering ceremony." }
    ];

    const EVENT_LIMIT = 4;

    // Dates are stored as YYYY-MM-DD; parse as local midnight so the day never slips
    function parseDate(iso) {
        return new Date(iso + 'T00:00:00');
    }

    function renderCalendar(events, containerId, emptyMessage) {
        const container = document.getElementById(containerId);
        if (!container) return;

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const sortedEvents = [...events].sort((a, b) => parseDate(a.date) - parseDate(b.date));
        const upcoming = sortedEvents.filter((f) => parseDate(f.date) >= today);

        // Header chips come from the data, so they cannot go stale
        const countChip = document.getElementById('event-count');
        if (countChip) {
            countChip.textContent = upcoming.length === 1 ? '1 upcoming' : upcoming.length + ' upcoming';
        }

        const yearsChip = document.getElementById('event-years');
        if (yearsChip && sortedEvents.length) {
            const firstYear = parseDate(sortedEvents[0].date).getFullYear();
            const lastYear = parseDate(sortedEvents[sortedEvents.length - 1].date).getFullYear();
            yearsChip.textContent = firstYear === lastYear ? String(firstYear) : firstYear + ' – ' + lastYear;
        }

        // The "show all" control only exists when some festivals are actually hidden
        const toggleWrapper = document.getElementById('calendar-toggle-wrapper');
        if (toggleWrapper) {
            if (upcoming.length > EVENT_LIMIT) {
                toggleWrapper.hidden = false;
            } else {
                toggleWrapper.remove();
            }
        }

        if (upcoming.length === 0) {
            container.innerHTML = `<p class="events-empty">${emptyMessage}</p>`;
            return;
        }

        container.innerHTML = upcoming.map((f, index) => {
            const date = parseDate(f.date);
            const day = date.getDate();
            const month = date.toLocaleString('en-GB', { month: 'short' });
            const fullDate = date.toLocaleDateString('en-GB', {
                weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
            });
            const isExtra = index >= EVENT_LIMIT ? 'extra-event' : '';
            const nextBadge = index === 0 ? ' <span class="event-next">Next</span>' : '';

            return `
                <div class="event-item scroll-animate ${isExtra}">
                    <div class="event-date">
                        <time datetime="${f.date}">
                            <span class="day">${day}</span>
                            <span class="month">${month}</span>
                        </time>
                    </div>
                    <div class="event-details">
                        <h3>${f.name}${nextBadge}</h3>
                        <p class="event-when">${fullDate}</p>
                        <p>${f.desc}</p>
                    </div>
                </div>
            `;
        }).join('');

        // Re-observe newly created elements for scroll animations
        container.querySelectorAll('.scroll-animate').forEach(el => {
            if (typeof observer !== 'undefined') {
                observer.observe(el);
            }
        });
    }

    renderCalendar(KOVIL_CALENDAR, 'kovil-events', 'Upcoming temple events will be announced soon.');

    // Festival Calendar Toggle (Desktop/Global)
    const toggleBtn = document.getElementById('toggle-calendar');
    const festivalGrid = document.getElementById('festival-grid');
    const toggleText = document.getElementById('toggle-text');

    if (toggleBtn && festivalGrid) {
        toggleBtn.addEventListener('click', () => {
            const isShowingAll = festivalGrid.classList.toggle('show-all');
            toggleBtn.classList.toggle('active');
            toggleBtn.setAttribute('aria-expanded', String(isShowingAll));

            if (isShowingAll) {
                toggleText.textContent = 'Hide All Festivals';
            } else {
                toggleText.textContent = 'Show All Festivals';
                const section = document.getElementById('events');
                if (section) {
                    section.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    }

    // Auto-update copyright year
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // Auto-scroll active nav link on mobile
    function scrollActiveNavLinkIntoView() {
        if (window.innerWidth <= 992) {
            const activeLink = document.querySelector('.nav-links a.active');
            if (activeLink && navLinks) {
                // Determine the scroll position to center the link
                const linkOffset = activeLink.offsetLeft;
                const linkWidth = activeLink.offsetWidth;
                const containerWidth = navLinks.offsetWidth;
                
                navLinks.scrollTo({
                    left: linkOffset - (containerWidth / 2) + (linkWidth / 2),
                    behavior: 'smooth'
                });
            }
        }
    }

    // Function to update nav scroll arrows visibility
    function updateNavArrows() {
        const leftArrow = document.querySelector('.nav-scroll-arrow.left');
        const rightArrow = document.querySelector('.nav-scroll-arrow.right');

        if (!navLinks || !leftArrow || !rightArrow) return;

        // On mobile view only
        if (window.innerWidth <= 992) {
            // Use Math.ceil to handle sub-pixel calculations in Opera/Chromium
            const scrollLeft = Math.ceil(navLinks.scrollLeft);
            const scrollWidth = navLinks.scrollWidth;
            const clientWidth = navLinks.clientWidth;
            const wrapper = document.querySelector('.nav-links-wrapper');

            // Show arrows ONLY if there is actual content to scroll (using 1px threshold)
            const canScroll = scrollWidth > clientWidth + 1;
            
            if (canScroll) {
                leftArrow.style.display = 'flex';
                rightArrow.style.display = 'flex';
                
                // Opacity based on position for arrows and fades
                const showLeft = scrollLeft > 2;
                const showRight = scrollLeft + clientWidth < scrollWidth - 2;

                leftArrow.style.opacity = showLeft ? '1' : '0';
                leftArrow.style.pointerEvents = showLeft ? 'auto' : 'none';

                rightArrow.style.opacity = showRight ? '1' : '0';
                rightArrow.style.pointerEvents = showRight ? 'auto' : 'none';
                
                if (wrapper) {
                    wrapper.classList.toggle('fade-left', showLeft);
                    wrapper.classList.toggle('fade-right', showRight);
                }
            } else {
                leftArrow.style.display = 'none';
                rightArrow.style.display = 'none';
                if (wrapper) {
                    wrapper.classList.remove('fade-left', 'fade-right');
                }
            }
        } else {
            leftArrow.style.display = 'none';
            rightArrow.style.display = 'none';
        }
    }

    // Scroll Arrows Logic
    const leftArrow = document.querySelector('.nav-scroll-arrow.left');
    const rightArrow = document.querySelector('.nav-scroll-arrow.right');

    if (leftArrow && rightArrow && navLinks) {
        leftArrow.addEventListener('click', () => {
            navLinks.scrollBy({ left: -150, behavior: 'smooth' });
        });

        rightArrow.addEventListener('click', () => {
            navLinks.scrollBy({ left: 150, behavior: 'smooth' });
        });

        // Coalesce scroll work into one frame; measuring on every scroll event
        // causes needless style reads while the strip is moving.
        let navArrowFrame = 0;
        navLinks.addEventListener('scroll', () => {
            if (navArrowFrame) return;
            navArrowFrame = window.requestAnimationFrame(() => {
                navArrowFrame = 0;
                updateNavArrows();
            });
        }, { passive: true });

        // Never measure synchronously inside a resize: layout is dirty then.
        let navResizeTimer;
        window.addEventListener('resize', () => {
            window.clearTimeout(navResizeTimer);
            navResizeTimer = window.setTimeout(updateNavArrows, 200);
        });

        // Initial triggers with optimized timing for Opera
        setTimeout(updateNavArrows, 100);
        setTimeout(updateNavArrows, 1000); // Secondary catch if layout shifts
    }

    // Call on events
    window.addEventListener('load', () => {
        setTimeout(scrollActiveNavLinkIntoView, 500);
    });
    window.addEventListener('hashchange', () => setTimeout(scrollActiveNavLinkIntoView, 100));

});

// --- Donation: copy bank details to the clipboard ---
(function () {
    const buttons = document.querySelectorAll('.copy-btn');
    const status = document.querySelector('.copy-status');
    if (!buttons.length) return;

    const announce = (message) => {
        if (status) status.textContent = message;
    };

    const copyText = async (text) => {
        if (navigator.clipboard && window.isSecureContext) {
            try {
                await navigator.clipboard.writeText(text);
                return true;
            } catch (error) {
                // fall through to the legacy path below
            }
        }

        const area = document.createElement('textarea');
        area.value = text;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.top = '-1000px';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.select();

        let copied = false;
        try {
            copied = document.execCommand('copy');
        } catch (error) {
            copied = false;
        }
        area.remove();
        return copied;
    };

    // Shared with the prayer-list copy buttons further down the page
    window.vdpCopyText = copyText;

    buttons.forEach((button) => {
        button.addEventListener('click', async () => {
            const value = button.dataset.copy;
            const name = button.dataset.name || 'Details';
            const copied = await copyText(value);

            announce(copied ? name + ' copied.' : 'Copy failed. The ' + name + ' is ' + value + '.');

            if (!copied) return;
            button.classList.add('is-copied');
            const hint = button.querySelector('.copy-hint');
            const original = hint.innerHTML;
            hint.textContent = 'Copied';
            window.setTimeout(() => {
                button.classList.remove('is-copied');
                hint.innerHTML = original;
            }, 2000);
        });
    });
})();

// --- Prayer requirements: live item counts and a copyable list ---
(function () {
    const cards = document.querySelectorAll('.prayer-card');
    if (!cards.length) return;

    const status = document.querySelector('.prayer-copy-status');
    const copyText = window.vdpCopyText;

    cards.forEach((card) => {
        const items = Array.from(card.querySelectorAll('.prayer-list li'));
        const optional = items.filter((li) => li.classList.contains('is-optional')).length;

        // Counts come from the list itself, so they can never drift from the items shown
        const chip = card.querySelector('.prayer-count');
        if (chip) {
            chip.textContent = items.length + ' items' + (optional ? ' \u00b7 ' + optional + ' optional' : '');
        }

        const button = card.querySelector('.list-copy');
        if (!button || !copyText) return;

        button.addEventListener('click', async () => {
            const title = card.querySelector('h3').textContent.replace(/\s+/g, ' ').trim();
            const lines = items.map((li) => {
                const clone = li.cloneNode(true);
                const tag = clone.querySelector('.opt-tag');
                if (tag) tag.remove();
                const label = clone.textContent.replace(/\s+/g, ' ').trim();
                return '\u2022 ' + label;
            });

            const text = title + ' \u2014 items required\n\n' + lines.join('\n');
            const copied = await copyText(text);

            if (status) {
                status.textContent = copied
                    ? title + ' list copied.'
                    : 'Could not copy the ' + title + ' list.';
            }
            if (!copied) return;

            const original = button.textContent;
            button.textContent = 'Copied';
            button.classList.add('is-copied');
            window.setTimeout(() => {
                button.textContent = original;
                button.classList.remove('is-copied');
            }, 2000);
        });
    });
})();

/* Donation prompt: appears once the reader has started down the page, and
   steps aside while the donation section itself fills the screen. */
(() => {
    const bubble = document.getElementById('donate-bubble');
    if (!bubble) return;

    const closeBtn = bubble.querySelector('.donate-bubble-close');
    const donateSection = document.getElementById('donate');
    let dismissed = false;

    let syncQueued = false;

    const sync = () => {
        // At the top the bubble is hidden anyway. Checking this first avoids a
        // forced layout read of the donation section during startup.
        if (dismissed || window.scrollY <= 320) {
            bubble.hidden = true;
            return;
        }

        let inDonate = false;
        if (donateSection) {
            const rect = donateSection.getBoundingClientRect();
            const middle = window.innerHeight / 2;
            inDonate = rect.top <= middle && rect.bottom >= middle;
        }
        bubble.hidden = inDonate;
    };

    const queueSync = () => {
        if (syncQueued) return;
        syncQueued = true;
        window.requestAnimationFrame(() => {
            syncQueued = false;
            sync();
        });
    };

    window.addEventListener('scroll', queueSync, { passive: true });
    // Resize dirties layout; measure after the browser has settled.
    let bubbleResizeTimer;
    window.addEventListener('resize', () => {
        window.clearTimeout(bubbleResizeTimer);
        bubbleResizeTimer = window.setTimeout(queueSync, 200);
    });
    // The bubble starts hidden in the markup. Only measure after load, so the
    // initial script task does not force a layout of the 22,000px page.
    window.addEventListener('load', queueSync, { once: true });
    window.addEventListener('pageshow', queueSync);

    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            dismissed = true;
            bubble.hidden = true;
        });
    }
})();
