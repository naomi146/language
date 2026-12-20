// 寵物：9 種粉彩手繪風 Q 版小動物（圖片）與可兌換的服裝。
// 每完成一個學習單元（單字、文法、聽力、閱讀、影片、小說章節標記完成）得 1 點，
// 每套服裝 60 點。服裝分三個部位：頭上（head）、臉上（face）、脖子（neck），各穿一件。
export const OUTFIT_COST = 60;
/** 這隻寵物能不能用這個部位的道具（不能用的不會出現在商店，也不會畫出來） */
export const canWear = (pet, slot) => !((slot === 'neck' && pet.noNeck) || (slot === 'hold' && pet.noHold));
export const PETS = [
    { id: 'bear', phones: { l: [31, 116], r: [174, 100], t: [95, 31], c1: [18, 42], c2: [176, 20] }, name: '熊熊', top: 44.2, eye: 105.2, neck: 141, w: 1.14, fw: 1.24, nw: 1.2, hx: 110.2, ex: 110.2, nx: 114, tilt: -13.7, hold: [152, 150], img: [17.8, 24.0, 164.4, 170.0], garment: { x: 114, y: 140, angle: -6, w: 124, h: 54 }, jaw: [116, 146, -13.7], limbs: [[40, 150, 12, 14], [151, 150, 21, 13], [60, 170, 18, 18], [160, 175, 18, 18]], grip: [151, 150, 21, 13], head: [100, 95, 80, 50, -12], ears: [[48, 46, 20, 18], [140, 30, 20, 18]], adj: { beanie: [0, 6], beret: [0, 5] }, headPoly: [[-20, -40], [220, -40], [220, 110], [175, 118], [160, 128], [145, 134], [130, 138], [110, 142], [90, 145], [75, 146], [60, 147], [45, 142], [30, 136], [-20, 130]], paws: [[[132, 140], [145, 134], [160, 136], [170, 145], [172, 158], [160, 165], [140, 162], [130, 152]], [[79.0, 170.0], [76.5, 179.5], [69.5, 186.5], [60.0, 189.0], [50.5, 186.5], [43.5, 179.5], [41.0, 170.0], [43.5, 160.5], [50.5, 153.5], [60.0, 151.0], [69.5, 153.5], [76.5, 160.5]], [[175.0, 177.0], [171.9, 185.0], [163.5, 190.9], [152.0, 193.0], [140.5, 190.9], [132.1, 185.0], [129.0, 177.0], [132.1, 169.0], [140.5, 163.1], [152.0, 161.0], [163.5, 163.1], [171.9, 169.0]]], gripPaw: 0 },
    { id: 'rabbit', phones: { l: [19, 110], r: [161, 108], t: [100, 44], c1: [8, 48], c2: [174, 50] }, name: '兔子', top: 59, eye: 105.3, neck: 147, w: 1.0, fw: 1.28, nw: 1.0, hx: 87.1, ex: 87.1, nx: 83.4, tilt: 9.7, hold: [106, 158], img: [14.5, -2.0, 171.0, 196.0], garment: { x: 86, y: 136, angle: 4, w: 106, h: 56 }, jaw: [84, 142, 9.7], limbs: [[63, 151, 11, 12], [104, 152, 9, 11], [56, 171, 16, 13], [113, 175, 18, 15]], grip: [103, 157, 10, 9], head: [84, 96, 68, 44, 8], ears: [[62, 30, 16, 30], [118, 40, 18, 28]], headPoly: [[-20, -40], [220, -40], [220, 130], [150, 132], [140, 138], [120, 140], [100, 142], [80, 141], [60, 138], [48, 136], [30, 130], [-20, 128]], paws: [[[46, 138], [56, 136], [66, 140], [72, 150], [71, 160], [62, 166], [48, 166], [44, 155]], [[97, 152], [102, 146], [110, 142], [118, 148], [122, 158], [112, 166], [100, 167], [96, 160]], [[71.0, 175.0], [68.7, 181.5], [62.5, 186.3], [54.0, 188.0], [45.5, 186.3], [39.3, 181.5], [37.0, 175.0], [39.3, 168.5], [45.5, 163.7], [54.0, 162.0], [62.5, 163.7], [68.7, 168.5]], [[131.0, 176.0], [128.6, 183.0], [122.0, 188.1], [113.0, 190.0], [104.0, 188.1], [97.4, 183.0], [95.0, 176.0], [97.4, 169.0], [104.0, 163.9], [113.0, 162.0], [122.0, 163.9], [128.6, 169.0]]], gripPaw: 1 },
    { id: 'cat', phones: { l: [22, 108], r: [156, 105], t: [92, 29], c1: [10, 34], c2: [170, 34] }, name: '貓咪', top: 44.2, eye: 97.7, neck: 137, w: 1.02, fw: 1.19, nw: 1.15, hx: 88.8, ex: 88.8, nx: 87.3, tilt: 4, hold: [108, 172], img: [7.0, 26.3, 186.0, 167.7], garment: { x: 90, y: 128, angle: 2, w: 122, h: 64 }, jaw: [87, 134, 4], limbs: [[55, 180, 16, 10], [91, 182, 14, 9], [140, 168, 22, 20]], grip: [92, 183, 13, 9], head: [90, 89, 68, 45, 3], ears: [[52, 44, 16, 16], [132, 44, 16, 16]], headPoly: [[-20, -40], [220, -40], [220, 125], [155, 126], [140, 130], [120, 134], [100, 136], [80, 136], [60, 134], [48, 131], [30, 122], [-20, 115]], paws: [[[50, 150], [52, 160], [57, 182], [66, 188], [82, 188], [86, 180], [79, 160], [76, 150]], [[96, 150], [98, 158], [91, 182], [100, 189], [116, 189], [120, 180], [122, 162], [118, 150]], [[118, 155], [130, 150], [150, 160], [160, 175], [150, 190], [120, 190]]], gripPaw: 1 },
    { id: 'dog', phones: { l: [31, 98], r: [152, 98], t: [92, 50], c1: [30, 50], c2: [160, 46], s: 1.1, front: true, arc: true }, name: '狗狗', top: 48.6, eye: 105.1, neck: 142, w: 1.05, fw: 1.1, nw: 1.2, hx: 89.2, ex: 89.2, nx: 86.8, tilt: 7.3, hold: [104, 172], img: [7.0, 44.0, 186.0, 150.0], garment: { x: 90, y: 130, angle: 3, w: 128, h: 62 }, jaw: [87, 136, 7.3], limbs: [[60, 178, 16, 12], [88, 180, 13, 10], [138, 172, 22, 18]], grip: [88, 180, 13, 10], head: [90, 92, 86, 46, 6], ears: [[34, 86, 26, 30], [150, 96, 26, 32]], headPoly: [[-20, -40], [220, -40], [220, 120], [165, 122], [150, 128], [140, 134], [120, 138], [100, 140], [80, 139], [60, 137], [50, 133], [35, 126], [20, 118], [-20, 118]], paws: [[[42, 150], [52, 150], [62, 155], [76, 158], [82, 170], [84, 186], [62, 189], [44, 188], [37, 175], [40, 160]], [[98, 150], [104, 152], [118, 158], [116, 170], [114, 187], [100, 189], [86, 186], [88, 176], [93, 162]], [[114, 158], [130, 152], [150, 160], [160, 175], [150, 192], [116, 190]]], gripPaw: 1 },
    { id: 'fish', name: '小魚', top: 70, eye: 116.1, neck: 114, w: 0.8, fw: 0.95, nw: 1.0, hx: 60, ex: 48.1, nx: 98, tilt: -20, profile: true, hold: [92, 128], img: [7.0, 55.1, 186.0, 114.9], garment: { x: 97, y: 113, angle: -90, w: 104, h: 66 }, jaw: [97, 110, -82], limbs: [[96, 124, 22, 17]], grip: [96, 124, 22, 17], noNeck: true, paws: [[[76, 128], [80, 116], [92, 111], [104, 114], [108, 126], [104, 138], [92, 144], [80, 140]]], gripPaw: 0, adj: { heartglasses: [0, 4] } },
    { id: 'otter', phones: { l: [24, 95], r: [150, 90], t: [86, 32], c1: [22, 38], c2: [152, 40] }, name: '海獺', top: 40, eye: 89, neck: 127.6, w: 0.97, fw: 1.19, nw: 1.05, hx: 82.2, ex: 82.2, nx: 79.1, tilt: 7.7, hold: [104, 144], img: [7.0, 34.9, 186.0, 159.1], garment: { x: 84, y: 122, angle: 3, w: 138, h: 70 }, jaw: [79, 128, 7.7], limbs: [[47, 137, 19, 15], [103, 142, 22, 13], [75, 129, 21, 18], [36, 168, 17, 18], [106, 176, 19, 16]], grip: [103, 142, 22, 13], noNeck: true, adj: { beanie: [0, 5] }, ears: [[40, 52, 12, 12], [134, 58, 12, 12]], paws: [[[34, 130], [45, 124], [58, 126], [66, 138], [62, 150], [50, 154], [36, 150], [30, 140]], [[84, 140], [92, 132], [110, 128], [130, 132], [140, 145], [132, 158], [115, 160], [95, 156], [84, 150]], [[53.0, 170.0], [50.7, 179.5], [44.5, 186.5], [36.0, 189.0], [27.5, 186.5], [21.3, 179.5], [19.0, 170.0], [21.3, 160.5], [27.5, 153.5], [36.0, 151.0], [44.5, 153.5], [50.7, 160.5]], [[128.0, 178.0], [125.3, 186.5], [118.0, 192.7], [108.0, 195.0], [98.0, 192.7], [90.7, 186.5], [88.0, 178.0], [90.7, 169.5], [98.0, 163.3], [108.0, 161.0], [118.0, 163.3], [125.3, 169.5]]], gripPaw: 1 },
    { id: 'seal', name: '海豹', top: 88.4, eye: 135.9, neck: 157.4, w: 0.85, fw: 1.03, nw: 0.95, hx: 77, ex: 72.3, nx: 69.5, tilt: 12.3, hold: [106, 178], img: [7.0, 84.5, 186.0, 109.5], garment: { x: 108, y: 142, angle: -84, w: 100, h: 70 }, jaw: [112, 140, -78], limbs: [[25, 166, 15, 12], [130, 177, 15, 11]], grip: [128, 177, 15, 11], chin: [70, 152, 12], noNeck: true, paws: [[[8, 152], [26, 150], [30, 160], [28, 176], [14, 180], [8, 170]], [[98, 170], [116, 168], [130, 176], [133, 188], [120, 194], [102, 190], [96, 180]]], gripPaw: 1 },
    { id: 'dino', phones: { l: [36, 66], r: [133, 80], t: [54, 3], c1: [20, 6], c2: [142, 4], hideL: true, k: [[30, -20], [146, -22]] }, name: '小恐龍', top: 20, eye: 74.6, neck: 124, w: 0.95, fw: 1.03, nw: 1.35, hx: 84, ex: 62.4, nx: 95, tilt: 0, hold: [104, 136], img: [8.5, -6.0, 183.1, 200.0], garment: { x: 74, y: 110, angle: -14, w: 132, h: 82 }, jaw: [64, 116, 0], limbs: [[52, 136, 12, 12], [104, 132, 14, 14], [40, 166, 14, 18], [112, 172, 18, 19]], grip: [100, 134, 16, 15], head: [66, 70, 56, 48, 0], headPoly: [[-20, -40], [220, -40], [220, 60], [150, 80], [130, 100], [110, 112], [100, 116], [80, 118], [60, 116], [40, 113], [20, 102], [-20, 98]], paws: [[[50, 116], [60, 118], [66, 130], [64, 146], [56, 153], [44, 150], [40, 138], [42, 124]], [[98, 117], [104, 118], [110, 122], [120, 138], [114, 148], [100, 151], [90, 142], [90, 128]], [[57.0, 168.0], [55.0, 177.0], [49.5, 183.6], [42.0, 186.0], [34.5, 183.6], [29.0, 177.0], [27.0, 168.0], [29.0, 159.0], [34.5, 152.4], [42.0, 150.0], [49.5, 152.4], [55.0, 159.0]], [[130.0, 172.0], [127.6, 181.5], [121.0, 188.5], [112.0, 191.0], [103.0, 188.5], [96.4, 181.5], [94.0, 172.0], [96.4, 162.5], [103.0, 155.5], [112.0, 153.0], [121.0, 155.5], [127.6, 162.5]]], gripPaw: 1 },
    { id: 'owl', name: '貓頭鷹', top: 14.8, eye: 72.8, neck: 119, w: 1.2, fw: 1.26, nw: 1.1, hx: 100.5, ex: 94.5, nx: 89.8, tilt: 11, hold: [136, 152], img: [8.1, -2.0, 183.9, 196.0], garment: { x: 94, y: 106, angle: -4, w: 172, h: 84 }, jaw: [90, 113, 11], limbs: [[30, 136, 20, 36], [160, 142, 28, 32], [66, 181, 14, 7], [112, 184, 13, 7]], grip: [160, 150, 18, 18], head: [102, 64, 80, 50, 10], headPoly: [[-20, -40], [220, -40], [220, 105], [180, 110], [150, 112], [120, 112], [100, 112], [78, 110], [60, 108], [40, 104], [-20, 100]], paws: [[[12, 105], [30, 100], [36, 120], [32, 140], [36, 160], [30, 165], [16, 160], [10, 140], [10, 120]], [[136, 118], [150, 112], [172, 112], [186, 125], [188, 150], [180, 170], [160, 172], [145, 165], [132, 150], [130, 132]], [[78.0, 182.0], [76.1, 186.0], [71.0, 188.9], [64.0, 190.0], [57.0, 188.9], [51.9, 186.0], [50.0, 182.0], [51.9, 178.0], [57.0, 175.1], [64.0, 174.0], [71.0, 175.1], [76.1, 178.0]], [[125.0, 185.0], [123.3, 189.0], [118.5, 191.9], [112.0, 193.0], [105.5, 191.9], [100.7, 189.0], [99.0, 185.0], [100.7, 181.0], [105.5, 178.1], [112.0, 177.0], [118.5, 178.1], [123.3, 181.0]]], gripPaw: 1 },
    { id: 'hedgehog', phones: { l: [27, 100], r: [152, 104], t: [100, 22], c1: [26, 28], c2: [178, 34] }, name: '刺蝟', noNeck: true, adj: { book: [-7, 0], icecream: [-7, 0], wand: [-7, 0], bouquet: [-7, 0] }, top: 42, eye: 103.3, neck: 133, w: 1.05, fw: 1.11, nw: 1.45, hx: 90, ex: 83, nx: 88, tilt: 9.6, hold: [118, 148], img: [9.7, 26.0, 180.5, 168.0], garment: { x: 82, y: 124, angle: 4, w: 120, h: 70 }, jaw: [82, 128, 9.6], limbs: [[59, 146, 10, 13], [118, 149, 11, 12], [47, 176, 15, 16], [126, 180, 15, 15]], grip: [118, 149, 11, 12], head: [84, 96, 64, 32, 10], ears: [[50, 64, 12, 12], [136, 84, 12, 12]], headPoly: [[-20, -40], [220, -40], [220, 120], [150, 124], [130, 128], [110, 130], [90, 130], [70, 129], [50, 126], [30, 120], [-20, 118]], paws: [[[50, 133], [60, 132], [66, 140], [65, 150], [56, 155], [48, 152], [46, 142]], [[112, 140], [124, 136], [127, 142], [124, 156], [114, 160], [108, 152], [109, 144]], [[62.0, 174.0], [60.0, 182.0], [54.5, 187.9], [47.0, 190.0], [39.5, 187.9], [34.0, 182.0], [32.0, 174.0], [34.0, 166.0], [39.5, 160.1], [47.0, 158.0], [54.5, 160.1], [60.0, 166.0]], [[142.0, 178.0], [140.0, 186.0], [134.5, 191.9], [127.0, 194.0], [119.5, 191.9], [114.0, 186.0], [112.0, 178.0], [114.0, 170.0], [119.5, 164.1], [127.0, 162.0], [134.5, 164.1], [140.0, 170.0]]], gripPaw: 1 },
    { id: 'monkey', phones: { l: [30, 97], r: [170, 88], t: [103, 42], c1: [46, 44], c2: [166, 36], s: 1.1, front: true }, name: '猴子', adj: { pearls: [3, -3] }, top: 34, eye: 94, neck: 138, w: 1.14, fw: 1.2, nw: 1.15, hx: 104, ex: 107.2, nx: 106, tilt: -8.2, hold: [129, 156], img: [7.7, 22.0, 184.7, 172.0], garment: { x: 104, y: 134, angle: -2, w: 120, h: 60 }, jaw: [104, 134, -4.4], limbs: [[80, 155, 16, 12], [136, 155, 15, 12], [64, 176, 18, 14], [140, 176, 18, 14]], grip: [136, 155, 15, 12], head: [104, 90, 92, 46, -4], ears: [[30, 95, 20, 26], [172, 95, 20, 26]], headPoly: [[-20, -40], [220, -40], [220, 112], [185, 118], [165, 128], [150, 128], [130, 133], [110, 135], [90, 136], [70, 134], [55, 131], [40, 128], [20, 120], [-20, 112]], paws: [[[58, 140], [75, 140], [92, 148], [98, 160], [88, 168], [68, 162], [56, 152]], [[120, 150], [134, 141], [150, 146], [152, 162], [138, 168], [122, 162]]], gripPaw: 1 },
    { id: 'snake', name: '小蛇', top: 22, eye: 76, neck: 112, w: 1.05, fw: 1.15, nw: 1.0, hx: 86, ex: 81, nx: 80, tilt: 9, img: [18.9, 16.0, 162.1, 178.0], jaw: [84, 108, 9], noNeck: true, noHold: true },
];
export const OUTFITS = [
    { id: 'bow', name: '粉紅蝴蝶結', slot: 'head' },
    { id: 'strawhat', name: '夏日草帽', slot: 'head' },
    { id: 'gradcap', name: '畢業學士帽', slot: 'head' },
    { id: 'crown', name: '金色皇冠', slot: 'head' },
    { id: 'wizard', name: '星星魔法帽', slot: 'head' },
    { id: 'flowers', name: '花朵花圈', slot: 'head' },
    { id: 'beanie', name: '毛線帽', slot: 'head' },
    { id: 'headphones', name: '聽力耳機', slot: 'head' },
    { id: 'glasses', name: '圓框眼鏡', slot: 'face' },
    { id: 'sunglasses', name: '酷酷墨鏡', slot: 'face' },
    { id: 'scarf', name: '暖暖圍巾', slot: 'neck' },
    { id: 'bowtie', name: '紳士領結', slot: 'neck' },
    { id: 'bell', name: '金色鈴鐺', slot: 'neck' },
    { id: 'santa', name: '聖誕帽', slot: 'head' },
    { id: 'chef', name: '廚師帽', slot: 'head' },
    { id: 'party', name: '派對帽', slot: 'head' },
    { id: 'sakura', name: '櫻花髮夾', slot: 'head' },
    { id: 'heartglasses', name: '愛心眼鏡', slot: 'face' },
    { id: 'starstickers', name: '星星貼紙', slot: 'face' },
    { id: 'pearls', name: '珍珠項鍊', slot: 'neck' },
    { id: 'medal', name: '金牌', slot: 'neck' },
    { id: 'tie', name: '學院領帶', slot: 'neck' },
    { id: 'book', name: '小書本', slot: 'hold' },
    { id: 'balloon', name: '紅氣球', slot: 'hold' },
    { id: 'icecream', name: '冰淇淋', slot: 'hold' },
    { id: 'wand', name: '星星魔杖', slot: 'hold' },
    { id: 'bouquet', name: '小花束', slot: 'hold' },
    { id: 'flag', name: '加油小旗', slot: 'hold' },
    { id: 'beret', name: '畫家貝雷帽', slot: 'head' },
    { id: 'tophat', name: '迷你紳士帽', slot: 'head' },
    { id: 'halo', name: '天使光環', slot: 'head' },
    { id: 'sprout', name: '頭頂小芽', slot: 'head' },
    { id: 'strawberry', name: '草莓帽', slot: 'head' },
    { id: 'earmuffs', name: '毛毛耳罩', slot: 'head' },
    { id: 'knitscarf', name: '條紋毛線圍巾', slot: 'neck' },
    { id: 'plaidscarf', name: '格紋圍巾', slot: 'neck' },
    { id: 'bandana', name: '點點領巾', slot: 'neck' },
    { id: 'furcollar', name: '毛毛圍脖', slot: 'neck' },
    { id: 'silkscarf', name: '櫻花絲巾', slot: 'neck' },
];
export const SLOT_LABEL = { head: '頭上', face: '臉上', neck: '脖子', hold: '手上', body: '身上' };
// ---------- 貼紙畫風的頭飾與圍巾 ----------
// 以頭頂為 y=0（圍巾以脖子為 y=0）、頭寬約 112 為基準，粉彩填色加咖啡色手繪外框。
const OL = '#9c7559';
const ln = { stroke: OL, strokeWidth: 2.6, strokeLinejoin: 'round', strokeLinecap: 'round' };
export const STICKER_ITEMS = new Set([
    'bow', 'strawhat', 'gradcap', 'crown', 'wizard', 'flowers', 'beanie', 'headphones', 'santa', 'chef', 'party', 'sakura',
    'beret', 'tophat', 'halo', 'sprout', 'strawberry', 'earmuffs',
    'scarf', 'knitscarf', 'plaidscarf', 'bandana', 'furcollar', 'silkscarf',
    'bowtie', 'bell', 'pearls', 'medal', 'tie',
    'glasses', 'sunglasses', 'heartglasses', 'starstickers',
    'book', 'balloon', 'icecream', 'wand', 'bouquet', 'flag',
]);
function petal5(cx, cy, r, fill, center = '#f8d77e') {
    return (React.createElement("g", null,
        [0, 72, 144, 216, 288].map((a) => (React.createElement("ellipse", { key: a, cx: cx, cy: cy - r * 0.62, rx: r * 0.42, ry: r * 0.6, fill: fill, ...ln, strokeWidth: 1.8, transform: `rotate(${a} ${cx} ${cy})` }))),
        React.createElement("circle", { cx: cx, cy: cy, r: r * 0.3, fill: center, ...ln, strokeWidth: 1.6 })));
}
/** 圍巾的共同形狀：繞脖子的一圈加垂下來的一段。 */
function ScarfShape({ fill, tail, pattern }) {
    const band = 'M56 -4 Q100 14 144 -4 Q149 6 146 14 Q100 34 54 14 Q51 6 56 -4 Z';
    const end = 'M114 14 Q126 30 124 50 L108 52 Q108 34 100 20 Z';
    return (React.createElement("g", null,
        React.createElement("path", { d: end, fill: tail, ...ln }),
        React.createElement("path", { d: "M110 52 v6 M115 52 v6 M120 51 v6", stroke: OL, strokeWidth: "2", strokeLinecap: "round" }),
        React.createElement("path", { d: band, fill: fill, ...ln }),
        pattern));
}
function StickerItem({ id, pet }) {
    const slot = OUTFITS.find((o) => o.id === id)?.slot;
    const PENDANT = id === 'bowtie' || id === 'tie' || id === 'medal';
    const sx = slot === 'neck' ? (PENDANT ? Math.min(pet.nw ?? pet.w, 1.1) : pet.nw ?? pet.w) : slot === 'face' ? pet.fw ?? pet.w : pet.w;
    const x0 = slot === 'neck' ? pet.nx ?? 100 : slot === 'face' ? pet.ex ?? 100 : pet.hx ?? 100;
    const [ax, ay] = pet.adj?.[id] ?? [0, 0];
    const [hx, hy] = pet.hold ?? [150, 152];
    const hold = `translate(${hx + ax} ${hy + ay})`;
    const star = (cx, cy, r) => {
        const pts = [];
        for (let i = 0; i < 10; i++) {
            const a = -Math.PI / 2 + (i * Math.PI) / 5;
            const rr = i % 2 ? r * 0.48 : r;
            pts.push(`${(cx + rr * Math.cos(a)).toFixed(1)},${(cy + rr * Math.sin(a)).toFixed(1)}`);
        }
        return pts.join(' ');
    };
    const at = (y) => `translate(${x0 + ax} ${y + ay}) scale(${sx}) translate(-100 0)`;
    const t = pet.top;
    const n = pet.neck;
    const e = pet.eye;
    switch (id) {
        case 'bow':
            return (React.createElement("g", { transform: at(t) },
                React.createElement("g", { transform: "translate(30 6) rotate(16 100 0)" },
                    React.createElement("path", { d: "M100 0 Q80 -18 70 -8 Q64 2 72 12 Q84 16 100 0 Z", fill: "#f7b6c6", ...ln }),
                    React.createElement("path", { d: "M100 0 Q120 -18 130 -8 Q136 2 128 12 Q116 16 100 0 Z", fill: "#f7b6c6", ...ln }),
                    React.createElement("path", { d: "M96 4 L90 20 M104 4 L110 20", ...ln, stroke: "#e58aa3", strokeWidth: 4 }),
                    React.createElement("circle", { cx: "100", cy: "1", r: "6", fill: "#f293ad", ...ln }),
                    React.createElement("path", { d: "M76 -4 q4 -3 8 0", stroke: "#fff", strokeWidth: "2", fill: "none", strokeLinecap: "round", opacity: "0.8" }))));
        case 'strawhat':
            return (React.createElement("g", { transform: at(t) },
                React.createElement("ellipse", { cx: "100", cy: "10", rx: "66", ry: "14", fill: "#f2dba6", ...ln }),
                React.createElement("path", { d: "M66 10 Q66 -30 100 -32 Q134 -30 134 10 Q100 18 66 10 Z", fill: "#f6e4b4", ...ln }),
                React.createElement("path", { d: "M67 0 Q100 9 133 0 L134 8 Q100 17 66 8 Z", fill: "#f0a3a3", ...ln, strokeWidth: 2 }),
                React.createElement("path", { d: "M80 -16 q20 4 40 0 M74 -6 q26 5 52 0", stroke: "#d8bd84", strokeWidth: "1.8", fill: "none", strokeLinecap: "round" })));
        case 'gradcap':
            return (React.createElement("g", { transform: at(t) },
                React.createElement("path", { d: "M72 -4 h56 v14 q-28 9 -56 0 Z", fill: "#6f7396", ...ln }),
                React.createElement("path", { d: "M100 -28 L158 -10 L100 8 L42 -10 Z", fill: "#8589ad", ...ln }),
                React.createElement("path", { d: "M100 -10 L146 -2 L146 20", fill: "none", stroke: "#f3cf78", strokeWidth: "3.4", strokeLinecap: "round" }),
                React.createElement("circle", { cx: "100", cy: "-10", r: "4", fill: "#f3cf78", ...ln, strokeWidth: 1.6 }),
                React.createElement("path", { d: "M141 20 h10 l-2 12 h-6 Z", fill: "#f3cf78", ...ln, strokeWidth: 1.8 })));
        case 'crown':
            return (React.createElement("g", { transform: at(t) },
                React.createElement("path", { d: "M66 10 L62 -22 L80 -6 L100 -30 L120 -6 L138 -22 L134 10 Q100 16 66 10 Z", fill: "#f7da86", ...ln }),
                React.createElement("path", { d: "M66 4 Q100 10 134 4", stroke: OL, strokeWidth: "2", fill: "none" }),
                React.createElement("circle", { cx: "100", cy: "-4", r: "4.5", fill: "#f4a3b5", ...ln, strokeWidth: 1.6 }),
                React.createElement("circle", { cx: "80", cy: "0", r: "3.5", fill: "#a9d4f2", ...ln, strokeWidth: 1.6 }),
                React.createElement("circle", { cx: "120", cy: "0", r: "3.5", fill: "#a9d4f2", ...ln, strokeWidth: 1.6 }),
                React.createElement("circle", { cx: "62", cy: "-24", r: "3", fill: "#fff4cf", ...ln, strokeWidth: 1.4 }),
                React.createElement("circle", { cx: "100", cy: "-32", r: "3", fill: "#fff4cf", ...ln, strokeWidth: 1.4 }),
                React.createElement("circle", { cx: "138", cy: "-24", r: "3", fill: "#fff4cf", ...ln, strokeWidth: 1.4 })));
        case 'wizard':
            return (React.createElement("g", { transform: at(t) },
                React.createElement("ellipse", { cx: "100", cy: "6", rx: "54", ry: "12", fill: "#9a88cf", ...ln }),
                React.createElement("path", { d: "M70 6 Q84 -20 94 -44 Q100 -62 120 -70 Q110 -50 114 -30 Q120 -10 130 6 Z", fill: "#b8a9e3", ...ln }),
                React.createElement("path", { d: "M72 0 Q100 8 128 0 L130 6 Q100 14 70 6 Z", fill: "#f4c4d4", ...ln, strokeWidth: 2 }),
                React.createElement("path", { d: "M46 6 A54 12 0 0 0 154 6 Q130 10 100 10 Q70 10 46 6 Z", fill: "#a896d8", ...ln }),
                React.createElement("polygon", { points: `${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => { const a = -Math.PI / 2 + (i * Math.PI) / 5; const r = i % 2 ? 3.2 : 7; return `${(100 + r * Math.cos(a)).toFixed(1)},${(-22 + r * Math.sin(a)).toFixed(1)}`; }).join(' ')}`, fill: "#f8dc8a", ...ln, strokeWidth: 1.4 }),
                React.createElement("circle", { cx: "112", cy: "-44", r: "2.4", fill: "#f8dc8a" }),
                React.createElement("circle", { cx: "88", cy: "-8", r: "2", fill: "#f8dc8a" }),
                React.createElement("path", { d: "M104 -52 q4 -6 10 -8", stroke: "#fff", strokeWidth: "2", fill: "none", strokeLinecap: "round", opacity: "0.6" })));
        case 'flowers':
            return (React.createElement("g", { transform: at(t + 4) },
                React.createElement("path", { d: "M52 6 Q100 -14 148 6", stroke: "#9ccf93", strokeWidth: "5", fill: "none", strokeLinecap: "round" }),
                React.createElement("path", { d: "M52 6 Q100 -14 148 6", stroke: OL, strokeWidth: "1.4", fill: "none", strokeLinecap: "round", opacity: "0.6" }),
                [
                    [58, 2, '#f7b6c6'],
                    [78, -6, '#fbe3a1'],
                    [100, -9, '#c9b8ee'],
                    [122, -6, '#f7b6c6'],
                    [142, 2, '#fbe3a1'],
                ].map(([x, y, c]) => (React.createElement("g", { key: String(x) }, petal5(x, y, 10, c))))));
        case 'beanie':
            return (React.createElement("g", { transform: at(t) },
                React.createElement("path", { d: "M62 8 Q60 -40 100 -40 Q140 -40 138 8 Z", fill: "#a9dccd", ...ln }),
                React.createElement("rect", { x: "58", y: "-2", width: "84", height: "16", rx: "8", fill: "#8fcfbc", ...ln }),
                React.createElement("path", { d: "M70 0 v12 M82 0 v12 M94 0 v12 M106 0 v12 M118 0 v12 M130 0 v12", stroke: "#6fb7a2", strokeWidth: "2", strokeLinecap: "round" }),
                React.createElement("circle", { cx: "100", cy: "-44", r: "10", fill: "#fff6ea", ...ln })));
        case 'headphones':
            return (React.createElement("g", { transform: at(e - 4) },
                React.createElement("path", { d: "M46 6 Q46 -64 100 -64 Q154 -64 154 6", fill: "none", stroke: OL, strokeWidth: "12", strokeLinecap: "round" }),
                React.createElement("path", { d: "M46 6 Q46 -64 100 -64 Q154 -64 154 6", fill: "none", stroke: "#9aa3c4", strokeWidth: "7", strokeLinecap: "round" }),
                React.createElement("rect", { x: "32", y: "-10", width: "24", height: "34", rx: "11", fill: "#f6b0b0", ...ln }),
                React.createElement("rect", { x: "144", y: "-10", width: "24", height: "34", rx: "11", fill: "#f6b0b0", ...ln }),
                React.createElement("path", { d: "M38 -2 v14 M162 -2 v14", stroke: "#fff", strokeWidth: "2.4", strokeLinecap: "round", opacity: "0.7" })));
        case 'earmuffs':
            return (React.createElement("g", { transform: at(e - 6) },
                React.createElement("path", { d: "M44 4 Q46 -62 100 -62 Q154 -62 156 4", fill: "none", stroke: OL, strokeWidth: "9", strokeLinecap: "round" }),
                React.createElement("path", { d: "M44 4 Q46 -62 100 -62 Q154 -62 156 4", fill: "none", stroke: "#f3c6d6", strokeWidth: "5", strokeLinecap: "round" }),
                [42, 158].map((cx) => (React.createElement("g", { key: cx },
                    [0, 45, 90, 135, 180, 225, 270, 315].map((a) => (React.createElement("circle", { key: a, cx: cx + 12 * Math.cos((a * Math.PI) / 180), cy: 6 + 12 * Math.sin((a * Math.PI) / 180), r: "7", fill: "#fdeef3", ...ln, strokeWidth: 1.8 }))),
                    React.createElement("circle", { cx: cx, cy: "6", r: "11", fill: "#fdeef3" }),
                    React.createElement("circle", { cx: cx, cy: "6", r: "5", fill: "#f6c7d6" }))))));
        case 'santa':
            return (React.createElement("g", { transform: at(t) },
                React.createElement("path", { d: "M62 6 Q66 -40 110 -44 Q140 -42 152 -14 L140 -8 Q130 -26 116 -24 Q132 -6 138 6 Z", fill: "#f09a9a", ...ln }),
                React.createElement("rect", { x: "56", y: "-4", width: "88", height: "17", rx: "8.5", fill: "#fffaf2", ...ln }),
                React.createElement("circle", { cx: "152", cy: "-12", r: "9", fill: "#fffaf2", ...ln })));
        case 'chef':
            return (React.createElement("g", { transform: at(t) },
                React.createElement("rect", { x: "72", y: "-12", width: "56", height: "22", rx: "4", fill: "#fffdf8", ...ln }),
                React.createElement("circle", { cx: "80", cy: "-24", r: "16", fill: "#fffdf8", ...ln }),
                React.createElement("circle", { cx: "120", cy: "-24", r: "16", fill: "#fffdf8", ...ln }),
                React.createElement("circle", { cx: "100", cy: "-34", r: "20", fill: "#fffdf8", ...ln }),
                React.createElement("path", { d: "M70 -14 Q100 -6 130 -14", fill: "#fffdf8", stroke: "none" }),
                React.createElement("path", { d: "M88 -8 v14 M100 -8 v14 M112 -8 v14", stroke: "#e2d6c6", strokeWidth: "2", strokeLinecap: "round" })));
        case 'party':
            return (React.createElement("g", { transform: at(t) },
                React.createElement("path", { d: "M76 8 L100 -56 L124 8 Q100 14 76 8 Z", fill: "#a8d8f0", ...ln }),
                React.createElement("path", { d: "M86 -18 L114 -10 M80 -2 L120 6 M93 -36 L108 -30", stroke: "#f5b2c4", strokeWidth: "4", strokeLinecap: "round" }),
                React.createElement("circle", { cx: "100", cy: "-58", r: "7", fill: "#f8d77e", ...ln })));
        case 'sakura':
            return (React.createElement("g", { transform: at(t) },
                React.createElement("g", { transform: "translate(32 -2)" },
                    petal5(100, 0, 12, '#f9c5d3'),
                    petal5(86, 10, 8, '#fbd9e3'))));
        case 'beret':
            return (React.createElement("g", { transform: at(t) },
                React.createElement("path", { d: "M60 6 Q52 -26 100 -30 Q152 -30 150 -8 Q148 8 120 10 L82 10 Q62 10 60 6 Z", fill: "#ec9f9b", ...ln }),
                React.createElement("path", { d: "M66 2 Q100 12 138 4", stroke: OL, strokeWidth: "2", fill: "none", strokeLinecap: "round" }),
                React.createElement("path", { d: "M104 -30 q2 -8 7 -9", stroke: OL, strokeWidth: "3", fill: "none", strokeLinecap: "round" })));
        case 'tophat':
            return (React.createElement("g", { transform: at(t) },
                React.createElement("ellipse", { cx: "100", cy: "8", rx: "42", ry: "9", fill: "#7c778f", ...ln }),
                React.createElement("path", { d: "M76 6 L78 -38 Q100 -44 122 -38 L124 6 Q100 12 76 6 Z", fill: "#8c87a1", ...ln }),
                React.createElement("path", { d: "M77 -6 Q100 0 123 -6 L123 2 Q100 8 77 2 Z", fill: "#efa9bf", ...ln, strokeWidth: 1.8 }),
                React.createElement("path", { d: "M84 -34 v20", stroke: "#fff", strokeWidth: "2.4", strokeLinecap: "round", opacity: "0.5" })));
        case 'halo':
            return (React.createElement("g", { transform: at(t) },
                React.createElement("ellipse", { cx: "100", cy: "-20", rx: "36", ry: "9", fill: "none", stroke: OL, strokeWidth: "9" }),
                React.createElement("ellipse", { cx: "100", cy: "-20", rx: "36", ry: "9", fill: "none", stroke: "#f9e19a", strokeWidth: "5" }),
                React.createElement("path", { d: "M146 -34 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z", fill: "#f9e19a", ...ln, strokeWidth: 1.2 })));
        case 'sprout':
            return (React.createElement("g", { transform: at(t) },
                React.createElement("path", { d: "M100 6 Q97 -8 100 -20", stroke: OL, strokeWidth: "7", fill: "none", strokeLinecap: "round" }),
                React.createElement("path", { d: "M100 6 Q97 -8 100 -20", stroke: "#9fd39a", strokeWidth: "3.5", fill: "none", strokeLinecap: "round" }),
                React.createElement("path", { d: "M100 -18 Q84 -34 74 -24 Q86 -12 100 -18 Z", fill: "#b2e0a8", ...ln }),
                React.createElement("path", { d: "M100 -18 Q116 -36 128 -26 Q116 -12 100 -18 Z", fill: "#b2e0a8", ...ln })));
        case 'strawberry':
            return (React.createElement("g", { transform: at(t) },
                React.createElement("path", { d: "M62 10 Q60 -38 100 -42 Q140 -38 138 10 Q100 18 62 10 Z", fill: "#f4a3ab", ...ln }),
                [
                    [80, -18], [100, -26], [120, -18], [88, -2], [112, -2], [72, 2], [128, 2], [100, -10],
                ].map(([x, y]) => (React.createElement("ellipse", { key: `${x}${y}`, cx: x, cy: y, rx: "2", ry: "3", fill: "#fbe7a6" }))),
                React.createElement("path", { d: "M100 -40 L88 -50 L96 -40 L84 -40 L96 -36 L100 -30 L104 -36 L116 -40 L104 -40 L112 -50 Z", fill: "#a8d99c", ...ln, strokeWidth: 2 }),
                React.createElement("path", { d: "M100 -44 v-8", stroke: OL, strokeWidth: "3", strokeLinecap: "round" })));
        case 'bowtie':
            return (React.createElement("g", { transform: at(n - 4) },
                React.createElement("path", { d: "M100 6 Q86 -8 76 -4 Q72 6 76 16 Q86 20 100 6 Z", fill: "#a9b8ef", ...ln }),
                React.createElement("path", { d: "M100 6 Q114 -8 124 -4 Q128 6 124 16 Q114 20 100 6 Z", fill: "#a9b8ef", ...ln }),
                React.createElement("circle", { cx: "100", cy: "6", r: "5.5", fill: "#8fa1e6", ...ln, strokeWidth: 2 }),
                React.createElement("circle", { cx: "84", cy: "2", r: "1.8", fill: "#fff" }),
                React.createElement("circle", { cx: "116", cy: "10", r: "1.8", fill: "#fff" }),
                React.createElement("circle", { cx: "86", cy: "12", r: "1.5", fill: "#fff" })));
        case 'bell':
            return (React.createElement("g", { transform: at(n - 8) },
                React.createElement("path", { d: "M60 -2 Q100 16 140 -2", fill: "none", stroke: OL, strokeWidth: "9", strokeLinecap: "round" }),
                React.createElement("path", { d: "M60 -2 Q100 16 140 -2", fill: "none", stroke: "#f1a1a1", strokeWidth: "5.5", strokeLinecap: "round" }),
                React.createElement("circle", { cx: "100", cy: "19", r: "11", fill: "#f8db86", ...ln }),
                React.createElement("path", { d: "M90 17 h20", stroke: OL, strokeWidth: "2", strokeLinecap: "round" }),
                React.createElement("circle", { cx: "100", cy: "23", r: "2.4", fill: OL }),
                React.createElement("path", { d: "M100 25 v4", stroke: OL, strokeWidth: "2", strokeLinecap: "round" }),
                React.createElement("path", { d: "M94 12 q3 -2 5 -1", stroke: "#fff", strokeWidth: "2", fill: "none", strokeLinecap: "round" })));
        case 'pearls':
            return (React.createElement("g", { transform: at(n - 8) },
                Array.from({ length: 11 }, (_, i) => {
                    const a = Math.PI * (0.15 + (0.7 * i) / 10);
                    return React.createElement("circle", { key: i, cx: 100 - 44 * Math.cos(a), cy: -4 + 20 * Math.sin(a), r: "5.2", fill: "#fffaf2", ...ln, strokeWidth: 1.8 });
                }),
                React.createElement("circle", { cx: "100", cy: "20", r: "6.5", fill: "#fbe0ea", ...ln, strokeWidth: 1.8 })));
        case 'medal':
            return (React.createElement("g", { transform: at(n - 10) },
                React.createElement("path", { d: "M78 -4 L95 24 L105 24 L122 -4 L111 -4 L100 14 L89 -4 Z", fill: "#a9c4f0", ...ln, strokeWidth: 2.2 }),
                React.createElement("circle", { cx: "100", cy: "33", r: "13", fill: "#f8db86", ...ln }),
                React.createElement("polygon", { points: star(100, 33, 7), fill: "#fff3c4", ...ln, strokeWidth: 1.4 })));
        case 'tie':
            return (React.createElement("g", { transform: at(n - 6) },
                React.createElement("path", { d: "M92 0 h16 l-3 10 h-10 z", fill: "#8fa1e6", ...ln, strokeWidth: 2.2 }),
                React.createElement("path", { d: "M95 10 h10 l6 30 l-11 10 l-11 -10 z", fill: "#a9b8ef", ...ln }),
                React.createElement("path", { d: "M97 18 l10 6 M95 30 l13 7", stroke: "#f6d78a", strokeWidth: "3", strokeLinecap: "round" })));
        case 'glasses':
            return (React.createElement("g", { transform: at(e) },
                React.createElement("circle", { cx: "78", cy: "0", r: "15", fill: "rgba(255,255,255,0.35)", stroke: OL, strokeWidth: "5" }),
                React.createElement("circle", { cx: "122", cy: "0", r: "15", fill: "rgba(255,255,255,0.35)", stroke: OL, strokeWidth: "5" }),
                React.createElement("circle", { cx: "78", cy: "0", r: "15", fill: "none", stroke: "#d6a77f", strokeWidth: "2.2" }),
                React.createElement("circle", { cx: "122", cy: "0", r: "15", fill: "none", stroke: "#d6a77f", strokeWidth: "2.2" }),
                React.createElement("path", { d: "M93 0 Q100 -6 107 0", fill: "none", stroke: OL, strokeWidth: "4", strokeLinecap: "round" }),
                React.createElement("path", { d: "M70 -6 q4 -4 9 -4 M114 -6 q4 -4 9 -4", stroke: "#fff", strokeWidth: "2", fill: "none", strokeLinecap: "round" })));
        case 'sunglasses':
            return (React.createElement("g", { transform: at(e) },
                React.createElement("path", { d: "M62 -9 h32 v8 q0 13 -16 13 q-16 0 -16 -13 Z M106 -9 h32 v8 q0 13 -16 13 q-16 0 -16 -13 Z", fill: "#6f6a86", fillOpacity: "0.92", ...ln }),
                React.createElement("path", { d: "M94 -6 h12", stroke: OL, strokeWidth: "4", strokeLinecap: "round" }),
                React.createElement("path", { d: "M67 -4 l9 0 M111 -4 l9 0", stroke: "#fff", strokeWidth: "2.6", strokeLinecap: "round", opacity: "0.75" })));
        case 'heartglasses': {
            const heart = (cx) => `M${cx} 9 C${cx - 15} -1 ${cx - 13} -13 ${cx - 6} -13 C${cx - 3} -13 ${cx} -10 ${cx} -8 C${cx} -10 ${cx + 3} -13 ${cx + 6} -13 C${cx + 13} -13 ${cx + 15} -1 ${cx} 9 Z`;
            return (React.createElement("g", { transform: at(e) },
                React.createElement("path", { d: heart(78), fill: "#f7a8bd", fillOpacity: "0.7", ...ln }),
                React.createElement("path", { d: heart(122), fill: "#f7a8bd", fillOpacity: "0.7", ...ln }),
                React.createElement("path", { d: "M91 -5 q9 -5 18 0", fill: "none", stroke: OL, strokeWidth: "3", strokeLinecap: "round" }),
                React.createElement("path", { d: "M70 -6 q2 -3 5 -3 M114 -6 q2 -3 5 -3", stroke: "#fff", strokeWidth: "2", fill: "none", strokeLinecap: "round" })));
        }
        case 'starstickers':
            return (React.createElement("g", { transform: at(e + 14) },
                React.createElement("polygon", { points: star(64, 0, 8), fill: "#f8dc8a", ...ln, strokeWidth: 1.8 }),
                React.createElement("polygon", { points: star(136, 0, 8), fill: "#f8dc8a", ...ln, strokeWidth: 1.8 }),
                React.createElement("circle", { cx: "74", cy: "-8", r: "1.8", fill: "#f8dc8a" }),
                React.createElement("circle", { cx: "126", cy: "-8", r: "1.8", fill: "#f8dc8a" })));
        case 'book':
            return (React.createElement("g", { transform: `${hold} rotate(-12)` },
                React.createElement("rect", { x: "-18", y: "-24", width: "36", height: "44", rx: "4", fill: "#a3d6b4", ...ln }),
                React.createElement("rect", { x: "-14", y: "-20", width: "28", height: "36", rx: "2", fill: "#fffaf0", ...ln, strokeWidth: 1.8 }),
                React.createElement("path", { d: "M-8 -10 h16 M-8 -2 h16 M-8 6 h10", stroke: "#a8cdb4", strokeWidth: "2.4", strokeLinecap: "round" }),
                React.createElement("path", { d: "M6 -24 v14 l4 -3 4 3 v-14", fill: "#f2a3a3", ...ln, strokeWidth: 1.6 })));
        case 'balloon':
            return (React.createElement("g", { transform: hold },
                React.createElement("path", { d: "M0 0 Q8 -34 38 -58", fill: "none", stroke: OL, strokeWidth: "2", strokeLinecap: "round" }),
                React.createElement("ellipse", { cx: "44", cy: "-82", rx: "20", ry: "24", fill: "#f4a3a8", ...ln }),
                React.createElement("path", { d: "M40 -58 l4 -6 l4 6 z", fill: "#ee9096", ...ln, strokeWidth: 1.6 }),
                React.createElement("ellipse", { cx: "36", cy: "-90", rx: "5", ry: "8", fill: "#fff", opacity: "0.6" })));
        case 'icecream':
            return (React.createElement("g", { transform: `${hold} rotate(10)` },
                React.createElement("path", { d: "M-12 -8 L0 26 L12 -8 Z", fill: "#f0cf96", ...ln }),
                React.createElement("path", { d: "M-8 0 l14 8 M-10 -6 l18 10", stroke: "#d4ab6c", strokeWidth: "1.6", strokeLinecap: "round" }),
                React.createElement("circle", { cx: "0", cy: "-14", r: "13", fill: "#fbc8d6", ...ln }),
                React.createElement("circle", { cx: "-6", cy: "-28", r: "10", fill: "#b6e4cf", ...ln }),
                React.createElement("circle", { cx: "6", cy: "-28", r: "10", fill: "#fff1bd", ...ln }),
                React.createElement("circle", { cx: "4", cy: "-40", r: "4", fill: "#f09a9a", ...ln, strokeWidth: 1.6 })));
        case 'wand':
            return (React.createElement("g", { transform: `${hold} rotate(30)` },
                React.createElement("rect", { x: "-3.5", y: "-40", width: "7", height: "56", rx: "3.5", fill: "#b5a6e0", ...ln }),
                React.createElement("polygon", { points: star(0, -50, 15), fill: "#f8dc8a", ...ln }),
                React.createElement("circle", { cx: "14", cy: "-66", r: "2", fill: "#f8dc8a" }),
                React.createElement("circle", { cx: "-14", cy: "-64", r: "1.6", fill: "#f8dc8a" })));
        case 'bouquet':
            return (React.createElement("g", { transform: hold },
                React.createElement("path", { d: "M0 -6 v-16 M-8 -8 l-6 -14 M8 -8 l6 -14", stroke: "#8fc98a", strokeWidth: "3", strokeLinecap: "round" }),
                React.createElement("path", { d: "M-15 -8 L0 26 L15 -8 Q0 -2 -15 -8 Z", fill: "#b5d8f4", ...ln }),
                petal5(0, -26, 9, '#f7b6c6'),
                petal5(-14, -22, 7, '#fbe3a1'),
                petal5(14, -22, 7, '#c9b8ee')));
        case 'flag':
            return (React.createElement("g", { transform: `${hold} rotate(8)` },
                React.createElement("rect", { x: "-2.5", y: "-60", width: "5", height: "74", rx: "2.5", fill: "#d2ad88", ...ln, strokeWidth: 2 }),
                React.createElement("path", { d: "M2 -58 L40 -46 L2 -32 Z", fill: "#f8dc8a", ...ln }),
                React.createElement("polygon", { points: star(16, -45, 5), fill: "#f2a3a3", ...ln, strokeWidth: 1.2 })));
        case 'scarf':
            return (React.createElement("g", { transform: at(n - 8) },
                React.createElement(ScarfShape, { fill: "#f2a7a1", tail: "#ec9790", pattern: React.createElement("path", { d: "M70 6 v10 M86 10 v10 M102 12 v10 M118 10 v10 M134 6 v10", stroke: "#fff", strokeWidth: "2.6", strokeLinecap: "round", opacity: "0.6" }) })));
        case 'knitscarf':
            return (React.createElement("g", { transform: at(n - 8) },
                React.createElement(ScarfShape, { fill: "#a9dccd", tail: "#a9dccd", pattern: React.createElement("g", { stroke: "#fff6e6", strokeWidth: "5", strokeLinecap: "round" },
                        React.createElement("path", { d: "M70 2 v14 M90 7 v14 M110 7 v14 M130 2 v14" }),
                        React.createElement("path", { d: "M110 30 l12 -2 M112 42 l12 -2" })) })));
        case 'plaidscarf':
            return (React.createElement("g", { transform: at(n - 8) },
                React.createElement(ScarfShape, { fill: "#efc28e", tail: "#efc28e", pattern: React.createElement("g", { strokeLinecap: "round" },
                        React.createElement("path", { d: "M74 2 v16 M100 8 v18 M126 2 v16", stroke: "#d99a62", strokeWidth: "3" }),
                        React.createElement("path", { d: "M60 6 Q100 22 140 6", stroke: "#d99a62", strokeWidth: "3", fill: "none" }),
                        React.createElement("path", { d: "M86 4 v16 M112 4 v16", stroke: "#fbe6c8", strokeWidth: "1.6" }),
                        React.createElement("path", { d: "M112 28 l10 0 M110 40 l14 0", stroke: "#d99a62", strokeWidth: "2.6" })) })));
        case 'bandana':
            return (React.createElement("g", { transform: at(n - 6) },
                React.createElement("path", { d: "M58 -2 Q100 12 142 -2 L104 40 Q100 44 96 40 Z", fill: "#9fc2ee", ...ln }),
                [
                    [80, 8], [100, 12], [120, 8], [92, 22], [110, 22], [100, 32],
                ].map(([x, y]) => (React.createElement("circle", { key: `${x}${y}`, cx: x, cy: y, r: "2.6", fill: "#fff" }))),
                React.createElement("circle", { cx: "58", cy: "-1", r: "5", fill: "#8fb4e6", ...ln, strokeWidth: 2 })));
        case 'furcollar':
            return (React.createElement("g", { transform: at(n - 6) },
                Array.from({ length: 9 }, (_, i) => {
                    const x = 56 + i * 11;
                    const y = 4 + Math.sin((i / 8) * Math.PI) * 10;
                    return React.createElement("circle", { key: i, cx: x, cy: y, r: "9", fill: "#fff7ee", ...ln, strokeWidth: 2 });
                }),
                Array.from({ length: 8 }, (_, i) => {
                    const x = 61.5 + i * 11;
                    const y = 8 + Math.sin(((i + 0.5) / 8) * Math.PI) * 10;
                    return React.createElement("circle", { key: `b${i}`, cx: x, cy: y, r: "6", fill: "#fff7ee" });
                })));
        case 'silkscarf':
            return (React.createElement("g", { transform: at(n - 6) },
                React.createElement("path", { d: "M60 -2 Q100 12 140 -2 L140 8 Q100 22 60 8 Z", fill: "#fbd3df", ...ln }),
                React.createElement("path", { d: "M100 12 L90 34 L98 32 L100 14 L102 32 L110 34 Z", fill: "#f7bccd", ...ln, strokeWidth: 2 }),
                React.createElement("circle", { cx: "100", cy: "12", r: "5", fill: "#f4a8be", ...ln, strokeWidth: 1.8 }),
                [[74, 4], [124, 4], [88, 8], [112, 8]].map(([x, y]) => (React.createElement("circle", { key: `${x}`, cx: x, cy: y, r: "1.8", fill: "#fff" })))));
        default:
            return null;
    }
}
/** 縮圖用：依道具類型擺到畫框中間。 */
export const STICKER_THUMB_VIEW = {
    beret: '46 -48 108 108',
    tophat: '52 -60 96 96',
    halo: '56 -50 88 88',
    sprout: '64 -50 72 72',
    strawberry: '50 -64 100 100',
    earmuffs: '20 -90 160 160',
    scarf: '46 -24 108 108',
    knitscarf: '46 -24 108 108',
    plaidscarf: '46 -24 108 108',
    bandana: '50 -26 100 100',
    furcollar: '40 -34 120 120',
    silkscarf: '50 -26 100 100',
};
// ---------- 服裝 ----------
function Outfit({ id, pet }) {
    if (STICKER_ITEMS.has(id))
        return React.createElement(StickerItem, { id: id, pet: pet });
    const t = pet.top;
    const e = pet.eye;
    const n = pet.neck;
    const slot = OUTFITS.find((o) => o.id === id)?.slot;
    const sx = slot === 'face' ? pet.fw ?? pet.w : slot === 'neck' ? pet.nw ?? pet.w : pet.w;
    const x0 = slot === 'face' ? pet.ex ?? 100 : slot === 'neck' ? pet.nx ?? 100 : pet.hx ?? 100;
    const at = (y) => `translate(${x0} ${y}) scale(${sx}) translate(-100 0)`;
    const [hx, hy] = pet.hold ?? [150, 152];
    const hold = `translate(${hx} ${hy})`;
    switch (id) {
        case 'bow':
            return (React.createElement("g", { transform: at(t) },
                React.createElement("path", { d: "M120 4 L100 14 L120 24 Q134 14 120 4 Z M80 4 L100 14 L80 24 Q66 14 80 4 Z", fill: "#ff7aa2", transform: "translate(22 -4) rotate(18 100 14)" }),
                React.createElement("circle", { cx: "122", cy: "11", r: "6", fill: "#ff4f86" })));
        case 'strawhat':
            return (React.createElement("g", { transform: at(t) },
                React.createElement("ellipse", { cx: "100", cy: "8", rx: "68", ry: "13", fill: "#e8c46a" }),
                React.createElement("path", { d: "M66 6 Q68 -30 100 -30 Q132 -30 134 6 Z", fill: "#f2d27c" }),
                React.createElement("path", { d: "M67 0 Q100 8 133 0 L134 6 Q100 14 66 6 Z", fill: "#e2514a" }),
                React.createElement("path", { d: "M80 -14 h40 M76 -4 h48", stroke: "#d9b257", strokeWidth: "2" })));
        case 'gradcap':
            return (React.createElement("g", { transform: at(t) },
                React.createElement("path", { d: "M74 -6 h52 v16 q-26 8 -52 0 Z", fill: "#2a2d3a" }),
                React.createElement("path", { d: "M100 -28 L156 -10 L100 8 L44 -10 Z", fill: "#363a4b" }),
                React.createElement("circle", { cx: "100", cy: "-10", r: "4", fill: "#f5c542" }),
                React.createElement("path", { d: "M100 -10 L148 -2 L148 22", fill: "none", stroke: "#f5c542", strokeWidth: "3" }),
                React.createElement("path", { d: "M143 22 h10 l-2 12 h-6 Z", fill: "#f5c542" })));
        case 'crown':
            return (React.createElement("g", { transform: at(t) },
                React.createElement("path", { d: "M70 10 L66 -26 L84 -8 L100 -32 L116 -8 L134 -26 L130 10 Z", fill: "#f7c948", stroke: "#e0a82e", strokeWidth: "3", strokeLinejoin: "round" }),
                React.createElement("rect", { x: "70", y: "4", width: "60", height: "9", rx: "3", fill: "#e0a82e" }),
                React.createElement("circle", { cx: "100", cy: "-6", r: "5", fill: "#ff5b7f" }),
                React.createElement("circle", { cx: "82", cy: "0", r: "3.6", fill: "#5bc0ff" }),
                React.createElement("circle", { cx: "118", cy: "0", r: "3.6", fill: "#5bc0ff" })));
        case 'wizard':
            return (React.createElement("g", { transform: at(t) },
                React.createElement("ellipse", { cx: "100", cy: "8", rx: "50", ry: "10", fill: "#4d3aa8" }),
                React.createElement("path", { d: "M70 8 Q86 -40 112 -62 Q108 -30 130 8 Z", fill: "#6a52d6" }),
                React.createElement("path", { d: "M98 -20 l3 7 l7 1 l-5 5 l1 7 l-6 -3 l-6 3 l1 -7 l-5 -5 l7 -1 Z", fill: "#ffd95a" }),
                React.createElement("circle", { cx: "114", cy: "-2", r: "2.6", fill: "#ffd95a" }),
                React.createElement("circle", { cx: "84", cy: "-6", r: "2", fill: "#ffd95a" })));
        case 'flowers':
            return (React.createElement("g", { transform: at(t + 4) },
                React.createElement("path", { d: "M58 10 Q100 -10 142 10", fill: "none", stroke: "#5aa95a", strokeWidth: "5", strokeLinecap: "round" }),
                [
                    [62, 8, '#ff8fb1'],
                    [80, 0, '#ffd166'],
                    [100, -4, '#ff8fb1'],
                    [120, 0, '#9ad0ff'],
                    [138, 8, '#ffd166'],
                ].map(([x, y, c], i) => (React.createElement("g", { key: i },
                    [0, 72, 144, 216, 288].map((a) => (React.createElement("circle", { key: a, cx: x + 6 * Math.cos((a * Math.PI) / 180), cy: y + 6 * Math.sin((a * Math.PI) / 180), r: "5", fill: c }))),
                    React.createElement("circle", { cx: x, cy: y, r: "3.6", fill: "#fff6c9" }))))));
        case 'beanie':
            return (React.createElement("g", { transform: at(t) },
                React.createElement("path", { d: "M60 12 Q60 -36 100 -36 Q140 -36 140 12 Z", fill: "#5ec2b7" }),
                React.createElement("rect", { x: "56", y: "4", width: "88", height: "16", rx: "8", fill: "#3fa79c" }),
                React.createElement("path", { d: "M70 4 v16 M84 4 v16 M98 4 v16 M112 4 v16 M126 4 v16", stroke: "#329083", strokeWidth: "2.4" }),
                React.createElement("circle", { cx: "100", cy: "-40", r: "10", fill: "#fff4e8" })));
        case 'headphones':
            return (React.createElement("g", { transform: at(e - 4) },
                React.createElement("path", { d: "M48 6 Q48 -62 100 -62 Q152 -62 152 6", fill: "none", stroke: "#38404f", strokeWidth: "9", strokeLinecap: "round" }),
                React.createElement("rect", { x: "34", y: "-10", width: "22", height: "34", rx: "10", fill: "#ff6b6b" }),
                React.createElement("rect", { x: "144", y: "-10", width: "22", height: "34", rx: "10", fill: "#ff6b6b" })));
        case 'glasses':
            return (React.createElement("g", { transform: at(e) },
                React.createElement("circle", { cx: "78", cy: "0", r: "15", fill: "rgba(255,255,255,0.25)", stroke: "#5b3a29", strokeWidth: "4" }),
                React.createElement("circle", { cx: "122", cy: "0", r: "15", fill: "rgba(255,255,255,0.25)", stroke: "#5b3a29", strokeWidth: "4" }),
                React.createElement("path", { d: "M93 0 Q100 -6 107 0", fill: "none", stroke: "#5b3a29", strokeWidth: "4" })));
        case 'sunglasses':
            return (React.createElement("g", { transform: at(e) },
                React.createElement("path", { d: "M62 -9 h32 v8 q0 13 -16 13 q-16 0 -16 -13 Z M106 -9 h32 v8 q0 13 -16 13 q-16 0 -16 -13 Z", fill: "#1f2430", fillOpacity: "0.88" }),
                React.createElement("path", { d: "M94 -6 h12", stroke: "#1f2430", strokeWidth: "4" }),
                React.createElement("path", { d: "M64 -6 l8 0 M112 -6 l8 0", stroke: "#fff", strokeWidth: "3", strokeLinecap: "round", opacity: "0.7" })));
        case 'scarf':
            return (React.createElement("g", { transform: at(n - 8) },
                React.createElement("path", { d: "M58 0 Q100 18 142 0 L144 14 Q100 32 56 14 Z", fill: "#e8474a" }),
                React.createElement("path", { d: "M118 16 l14 30 l-16 4 l-10 -28 Z", fill: "#d23a3e" }),
                React.createElement("path", { d: "M70 6 v10 M86 10 v10 M102 12 v10 M118 10 v10", stroke: "#fff", strokeWidth: "3", opacity: "0.55" })));
        case 'bowtie':
            return (React.createElement("g", { transform: at(n - 4) },
                React.createElement("path", { d: "M100 6 L78 -6 L78 18 Z M100 6 L122 -6 L122 18 Z", fill: "#3b4cc0" }),
                React.createElement("circle", { cx: "100", cy: "6", r: "6", fill: "#2b3a9e" }),
                React.createElement("circle", { cx: "86", cy: "2", r: "2", fill: "#fff", opacity: "0.7" }),
                React.createElement("circle", { cx: "114", cy: "10", r: "2", fill: "#fff", opacity: "0.7" })));
        case 'bell':
            return (React.createElement("g", { transform: at(n - 8) },
                React.createElement("path", { d: "M62 0 Q100 14 138 0", fill: "none", stroke: "#e2514a", strokeWidth: "7", strokeLinecap: "round" }),
                React.createElement("circle", { cx: "100", cy: "18", r: "11", fill: "#f7c948", stroke: "#e0a82e", strokeWidth: "2.5" }),
                React.createElement("path", { d: "M92 18 h16 M100 20 v8", stroke: "#a87a1e", strokeWidth: "2.4", strokeLinecap: "round" })));
        case 'santa':
            return (React.createElement("g", { transform: at(t) },
                React.createElement("path", { d: "M64 10 Q70 -34 108 -38 Q140 -36 150 -6 L138 0 Q130 -20 112 -18 Q120 0 136 10 Z", fill: "#e2403c" }),
                React.createElement("rect", { x: "60", y: "2", width: "80", height: "16", rx: "8", fill: "#fff" }),
                React.createElement("circle", { cx: "146", cy: "-6", r: "9", fill: "#fff" })));
        case 'chef':
            return (React.createElement("g", { transform: at(t) },
                React.createElement("rect", { x: "72", y: "-6", width: "56", height: "20", rx: "4", fill: "#fff", stroke: "#e3e3e3", strokeWidth: "2" }),
                React.createElement("circle", { cx: "80", cy: "-18", r: "16", fill: "#fff", stroke: "#e3e3e3", strokeWidth: "2" }),
                React.createElement("circle", { cx: "100", cy: "-26", r: "18", fill: "#fff", stroke: "#e3e3e3", strokeWidth: "2" }),
                React.createElement("circle", { cx: "120", cy: "-18", r: "16", fill: "#fff", stroke: "#e3e3e3", strokeWidth: "2" }),
                React.createElement("rect", { x: "74", y: "-10", width: "52", height: "12", fill: "#fff" })));
        case 'party':
            return (React.createElement("g", { transform: at(t) },
                React.createElement("g", { transform: "rotate(14 100 0)" },
                    React.createElement("path", { d: "M80 10 L104 -50 L128 10 Z", fill: "#7b5bd6" }),
                    React.createElement("path", { d: "M88 -10 L120 -10 M94 -26 L114 -26 M84 2 L124 2", stroke: "#ffd95a", strokeWidth: "5" }),
                    React.createElement("circle", { cx: "104", cy: "-52", r: "8", fill: "#ff7aa2" }))));
        case 'sakura':
            return (React.createElement("g", { transform: at(t + 10) },
                [0, 72, 144, 216, 288].map((a) => (React.createElement("ellipse", { key: a, cx: 132 + 9 * Math.cos((a * Math.PI) / 180), cy: 6 + 9 * Math.sin((a * Math.PI) / 180), rx: "8", ry: "6", fill: "#ffb7cc", transform: `rotate(${a} ${132 + 9 * Math.cos((a * Math.PI) / 180)} ${6 + 9 * Math.sin((a * Math.PI) / 180)})` }))),
                React.createElement("circle", { cx: "132", cy: "6", r: "4", fill: "#ff7aa2" }),
                React.createElement("rect", { x: "108", y: "18", width: "30", height: "6", rx: "3", fill: "#f2b53a", transform: "rotate(-20 123 21)" })));
        case 'heartglasses': {
            const heart = (cx) => `M${cx} 9 C${cx - 15} -1 ${cx - 13} -13 ${cx - 6} -13 C${cx - 3} -13 ${cx} -10 ${cx} -8 C${cx} -10 ${cx + 3} -13 ${cx + 6} -13 C${cx + 13} -13 ${cx + 15} -1 ${cx} 9 Z`;
            return (React.createElement("g", { transform: at(e) },
                React.createElement("path", { d: heart(78), fill: "#ff5b8a", fillOpacity: "0.55", stroke: "#e8336d", strokeWidth: "3", strokeLinejoin: "round" }),
                React.createElement("path", { d: heart(122), fill: "#ff5b8a", fillOpacity: "0.55", stroke: "#e8336d", strokeWidth: "3", strokeLinejoin: "round" }),
                React.createElement("path", { d: "M91 -5 q9 -5 18 0", fill: "none", stroke: "#e8336d", strokeWidth: "3" })));
        }
        case 'starstickers':
            return (React.createElement("g", { transform: at(e + 14), fill: "#ffd23f", stroke: "#f2a812", strokeWidth: "1.5", strokeLinejoin: "round" },
                React.createElement("path", { d: "M62 -8 l3 6 6 1 -4.5 4 1 6 -5.5 -3 -5.5 3 1 -6 -4.5 -4 6 -1z" }),
                React.createElement("path", { d: "M138 -8 l3 6 6 1 -4.5 4 1 6 -5.5 -3 -5.5 3 1 -6 -4.5 -4 6 -1z" })));
        case 'pearls':
            return (React.createElement("g", { transform: at(n - 8) }, Array.from({ length: 11 }, (_, i) => {
                const a = Math.PI * (0.15 + (0.7 * i) / 10);
                return React.createElement("circle", { key: i, cx: 100 - 44 * Math.cos(a), cy: -4 + 20 * Math.sin(a), r: "5", fill: "#fffaf2", stroke: "#e6d9c6", strokeWidth: "1.5" });
            })));
        case 'medal':
            return (React.createElement("g", { transform: at(n - 10) },
                React.createElement("path", { d: "M78 -4 L96 26 L104 26 L122 -4 L110 -4 L100 14 L90 -4 Z", fill: "#3b6fe0" }),
                React.createElement("circle", { cx: "100", cy: "34", r: "13", fill: "#f7c948", stroke: "#e0a82e", strokeWidth: "3" }),
                React.createElement("path", { d: "M100 27 l2.5 5 5.5.8 -4 3.8 1 5.4 -5 -2.6 -5 2.6 1 -5.4 -4 -3.8 5.5 -.8z", fill: "#fff6c9" })));
        case 'tie':
            return (React.createElement("g", { transform: at(n - 6) },
                React.createElement("path", { d: "M92 0 h16 l-3 10 h-10 z", fill: "#2b3a9e" }),
                React.createElement("path", { d: "M95 10 h10 l6 30 l-11 10 l-11 -10 z", fill: "#3b4cc0" }),
                React.createElement("path", { d: "M97 18 l10 6 M95 30 l13 7", stroke: "#f2b53a", strokeWidth: "3" })));
        case 'book':
            return (React.createElement("g", { transform: `${hold} rotate(-12)` },
                React.createElement("rect", { x: "-18", y: "-24", width: "36", height: "44", rx: "4", fill: "#2f8f5b" }),
                React.createElement("rect", { x: "-14", y: "-20", width: "28", height: "36", rx: "2", fill: "#fffaf0" }),
                React.createElement("path", { d: "M-8 -10 h16 M-8 -2 h16 M-8 6 h10", stroke: "#8fbfa4", strokeWidth: "2.5", strokeLinecap: "round" }),
                React.createElement("path", { d: "M6 -24 v14 l4 -3 4 3 v-14", fill: "#e2403c" })));
        case 'balloon':
            return (React.createElement("g", { transform: hold },
                React.createElement("path", { d: "M0 0 Q-8 -30 6 -58", fill: "none", stroke: "#777", strokeWidth: "2" }),
                React.createElement("ellipse", { cx: "8", cy: "-82", rx: "20", ry: "24", fill: "#ff5b5b" }),
                React.createElement("path", { d: "M4 -58 l4 -6 l4 6 z", fill: "#e23e3e" }),
                React.createElement("ellipse", { cx: "0", cy: "-90", rx: "5", ry: "8", fill: "#fff", opacity: "0.5" })));
        case 'icecream':
            return (React.createElement("g", { transform: `${hold} rotate(10)` },
                React.createElement("path", { d: "M-12 -8 L0 26 L12 -8 Z", fill: "#e8b46a" }),
                React.createElement("path", { d: "M-8 0 l14 8 M-10 -6 l18 10", stroke: "#c98d3e", strokeWidth: "1.6" }),
                React.createElement("circle", { cx: "0", cy: "-14", r: "13", fill: "#ffc2d4" }),
                React.createElement("circle", { cx: "-6", cy: "-28", r: "10", fill: "#a6e3c8" }),
                React.createElement("circle", { cx: "6", cy: "-28", r: "10", fill: "#fff0b3" }),
                React.createElement("circle", { cx: "4", cy: "-40", r: "4", fill: "#e2403c" })));
        case 'wand':
            return (React.createElement("g", { transform: `${hold} rotate(20)` },
                React.createElement("rect", { x: "-3", y: "-40", width: "6", height: "56", rx: "3", fill: "#5b4bd8" }),
                React.createElement("path", { d: "M0 -62 l6 12 13 2 -9.5 9 2.3 13 -11.8 -6.2 -11.8 6.2 2.3 -13 -9.5 -9 13 -2z", fill: "#ffd95a", stroke: "#f2a812", strokeWidth: "2" })));
        case 'bouquet':
            return (React.createElement("g", { transform: hold },
                React.createElement("path", { d: "M-14 -8 L0 26 L14 -8 Z", fill: "#9ad0ff" }),
                React.createElement("path", { d: "M0 -6 v-16 M-8 -8 l-6 -14 M8 -8 l6 -14", stroke: "#5aa95a", strokeWidth: "3", strokeLinecap: "round" }),
                React.createElement("circle", { cx: "0", cy: "-26", r: "8", fill: "#ff8fb1" }),
                React.createElement("circle", { cx: "-14", cy: "-24", r: "7", fill: "#ffd166" }),
                React.createElement("circle", { cx: "14", cy: "-24", r: "7", fill: "#ff7aa2" }),
                React.createElement("circle", { cx: "0", cy: "-26", r: "3", fill: "#fff6c9" })));
        case 'flag':
            return (React.createElement("g", { transform: `${hold} rotate(8)` },
                React.createElement("rect", { x: "-2", y: "-60", width: "4", height: "74", rx: "2", fill: "#8a5a32" }),
                React.createElement("path", { d: "M2 -58 L40 -46 L2 -32 Z", fill: "#ffd23f" }),
                React.createElement("path", { d: "M14 -49 l2 4 4.5 .6 -3.3 3 .8 4.4 -4 -2.1 -4 2.1 .8 -4.4 -3.3 -3 4.5 -.6z", fill: "#e2403c" })));
        default:
            return null;
    }
}
// ---------- 衣服（身上） ----------
// 畫在標準身體框（中心 100,158、半徑 46×32）裡，再依各寵物體型縮放，並只畫在頭部以下。
const BODY_E = 'M54 158 a46 32 0 1 0 92 0 a46 32 0 1 0 -92 0 Z';
function Garment({ id, uid = 'g' }) {
    if (id !== 'dress' && id !== 'overalls') {
        return (React.createElement("g", null,
            React.createElement("defs", null,
                React.createElement("clipPath", { id: `ge-body-${uid}` },
                    React.createElement("path", { d: BODY_E }))),
            React.createElement("g", { clipPath: `url(#ge-body-${uid})` },
                React.createElement(GarmentArt, { id: id }))));
    }
    return React.createElement(GarmentArt, { id: id });
}
function GarmentArt({ id }) {
    switch (id) {
        case 'tshirt':
            return (React.createElement("g", null,
                React.createElement("path", { d: BODY_E, fill: "#4dabf7" }),
                React.createElement("path", { d: "M100 144 l3.5 7 7.7 1.1 -5.6 5.4 1.3 7.7 -6.9 -3.6 -6.9 3.6 1.3 -7.7 -5.6 -5.4 7.7 -1.1z", fill: "#fff3a6" }),
                React.createElement("path", { d: "M56 152 q-8 6 -6 16 M144 152 q8 6 6 16", stroke: "#3b8fd6", strokeWidth: "4", fill: "none", strokeLinecap: "round" })));
        case 'stripes':
            return (React.createElement("g", null,
                React.createElement("path", { d: BODY_E, fill: "#fff4e8" }),
                [134, 146, 158, 170, 182].map((y) => (React.createElement("rect", { key: y, x: "50", y: y, width: "100", height: "6", fill: "#e2553a", opacity: "0.85" })))));
        case 'hoodie':
            return (React.createElement("g", null,
                React.createElement("path", { d: BODY_E, fill: "#9775fa" }),
                React.createElement("path", { d: "M78 176 h44 v10 q-22 6 -44 0 z", fill: "#845ef7" }),
                React.createElement("path", { d: "M92 140 v18 M108 140 v18", stroke: "#fff", strokeWidth: "3", strokeLinecap: "round" }),
                React.createElement("circle", { cx: "92", cy: "160", r: "2.6", fill: "#fff" }),
                React.createElement("circle", { cx: "108", cy: "160", r: "2.6", fill: "#fff" })));
        case 'coat':
            return (React.createElement("g", null,
                React.createElement("path", { d: BODY_E, fill: "#c8955e" }),
                React.createElement("path", { d: "M100 128 L86 160 L100 192 L114 160 Z", fill: "#f4ead8" }),
                React.createElement("path", { d: "M100 128 L80 150 L92 168 Z M100 128 L120 150 L108 168 Z", fill: "#b07d48" }),
                React.createElement("path", { d: "M54 166 h92", stroke: "#8a5a32", strokeWidth: "6" }),
                React.createElement("rect", { x: "94", y: "161", width: "12", height: "10", rx: "2", fill: "none", stroke: "#e0b25a", strokeWidth: "3" }),
                React.createElement("circle", { cx: "80", cy: "176", r: "2.8", fill: "#6b4226" }),
                React.createElement("circle", { cx: "120", cy: "176", r: "2.8", fill: "#6b4226" })));
        case 'puffer':
            return (React.createElement("g", null,
                React.createElement("path", { d: BODY_E, fill: "#ff922b" }),
                [140, 152, 164, 176].map((y) => (React.createElement("path", { key: y, d: `M50 ${y} q50 8 100 0`, stroke: "#e8590c", strokeWidth: "3", fill: "none" }))),
                React.createElement("path", { d: "M100 126 v66", stroke: "#495057", strokeWidth: "3" }),
                React.createElement("rect", { x: "97", y: "146", width: "6", height: "8", rx: "1.5", fill: "#dee2e6" })));
        case 'raincoat':
            return (React.createElement("g", null,
                React.createElement("path", { d: BODY_E, fill: "#ffd43b" }),
                React.createElement("path", { d: "M100 126 v66", stroke: "#f08c00", strokeWidth: "3" }),
                [148, 164, 180].map((y) => (React.createElement("circle", { key: y, cx: "94", cy: y, r: "3.2", fill: "#f08c00" }))),
                React.createElement("path", { d: "M66 170 h14 M120 170 h14", stroke: "#f08c00", strokeWidth: "3", strokeLinecap: "round" })));
        case 'overalls':
            return (React.createElement("g", null,
                React.createElement("path", { d: "M54 164 a46 26 0 0 0 92 0 Z", fill: "#4c6ef5" }),
                React.createElement("path", { d: "M80 164 v-22 h40 v22", fill: "#4c6ef5" }),
                React.createElement("path", { d: "M80 144 L70 126 M120 144 L130 126", stroke: "#4c6ef5", strokeWidth: "7", strokeLinecap: "round" }),
                React.createElement("circle", { cx: "84", cy: "146", r: "3", fill: "#ffd43b" }),
                React.createElement("circle", { cx: "116", cy: "146", r: "3", fill: "#ffd43b" }),
                React.createElement("rect", { x: "92", y: "150", width: "16", height: "10", rx: "2", fill: "#364fc7" })));
        case 'yukata':
            return (React.createElement("g", null,
                React.createElement("path", { d: BODY_E, fill: "#3b5bdb" }),
                [[72, 150], [124, 146], [90, 182], [134, 176], [66, 176]].map(([x, y], i) => (React.createElement("circle", { key: i, cx: x, cy: y, r: "4", fill: "#fff", opacity: "0.8" }))),
                React.createElement("path", { d: "M80 128 L104 170 M120 128 L96 170", stroke: "#fff", strokeWidth: "5" }),
                React.createElement("rect", { x: "54", y: "164", width: "92", height: "12", fill: "#ff8787" }),
                React.createElement("path", { d: "M120 176 l10 14 l6 -4 z", fill: "#ff8787" })));
        case 'sailor':
            return (React.createElement("g", null,
                React.createElement("path", { d: BODY_E, fill: "#f8f9fa" }),
                React.createElement("path", { d: "M64 136 L100 166 L136 136 L136 128 L64 128 Z", fill: "#1c3a7a" }),
                React.createElement("path", { d: "M68 136 L100 162 L132 136", fill: "none", stroke: "#fff", strokeWidth: "2.5" }),
                React.createElement("path", { d: "M92 162 L100 172 L108 162 L104 180 L96 180 Z", fill: "#e03131" }),
                React.createElement("path", { d: "M54 182 h92", stroke: "#1c3a7a", strokeWidth: "6" })));
        case 'xmas':
            return (React.createElement("g", null,
                React.createElement("path", { d: BODY_E, fill: "#c92a2a" }),
                React.createElement("path", { d: "M54 146 h92 M54 178 h92", stroke: "#fff", strokeWidth: "5", strokeDasharray: "6 4" }),
                [76, 100, 124].map((x) => (React.createElement("path", { key: x, d: `M${x} 155 v14 M${x - 7} 162 h14 M${x - 5} 157 l10 10 M${x + 5} 157 l-10 10`, stroke: "#fff", strokeWidth: "2.2", strokeLinecap: "round" })))));
        case 'dress':
            return (React.createElement("g", null,
                React.createElement("path", { d: "M64 130 Q100 122 136 130 L140 150 L158 192 Q100 202 42 192 L60 150 Z", fill: "#ffa8c5" }),
                React.createElement("path", { d: "M84 128 Q100 140 116 128", fill: "none", stroke: "#fff", strokeWidth: "3.5", strokeLinecap: "round" }),
                React.createElement("path", { d: "M44 192 q7 8 14 0 q7 8 14 0 q7 8 14 0 q7 8 14 0 q7 8 14 0 q7 8 14 0 q7 8 14 0 q7 8 14 0", fill: "none", stroke: "#fff", strokeWidth: "4" }),
                React.createElement("rect", { x: "60", y: "150", width: "80", height: "8", rx: "4", fill: "#f06595" }),
                React.createElement("circle", { cx: "100", cy: "154", r: "6", fill: "#fff0f6" })));
        case 'labcoat':
            return (React.createElement("g", null,
                React.createElement("path", { d: BODY_E, fill: "#ffffff", stroke: "#dee2e6", strokeWidth: "2" }),
                React.createElement("path", { d: "M100 126 L88 156 L100 192 L112 156 Z", fill: "#74c0fc" }),
                React.createElement("path", { d: "M100 126 L84 148 L94 166 Z M100 126 L116 148 L106 166 Z", fill: "#f1f3f5", stroke: "#dee2e6", strokeWidth: "1.5" }),
                React.createElement("rect", { x: "116", y: "166", width: "16", height: "12", rx: "2", fill: "none", stroke: "#adb5bd", strokeWidth: "2" }),
                React.createElement("path", { d: "M120 162 v8 M126 162 v8", stroke: "#4dabf7", strokeWidth: "2.5", strokeLinecap: "round" })));
        default:
            return null;
    }
}
const PET_IMG = (id) => `app/pets/${id}.webp`;
let idSeq = 0;
/** 每個 SVG 用自己的 id，避免同一頁多隻寵物互相引用到別人的遮罩、濾鏡。 */
function useSvgId() {
    const id = React.useId ? React.useId() : `s${++idSeq}`;
    return id.replace(/[^a-zA-Z0-9_-]/g, '');
}
function Clothing({ id, pet, uid, clip = true }) {
    const gm = pet.garment ?? { x: 100, y: 126, angle: 0, w: 92, h: 64 };
    // 衣服原稿畫在中心 100,158、寬 92、高 64 的框；領口中心 (100,126) 對到每隻寵物的脖子，再依身體角度轉
    const g = (React.createElement("g", { transform: `translate(${gm.x} ${gm.y}) rotate(${gm.angle}) scale(${gm.w / 92} ${gm.h / 64}) translate(-100 -126)` },
        React.createElement(Garment, { id: id, uid: uid })));
    if (!clip)
        return g;
    const [jx, jy, ja] = pet.jaw ?? [100, 120, 0];
    const r = (ja * Math.PI) / 180;
    const dx = Math.cos(r);
    const dy = Math.sin(r);
    const nx = -dy;
    const ny = dx;
    const far = 400;
    const pts = [
        [jx - dx * far, jy - dy * far],
        [jx + dx * far, jy + dy * far],
        [jx + dx * far + nx * far, jy + dy * far + ny * far],
        [jx - dx * far + nx * far, jy - dy * far + ny * far],
    ]
        .map(([a, b]) => `${a.toFixed(1)},${b.toFixed(1)}`)
        .join(' ');
    return (React.createElement("g", null,
        React.createElement("defs", null,
            React.createElement("clipPath", { id: `clip-${uid}` },
                React.createElement("polygon", { points: pts }))),
        React.createElement("g", { clipPath: `url(#clip-${uid})`, mask: pet.img ? `url(#mask-${uid})` : undefined },
            React.createElement("g", { filter: `url(#ink-${uid})` }, g))));
}
const SLOT_ORDER = ['body', 'neck', 'face', 'head', 'hold'];
/** 讓服裝和寵物圖同一種畫風：粉彩、咖啡色手繪外框、略帶筆觸。 */
function InkDefs({ uid }) {
    return (React.createElement("defs", null,
        React.createElement("filter", { id: `ink-${uid}`, x: "-20%", y: "-20%", width: "140%", height: "140%", colorInterpolationFilters: "sRGB" },
            React.createElement("feTurbulence", { type: "fractalNoise", baseFrequency: "0.9", numOctaves: "2", seed: "3", result: "n" }),
            React.createElement("feDisplacementMap", { in: "SourceGraphic", in2: "n", scale: "2.2", xChannelSelector: "R", yChannelSelector: "G", result: "wob" }),
            React.createElement("feColorMatrix", { in: "wob", type: "matrix", values: "0.66 0.12 0.12 0 0.11  0.1 0.68 0.12 0 0.11  0.1 0.12 0.66 0 0.11  0 0 0 1 0", result: "soft" }),
            React.createElement("feMorphology", { in: "wob", operator: "dilate", radius: "1.6", result: "fat" }),
            React.createElement("feFlood", { floodColor: "#b98d6e", result: "ink" }),
            React.createElement("feComposite", { in: "ink", in2: "fat", operator: "in", result: "line" }),
            React.createElement("feDisplacementMap", { in: "line", in2: "n", scale: "2.6", xChannelSelector: "G", yChannelSelector: "R", result: "line2" }),
            React.createElement("feMerge", null,
                React.createElement("feMergeNode", { in: "line2" }),
                React.createElement("feMergeNode", { in: "soft" }))),
        React.createElement("filter", { id: `grain-${uid}`, x: "-15%", y: "-15%", width: "130%", height: "130%", colorInterpolationFilters: "sRGB" },
            React.createElement("feTurbulence", { type: "fractalNoise", baseFrequency: "0.8", numOctaves: "2", seed: "7", result: "n" }),
            React.createElement("feDisplacementMap", { in: "SourceGraphic", in2: "n", scale: "1.8", xChannelSelector: "R", yChannelSelector: "G", result: "wob" }),
            React.createElement("feTurbulence", { type: "fractalNoise", baseFrequency: "2.2", numOctaves: "1", seed: "11", result: "paper" }),
            React.createElement("feColorMatrix", { in: "paper", type: "matrix", values: "0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.9 -0.35", result: "speck" }),
            React.createElement("feComposite", { in: "speck", in2: "wob", operator: "in", result: "speckIn" }),
            React.createElement("feMerge", null,
                React.createElement("feMergeNode", { in: "wob" }),
                React.createElement("feMergeNode", { in: "speckIn" })))));
}
const BAND_NECK = new Set(['scarf', 'pearls']);
const PHONES = new Set(['headphones', 'earmuffs']);
/** 有厚度的頭帶：遠的一端細、近的一端粗，加上落在頭上的影子和一條亮邊，看起來是立體繞過頭頂。 */
function solidBand(segs, w0, w1, color) {
    const pts = [];
    segs.forEach(([a, c, b], k) => {
        for (let i = k ? 1 : 0; i <= 20; i++) {
            const u = i / 20;
            const x = (1 - u) * (1 - u) * a[0] + 2 * (1 - u) * u * c[0] + u * u * b[0];
            const y = (1 - u) * (1 - u) * a[1] + 2 * (1 - u) * u * c[1] + u * u * b[1];
            pts.push([x, y]);
        }
    });
    const n = pts.length;
    const side = (sign, scale = 1, dy = 0) => pts.map((p, i) => {
        const q = pts[Math.min(n - 1, i + 1)];
        const o = pts[Math.max(0, i - 1)];
        const dx = q[0] - o[0];
        const dyy = q[1] - o[1];
        const len = Math.hypot(dx, dyy) || 1;
        const w = (w0 + ((w1 - w0) * i) / (n - 1)) / 2;
        return [p[0] - (dyy / len) * w * sign * scale, p[1] + (dx / len) * w * sign * scale + dy];
    });
    const poly = (scale, dy = 0) => [...side(1, scale, dy), ...side(-1, scale, dy).reverse()].map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(' ');
    const shine = side(-1, 0.45).filter((_, i) => i > n * 0.35 && i < n * 0.9).map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(' ');
    return (React.createElement("g", null,
        React.createElement("polygon", { points: poly(1.15, 3.5), fill: "rgba(110,80,50,0.18)" }),
        React.createElement("polygon", { points: poly(1), fill: color, stroke: OL, strokeWidth: "2.4", strokeLinejoin: "round" }),
        React.createElement("polyline", { points: shine, fill: "none", stroke: "#fff", strokeWidth: "1.8", strokeLinecap: "round", opacity: "0.65" })));
}
/** 照寵物頭形畫的耳機、耳罩。part：band＝頭帶（畫在圖片後面），back＝看不到的那邊耳罩，front＝看得到的耳罩 */
function PhonesPart({ id, def, part, uid }) {
    const g = def.phones;
    const s = (g.s ?? 1) * (def.w ?? 1);
    const t = def.tilt ?? 0;
    const muff = id === 'earmuffs';
    // arc：用圓弧畫頭帶，頂點在 t 的高度，弧度比較圓順
    // k：用一條三次曲線畫整條頭帶，弧度最圓順
    const band = g.k
        ? `M${g.l[0]} ${g.l[1]} C${g.k[0][0]} ${g.k[0][1]} ${g.k[1][0]} ${g.k[1][1]} ${g.r[0]} ${g.r[1]}`
        : g.arc
            ? `M${g.l[0]} ${g.l[1]} A${(g.r[0] - g.l[0]) / 2} ${(g.l[1] + g.r[1]) / 2 - g.t[1]} 0 0 1 ${g.r[0]} ${g.r[1]}`
            : `M${g.l[0]} ${g.l[1]} Q${g.c1[0]} ${g.c1[1]} ${g.t[0]} ${g.t[1]} Q${g.c2[0]} ${g.c2[1]} ${g.r[0]} ${g.r[1]}`;
    const cup = ([x, y], key) => muff ? (React.createElement("g", { key: key, transform: `translate(${x} ${y}) rotate(${t}) scale(${s})` },
        [0, 45, 90, 135, 180, 225, 270, 315].map((a) => (React.createElement("circle", { key: a, cx: 12 * Math.cos((a * Math.PI) / 180), cy: 12 * Math.sin((a * Math.PI) / 180), r: "7", fill: "#fdeef3", stroke: OL, strokeWidth: 1.8 }))),
        React.createElement("circle", { cx: "0", cy: "0", r: "11", fill: "#fdeef3" }),
        React.createElement("circle", { cx: "0", cy: "0", r: "5", fill: "#f6c7d6" }))) : (React.createElement("g", { key: key, transform: `translate(${x} ${y}) rotate(${t}) scale(${s})` },
        React.createElement("rect", { x: "-12", y: "-17", width: "24", height: "34", rx: "11", fill: "#f6b0b0", stroke: OL, strokeWidth: "2.6" }),
        React.createElement("path", { d: "M-6 -9 v14", stroke: "#fff", strokeWidth: "2.4", strokeLinecap: "round", opacity: "0.7" })));
    const stroke = (d) => (React.createElement("g", null,
        React.createElement("path", { d: d, fill: "none", stroke: OL, strokeWidth: (muff ? 9 : 12) * s, strokeLinecap: "round" }),
        React.createElement("path", { d: d, fill: "none", stroke: muff ? '#f3c6d6' : '#9aa3c4', strokeWidth: (muff ? 5 : 7) * s, strokeLinecap: "round" })));
    // 臉朝左的寵物：遠的那半條頭帶和耳罩在頭後面，近的那半條頭帶繞過頭側、畫在前面
    // f：遠的那邊頭帶從頭的輪廓後面繞出來的位置；只畫在頭上（用輪廓遮罩），看起來就像接到另一邊
    const nearHalf = g.f
        ? `M${g.f[0]} ${g.f[1]} Q${(g.cf ?? g.c1)[0]} ${(g.cf ?? g.c1)[1]} ${g.t[0]} ${g.t[1]} Q${g.c2[0]} ${g.c2[1]} ${g.r[0]} ${g.r[1]}`
        : `M${g.t[0]} ${g.t[1]} Q${g.c2[0]} ${g.c2[1]} ${g.r[0]} ${g.r[1]}`;
    if (part === 'band' && g.front)
        return null;
    if (part === 'band')
        return stroke(band);
    // 看不到的那邊耳罩整個在頭後面，不用畫
    if (part === 'back')
        return null;
    const near = g.hideL
        ? g.f && uid
            ? React.createElement("g", { key: "nb", mask: `url(#sil-${uid})` }, solidBand([[g.f, g.cf ?? g.c1, g.t], [g.t, g.c2, g.r]], 4.2 * s, 9.5 * s, muff ? '#f3c6d6' : '#9aa3c4'))
            : uid
                ? (React.createElement("g", { key: "nb" },
                    React.createElement("clipPath", { id: `near-${uid}-${id}` },
                        React.createElement("rect", { x: g.t[0], y: -80, width: 300, height: 320 })),
                    React.createElement("g", { clipPath: `url(#near-${uid}-${id})` }, stroke(band))))
                : React.createElement("g", { key: "nb" }, stroke(nearHalf))
        : null;
    return React.createElement("g", null, [near, !g.hideL && g.front ? React.createElement("g", { key: "fb" }, stroke(band)) : null, g.hideL ? null : cup(g.l, 'l'), cup(g.r, 'r')]);
}
const ARM_COLOR = { glasses: '#5b3a29', sunglasses: '#1f2430', heartglasses: '#e8336d' };
/** 配件跟著每隻寵物的角度：頭上、臉上依頭的傾斜轉動；側面的小魚另外處理。 */
function WornOutfit({ id, def, uid }) {
    const slot = OUTFITS.find((o) => o.id === id)?.slot;
    const t = def.tilt ?? 0;
    const ex = def.ex ?? 100;
    const nx = def.nx ?? 100;
    if (def.profile) {
        if (id === 'earmuffs') {
            return (React.createElement("g", null,
                React.createElement("path", { d: `M${ex + 22} ${def.eye - 10} Q${ex + 14} ${def.eye - 62} ${ex + 64} ${def.eye - 56}`, fill: "none", stroke: OL, strokeWidth: "8", strokeLinecap: "round" }),
                React.createElement("path", { d: `M${ex + 22} ${def.eye - 10} Q${ex + 14} ${def.eye - 62} ${ex + 64} ${def.eye - 56}`, fill: "none", stroke: "#f3c6d6", strokeWidth: "4.5", strokeLinecap: "round" }),
                React.createElement("circle", { cx: ex + 23, cy: def.eye - 4, r: "13", fill: "#fdeef3", stroke: OL, strokeWidth: "2.4" }),
                React.createElement("circle", { cx: ex + 23, cy: def.eye - 4, r: "5", fill: "#f6c7d6" })));
        }
        if (id === 'headphones') {
            // 側面：只看到一邊的耳罩在眼睛後方，頭帶繞過頭頂往另一側
            return (React.createElement("g", null,
                React.createElement("path", { d: `M${ex + 22} ${def.eye - 10} Q${ex + 14} ${def.eye - 64} ${ex + 64} ${def.eye - 58}`, fill: "none", stroke: OL, strokeWidth: "11", strokeLinecap: "round" }),
                React.createElement("path", { d: `M${ex + 22} ${def.eye - 10} Q${ex + 14} ${def.eye - 64} ${ex + 64} ${def.eye - 58}`, fill: "none", stroke: "#9aa3c4", strokeWidth: "6.5", strokeLinecap: "round" }),
                React.createElement("rect", { x: ex + 12, y: def.eye - 20, width: "22", height: "32", rx: "10", fill: "#f6b0b0", stroke: OL, strokeWidth: "2.6" })));
        }
        if (slot === 'head') {
            return (React.createElement("g", { transform: `rotate(${t} ${def.hx ?? 100} ${def.top})` },
                React.createElement(Outfit, { id: id, pet: def })));
        }
        if (slot === 'face') {
            // 側面只看得到靠近的一邊：只留左邊鏡片對準眼睛，再補一支往後的鏡腳
            const fw = def.fw ?? def.w;
            const shifted = { ...def, ex: ex + 22 * fw };
            const arm = ARM_COLOR[id];
            return (React.createElement("g", { transform: `rotate(-8 ${ex} ${def.eye})` },
                React.createElement("defs", null,
                    React.createElement("clipPath", { id: `lens-${uid}` },
                        React.createElement("rect", { x: -60, y: def.eye - 60, width: ex + 22 * fw + 60, height: 120 }))),
                React.createElement("g", { clipPath: `url(#lens-${uid})` },
                    React.createElement(Outfit, { id: id, pet: shifted })),
                arm && React.createElement("path", { d: `M${ex + 15 * fw} ${def.eye - 3} L${ex + 44} ${def.eye - 6}`, stroke: arm, strokeWidth: "3.5", strokeLinecap: "round", fill: "none" })));
        }
        if (slot === 'neck') {
            // 脖子配件變成繞過鰓邊的直環，墜子順著水流往尾巴飄
            return (React.createElement("g", { transform: `rotate(-78 ${nx} ${def.neck})` },
                React.createElement(Outfit, { id: id, pet: BAND_NECK.has(id) ? def : { ...def, nw: (def.nw ?? def.w) * 0.9 } })));
        }
        return React.createElement(Outfit, { id: id, pet: def });
    }
    if (PHONES.has(id) && def.phones)
        return React.createElement(PhonesPart, { id: id, def: def, part: "front", uid: uid });
    if (slot === 'head' || slot === 'face') {
        return (React.createElement("g", { transform: `rotate(${t} ${ex} ${def.eye})` },
            React.createElement(Outfit, { id: id, pet: def })));
    }
    if (slot === 'neck') {
        return (React.createElement("g", { transform: `rotate(${t * 0.6} ${nx} ${def.neck})` },
            React.createElement(Outfit, { id: id, pet: def })));
    }
    return React.createElement(Outfit, { id: id, pet: def });
}
/** 畫一隻寵物，可穿戴服裝。size 為像素寬高。 */
export function PetArt({ pet, equipped, size = 160, bounce = false, label, }) {
    const uid = useSvgId();
    const def = PETS.find((p) => p.id === pet) ?? PETS[0];
    const [ix, iy, iw, ih] = def.img ?? [10, 10, 180, 180];
    const href = PET_IMG(def.id);
    const outfitIds = SLOT_ORDER.map((s) => equipped?.[s]).filter((x) => !!x);
    const img = React.createElement("image", { href: href, x: ix, y: iy, width: iw, height: ih, preserveAspectRatio: "none" });
    const has = (slot) => outfitIds.filter((id) => OUTFITS.find((o) => o.id === id)?.slot === slot);
    const layer = (ids) => ids.map((id) => (React.createElement("g", { key: id, filter: `url(#${STICKER_ITEMS.has(id) ? 'grain' : 'ink'}-${uid})` },
        React.createElement(WornOutfit, { id: id, def: def, uid: uid }))));
    const neck = canWear(def, 'neck') ? has('neck') : [];
    const hold = canWear(def, 'hold') ? has('hold') : [];
    const headIds = has('head');
    const limbs = def.limbs ?? [];
    const chin = def.chin ?? def.jaw ?? [100, 120, 0];
    const earItems = headIds.filter((id) => id === 'headphones' || id === 'earmuffs');
    return (React.createElement("svg", { className: bounce ? 'pet-art bounce' : 'pet-art', viewBox: "0 -40 200 240", width: size, height: size * 1.2, role: "img", "aria-label": label ?? def.name },
        React.createElement(InkDefs, { uid: uid }),
        React.createElement("defs", null,
            React.createElement("clipPath", { id: `over-${uid}` },
                def.headPoly ? (React.createElement("polygon", { points: def.headPoly.map((q) => q.join(',')).join(' ') })) : def.head ? (React.createElement("ellipse", { cx: def.head[0], cy: def.head[1], rx: def.head[2], ry: def.head[3], transform: `rotate(${def.head[4]} ${def.head[0]} ${def.head[1]})` })) : (React.createElement("polygon", { points: halfPlane(chin, -1) })),
                def.paws
                    ? def.paws.map((pp, i) => React.createElement("polygon", { key: i, points: pp.map((q) => q.join(',')).join(' ') }))
                    : limbs.map(([cx, cy, rx, ry], i) => React.createElement("ellipse", { key: i, cx: cx, cy: cy, rx: rx, ry: ry }))),
            React.createElement("mask", { id: `sil-${uid}`, style: { maskType: 'alpha' }, maskUnits: "userSpaceOnUse", x: "-40", y: "-60", width: "280", height: "280" }, img),
            (def.paws || def.grip) && (React.createElement("clipPath", { id: `grip-${uid}` }, def.paws ? (def.paws.map((pp, i) => React.createElement("polygon", { key: i, points: pp.map((q) => q.join(',')).join(' ') }))) : def.grip ? (React.createElement("ellipse", { cx: def.grip[0], cy: def.grip[1], rx: def.grip[2], ry: def.grip[3] })) : null)),
            def.ears && (React.createElement("clipPath", { id: `ears-${uid}` }, def.ears.map(([cx, cy, rx, ry], i) => (React.createElement("ellipse", { key: i, cx: cx, cy: cy, rx: rx, ry: ry })))))),
        React.createElement("ellipse", { cx: "100", cy: def.id === 'fish' ? 192 : 194, rx: "58", ry: "7", fill: "rgba(120,90,60,0.13)" }),
        def.phones &&
            earItems.map((id) => (React.createElement("g", { key: `pb-${id}`, filter: `url(#grain-${uid})` },
                React.createElement(PhonesPart, { id: id, def: def, part: "band" }),
                React.createElement(PhonesPart, { id: id, def: def, part: "back" })))),
        img,
        neck.length > 0 && (React.createElement(React.Fragment, null,
            React.createElement("g", { mask: `url(#sil-${uid})` }, layer(neck)),
            React.createElement("g", { clipPath: `url(#over-${uid})` }, img))),
        layer(has('face')),
        layer(headIds),
        earItems.length > 0 && def.ears && !def.phones && React.createElement("g", { clipPath: `url(#ears-${uid})` }, img),
        hold.length > 0 && (React.createElement(React.Fragment, null,
            layer(hold),
            (def.paws || def.grip) && React.createElement("g", { clipPath: `url(#grip-${uid})` }, img)))));
}
/** 一條直線（x, y, 角度）其中一側的大多邊形：side 1 是線的下方（法線方向），-1 是上方。 */
function halfPlane([x, y, deg], side) {
    const r = (deg * Math.PI) / 180;
    const dx = Math.cos(r);
    const dy = Math.sin(r);
    const nx = -dy * side;
    const ny = dx * side;
    const far = 500;
    return [
        [x - dx * far, y - dy * far],
        [x + dx * far, y + dy * far],
        [x + dx * far + nx * far, y + dy * far + ny * far],
        [x - dx * far + nx * far, y - dy * far + ny * far],
    ]
        .map(([a, b]) => `${a.toFixed(1)},${b.toFixed(1)}`)
        .join(' ');
}
/** 單獨畫一件服裝（商店縮圖用），各自取景放大。 */
const THUMB_VIEW = {
    bow: '84 -14 64 52',
    strawhat: '28 -66 144 144',
    gradcap: '40 -46 120 120',
    crown: '58 -50 84 84',
    wizard: '52 -70 96 96',
    flowers: '50 -43 100 100',
    beanie: '50 -60 100 100',
    headphones: '30 -88 136 136',
    glasses: '56 -44 88 88',
    sunglasses: '54 -44 92 92',
    scarf: '52 -27 96 96',
    bowtie: '76 -22 48 48',
    bell: '56 -33 88 88',
    santa: '50 -50 110 110',
    chef: '56 -60 88 88',
    party: '62 -66 84 84',
    sakura: '104 -12 48 48',
    heartglasses: '50 -40 100 100',
    starstickers: '46 -40 108 108',
    pearls: '50 -36 100 100',
    medal: '66 -18 68 68',
    tie: '70 -12 60 60',
    book: '-30 -32 60 60',
    balloon: '-10 -110 90 120',
    icecream: '-30 -50 64 80',
    wand: '-32 -70 64 96',
    bouquet: '-28 -38 56 68',
    flag: '-10 -66 60 82',
};
export function OutfitThumb({ id, size = 64 }) {
    const uid = useSvgId();
    if (OUTFITS.find((o) => o.id === id)?.slot === 'body') {
        return (React.createElement("svg", { viewBox: "44 116 112 90", width: size, height: size, "aria-hidden": "true" },
            React.createElement(InkDefs, { uid: uid }),
            React.createElement("g", { filter: `url(#ink-${uid})` },
                React.createElement(Clothing, { id: id, uid: uid, pet: { id: 'thumb', name: '', top: 0, eye: 0, neck: 0, w: 1, garment: { x: 100, y: 126, angle: 0, w: 92, h: 64 } }, clip: false }))));
    }
    const raw = { id: 'x', name: '', top: 0, eye: 0, neck: 0, w: 1 };
    const shift = { ...raw, neck: 8, eye: 4 };
    const neckShift = { scarf: 8, bell: 8, bowtie: 4, pearls: 8, medal: 10, tie: 6, knitscarf: 8, plaidscarf: 8, bandana: 6, furcollar: 6, silkscarf: 6 };
    const fake = id in neckShift ? { ...raw, neck: neckShift[id] } : id === 'headphones' || id === 'earmuffs' ? shift : id === 'sakura' ? { ...raw, top: -10 } : id === 'starstickers' ? { ...raw, eye: -14 } : { ...raw, hold: [0, 0] };
    return (React.createElement("svg", { viewBox: THUMB_VIEW[id] ?? STICKER_THUMB_VIEW[id] ?? '0 -60 200 200', width: size, height: size, "aria-hidden": "true" },
        React.createElement(InkDefs, { uid: uid }),
        React.createElement("g", { filter: `url(#${STICKER_ITEMS.has(id) ? 'grain' : 'ink'}-${uid})` },
            React.createElement(Outfit, { id: id, pet: fake }))));
}
// ---------- 寵物頁背景（可兌換） ----------
export const BACKGROUNDS = [
    { id: 'default', name: '暖陽漸層', free: true },
    { id: 'sakura', name: '櫻花公園' },
    { id: 'ocean', name: '海底世界' },
    { id: 'night', name: '星空夜晚' },
    { id: 'library', name: '溫馨圖書館' },
    { id: 'beach', name: '夏日海灘' },
    { id: 'snow', name: '雪地小屋' },
    { id: 'rainbow', name: '彩虹草原' },
    { id: 'classroom', name: '教室黑板' },
];
function rng(seed) {
    let x = seed;
    return () => {
        x = (x * 16807) % 2147483647;
        return x / 2147483647;
    };
}
function Scene({ id }) {
    const r = rng(id.length * 977 + 13);
    switch (id) {
        case 'sakura':
            return (React.createElement(React.Fragment, null,
                React.createElement("rect", { width: "400", height: "260", fill: "#ffe3ec" }),
                React.createElement("circle", { cx: "330", cy: "50", r: "26", fill: "#fff4c9" }),
                React.createElement("path", { d: "M0 200 Q120 170 240 196 T400 186 V260 H0Z", fill: "#a8dc9a" }),
                React.createElement("path", { d: "M0 222 Q160 204 400 224 V260 H0Z", fill: "#8ccf7c" }),
                React.createElement("rect", { x: "40", y: "90", width: "12", height: "120", fill: "#8a5a3c" }),
                React.createElement("circle", { cx: "46", cy: "80", r: "44", fill: "#ffb7cc" }),
                React.createElement("circle", { cx: "16", cy: "104", r: "28", fill: "#ffc8d7" }),
                React.createElement("circle", { cx: "80", cy: "102", r: "30", fill: "#ffa6c0" }),
                Array.from({ length: 22 }, (_, i) => (React.createElement("ellipse", { key: i, cx: r() * 400, cy: r() * 200, rx: "4", ry: "2.6", fill: "#ff9ab8", opacity: "0.8", transform: `rotate(${r() * 180} 0 0)` })))));
        case 'ocean':
            return (React.createElement(React.Fragment, null,
                React.createElement("defs", null,
                    React.createElement("linearGradient", { id: "bg-ocean", x1: "0", y1: "0", x2: "0", y2: "1" },
                        React.createElement("stop", { offset: "0", stopColor: "#5fd0f5" }),
                        React.createElement("stop", { offset: "1", stopColor: "#1c5fa8" }))),
                React.createElement("rect", { width: "400", height: "260", fill: "url(#bg-ocean)" }),
                React.createElement("path", { d: "M0 230 Q100 214 200 230 T400 226 V260 H0Z", fill: "#f2d79b" }),
                [30, 70, 330, 370].map((x, i) => (React.createElement("path", { key: x, d: `M${x} 236 q-12 -30 0 -60 q12 -30 0 -60`, fill: "none", stroke: i % 2 ? '#3fae6a' : '#5cc77e', strokeWidth: "8", strokeLinecap: "round" }))),
                Array.from({ length: 16 }, (_, i) => (React.createElement("circle", { key: i, cx: r() * 400, cy: r() * 200, r: 2 + r() * 6, fill: "none", stroke: "#e6fbff", strokeWidth: "2", opacity: "0.7" }))),
                React.createElement("path", { d: "M300 240 l8 -14 8 14 z M286 244 l6 -10 6 10z", fill: "#ff8a7a" })));
        case 'night':
            return (React.createElement(React.Fragment, null,
                React.createElement("rect", { width: "400", height: "260", fill: "#1d2353" }),
                React.createElement("circle", { cx: "320", cy: "56", r: "28", fill: "#fff3c4" }),
                React.createElement("circle", { cx: "332", cy: "48", r: "26", fill: "#1d2353" }),
                Array.from({ length: 40 }, (_, i) => (React.createElement("circle", { key: i, cx: r() * 400, cy: r() * 180, r: 0.8 + r() * 1.8, fill: "#fff", opacity: 0.5 + r() * 0.5 }))),
                React.createElement("path", { d: "M0 210 Q100 180 200 206 T400 196 V260 H0Z", fill: "#2b356f" }),
                React.createElement("path", { d: "M0 232 Q180 214 400 236 V260 H0Z", fill: "#232c5e" })));
        case 'library':
            return (React.createElement(React.Fragment, null,
                React.createElement("rect", { width: "400", height: "260", fill: "#f3e3c8" }),
                [0, 1, 2].map((row) => (React.createElement("g", { key: row },
                    React.createElement("rect", { x: "0", y: 30 + row * 62, width: "400", height: "8", fill: "#a8733f" }),
                    Array.from({ length: 26 }, (_, i) => {
                        const hgt = 30 + r() * 18;
                        const colors = ['#e2553a', '#2f62e6', '#2f8f5b', '#f2b53a', '#7b5bd6', '#c2337a'];
                        return React.createElement("rect", { key: i, x: 6 + i * 15.2, y: 30 + row * 62 - hgt, width: "12", height: hgt, rx: "2", fill: colors[Math.floor(r() * colors.length)], opacity: "0.85" });
                    })))),
                React.createElement("rect", { x: "0", y: "206", width: "400", height: "54", fill: "#c8945c" }),
                React.createElement("rect", { x: "0", y: "206", width: "400", height: "6", fill: "#a8733f" })));
        case 'beach':
            return (React.createElement(React.Fragment, null,
                React.createElement("rect", { width: "400", height: "260", fill: "#9fe0ff" }),
                React.createElement("circle", { cx: "70", cy: "56", r: "30", fill: "#ffd95a" }),
                React.createElement("path", { d: "M0 150 Q50 140 100 150 T200 150 T300 150 T400 150 V200 H0Z", fill: "#3aaee0" }),
                React.createElement("path", { d: "M0 170 Q50 160 100 170 T200 170 T300 170 T400 170", fill: "none", stroke: "#e6faff", strokeWidth: "4" }),
                React.createElement("path", { d: "M0 196 Q200 176 400 200 V260 H0Z", fill: "#f6dc9c" }),
                React.createElement("path", { d: "M330 196 q4 -60 -10 -110", fill: "none", stroke: "#8a5a3c", strokeWidth: "9", strokeLinecap: "round" }),
                React.createElement("path", { d: "M320 90 q-40 -10 -60 14 M320 90 q30 -24 60 -6 M320 90 q-10 -30 -40 -36 M320 90 q24 4 40 30", fill: "none", stroke: "#3fae6a", strokeWidth: "10", strokeLinecap: "round" })));
        case 'snow':
            return (React.createElement(React.Fragment, null,
                React.createElement("rect", { width: "400", height: "260", fill: "#cfe6f7" }),
                React.createElement("path", { d: "M0 190 Q100 150 220 186 T400 170 V260 H0Z", fill: "#fff" }),
                React.createElement("path", { d: "M0 226 Q200 206 400 230 V260 H0Z", fill: "#eef6fc" }),
                React.createElement("rect", { x: "300", y: "128", width: "64", height: "50", fill: "#c46a46" }),
                React.createElement("path", { d: "M292 132 L332 98 L372 132 Z", fill: "#fff" }),
                React.createElement("rect", { x: "324", y: "150", width: "16", height: "28", fill: "#6b3a24" }),
                React.createElement("rect", { x: "342", y: "140", width: "14", height: "12", fill: "#ffd775" }),
                Array.from({ length: 34 }, (_, i) => (React.createElement("circle", { key: i, cx: r() * 400, cy: r() * 220, r: 1.5 + r() * 2.5, fill: "#fff" })))));
        case 'rainbow':
            return (React.createElement(React.Fragment, null,
                React.createElement("rect", { width: "400", height: "260", fill: "#d6f1ff" }),
                ['#ff6b6b', '#ffa94d', '#ffd43b', '#69db7c', '#4dabf7', '#9775fa'].map((c, i) => (React.createElement("path", { key: c, d: `M${40 + i * 12} 220 A${160 - i * 12} ${160 - i * 12} 0 0 1 ${360 - i * 12} 220`, fill: "none", stroke: c, strokeWidth: "12", opacity: "0.8" }))),
                React.createElement("ellipse", { cx: "70", cy: "196", rx: "44", ry: "18", fill: "#fff" }),
                React.createElement("ellipse", { cx: "330", cy: "196", rx: "44", ry: "18", fill: "#fff" }),
                React.createElement("path", { d: "M0 204 Q200 184 400 206 V260 H0Z", fill: "#8ad17a" }),
                Array.from({ length: 18 }, (_, i) => (React.createElement("circle", { key: i, cx: r() * 400, cy: 214 + r() * 40, r: "3.5", fill: ['#ff8fb1', '#ffd166', '#fff'][i % 3] })))));
        case 'classroom':
            return (React.createElement(React.Fragment, null,
                React.createElement("rect", { width: "400", height: "260", fill: "#f4ecd9" }),
                React.createElement("rect", { x: "40", y: "26", width: "320", height: "140", rx: "6", fill: "#8a5a32" }),
                React.createElement("rect", { x: "50", y: "36", width: "300", height: "120", rx: "3", fill: "#2f5d4b" }),
                React.createElement("path", { d: "M76 70 q20 -14 40 0 t40 0 M76 100 h90 M210 66 l18 30 18 -30 M206 120 h60", fill: "none", stroke: "#e8f2ea", strokeWidth: "4", strokeLinecap: "round", opacity: "0.85" }),
                React.createElement("circle", { cx: "300", cy: "80", r: "16", fill: "none", stroke: "#ffd775", strokeWidth: "4", opacity: "0.85" }),
                React.createElement("rect", { x: "40", y: "166", width: "320", height: "8", rx: "3", fill: "#a8733f" }),
                React.createElement("rect", { x: "0", y: "206", width: "400", height: "54", fill: "#d9b48a" })));
        default:
            return (React.createElement(React.Fragment, null,
                React.createElement("defs", null,
                    React.createElement("linearGradient", { id: "bg-default", x1: "0", y1: "0", x2: "1", y2: "1" },
                        React.createElement("stop", { offset: "0", stopColor: "#ffe9c7" }),
                        React.createElement("stop", { offset: "1", stopColor: "#ffc9b8" }))),
                React.createElement("rect", { width: "400", height: "260", fill: "url(#bg-default)" }),
                React.createElement("circle", { cx: "320", cy: "60", r: "40", fill: "#fff6dc", opacity: "0.8" }),
                React.createElement("path", { d: "M0 212 Q200 190 400 214 V260 H0Z", fill: "#ffd9a8" })));
    }
}
/** 寵物頁背景圖（填滿容器）。 */
export function PetBackground({ id, className }) {
    return (React.createElement("svg", { className: className ?? 'pet-bg', viewBox: "0 0 400 260", preserveAspectRatio: "xMidYMax slice", "aria-hidden": "true" },
        React.createElement(Scene, { id: id })));
}
