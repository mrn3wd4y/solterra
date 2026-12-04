export const money = (n) => `$${Number(n).toFixed(2)}`;

export const SIZES = { '250g': 1, '1kg': 3.4 };
export const GRINDS = ['Nguyên hạt', 'Espresso', 'Pha phin / lọc', 'French press', 'Moka pot'];
export const SUB_DISCOUNT = 10;

export const ROAST_LEVEL = { 'Rang nhạt': 3, 'Rang vừa': 5, 'Rang đậm': 8, 'Thay đổi theo mùa': 4 };

export const GRIND_GUIDE = [
  ['Espresso', 'Xay mịn'], ['Aeropress', 'Xay mịn'], ['Phin Việt Nam', 'Xay vừa mịn'],
  ['Pour-over (V60)', 'Xay vừa'], ['Máy pha nhỏ giọt', 'Xay vừa'], ['Chemex', 'Xay vừa'],
  ['French press', 'Xay thô'], ['Cold brew', 'Xay thô'],
];

export const brewRecipes = [
  { method: 'Pour-over', spec: { 'Cà phê': '20g', 'Độ xay': 'Vừa', 'Nước': '300g', 'Tỉ lệ': '1:15', 'Thời gian': '2:30' } },
  { method: 'Espresso', spec: { 'Cà phê': '18 - 20g', 'Độ xay': 'Mịn', 'Chiết xuất': '36 - 40g', 'Tỉ lệ': '1:2', 'Thời gian': '25 - 30 giây' } },
  { method: 'French press', spec: { 'Cà phê': '35g', 'Độ xay': 'Thô', 'Nước': '500g', 'Tỉ lệ': '1:14', 'Thời gian': '4:00' } },
  { method: 'Phin', spec: { 'Cà phê': '20g', 'Độ xay': 'Vừa mịn', 'Nước': '100g', 'Tỉ lệ': '1:5', 'Thời gian': '4 - 5 phút' } },
];

export const SUB_PERKS = [
  'Luôn miễn phí vận chuyển',
  'Ưu tiên nhận khuyến mãi',
  'Cà phê dành riêng cho thành viên',
  'Tùy chỉnh tần suất giao',
  'Cập nhật gói dễ dàng qua SMS',
];

// Giá một đơn vị theo cỡ túi và gói đăng ký
export const unitPrice = (p, size = '250g', sub = null) => {
  const base = p.kind === 'merch' ? p.price : p.price * (SIZES[size] ?? 1);
  return Math.round(base * (1 - (sub ? sub.discount : 0) / 100) * 100) / 100;
};

export const products = [
  { id: 1, slug: 'daybreak-blend', best: true, kind: 'coffee', type: 'Blend', name: 'Daybreak', badge: '', roast: 'Rang vừa', notes: ['Ngọt', 'Cân bằng', 'Sô-cô-la'], price: 22, color: '#8a4b2f',
    desc: 'Loại cà phê dùng hằng ngày. Hỗn hợp cân bằng giữa hạt Brazil và Colombia, vị sô-cô-la sữa, caramel và hạnh nhân rang. Hợp với mọi cách pha.',
    profile: { 'Độ chua': 2, 'Vị ngọt': 4, 'Body': 3, 'Trái cây': 2 },
    origin: { 'Vùng': 'Brazil & Colombia', 'Độ cao': '1.000 - 1.700 m', 'Sơ chế': 'Washed & Natural', 'Giống': 'Bourbon, Caturra' } },
  { id: 2, slug: 'nightfall-blend', best: true, kind: 'coffee', type: 'Blend', name: 'Nightfall', badge: 'Phổ biến nhất', roast: 'Rang đậm', notes: ['Đậm đà', 'Sô-cô-la đen', 'Cherry'], price: 22, color: '#3b2a24',
    desc: 'Hỗn hợp sánh, đậm, độ chua thấp. Rang đậm hơn nhưng vẫn giữ vị ngọt của đường nâu và cherry chín.',
    profile: { 'Độ chua': 1, 'Vị ngọt': 3, 'Body': 5, 'Trái cây': 2 },
    origin: { 'Vùng': 'Sumatra & Guatemala', 'Độ cao': '1.200 - 1.600 m', 'Sơ chế': 'Washed', 'Giống': 'Typica, Catimor' } },
  { id: 3, slug: 'colombia-huila', kind: 'coffee', type: 'Đơn nguồn gốc', name: 'Colombia Huila', badge: 'Hàng mới', roast: 'Rang nhạt', notes: ['Táo đỏ', 'Đường mía', 'Vỏ cam'], price: 26, color: '#c4552f',
    desc: 'Trồng ở độ cao 1.800 m bởi hợp tác xã các nông hộ nhỏ. Vị mọng, sạch, hậu ngọt như đường mía.',
    profile: { 'Độ chua': 4, 'Vị ngọt': 4, 'Body': 2, 'Trái cây': 4 },
    origin: { 'Vùng': 'Huila, Colombia', 'Độ cao': '1.800 m', 'Sơ chế': 'Washed', 'Giống': 'Caturra, Castillo' } },
  { id: 4, slug: 'ethiopia-guji', best: true, kind: 'coffee', type: 'Đơn nguồn gốc', name: 'Ethiopia Guji', badge: 'Hàng mới', roast: 'Rang nhạt', notes: ['Đào', 'Hoa nhài', 'Bergamot'], price: 30, color: '#d08a2e',
    desc: 'Lô sơ chế khô với hương hoa và vị ngọt của trái cây hạt cứng. Số lượng phát hành ít.',
    profile: { 'Độ chua': 4, 'Vị ngọt': 3, 'Body': 2, 'Trái cây': 5 },
    origin: { 'Vùng': 'Guji, Ethiopia', 'Độ cao': '2.000 m', 'Sơ chế': 'Natural', 'Giống': 'Heirloom' } },
  { id: 5, slug: 'guatemala-antigua', kind: 'coffee', type: 'Đơn nguồn gốc', name: 'Guatemala Antigua', badge: 'Hàng mới', roast: 'Rang vừa', notes: ['Cacao', 'Mận', 'Vani'], price: 25, color: '#7fb3d0',
    desc: 'Đất núi lửa tạo nên body đầy đặn và độ chua nhẹ, tròn vị.',
    profile: { 'Độ chua': 3, 'Vị ngọt': 4, 'Body': 4, 'Trái cây': 3 },
    origin: { 'Vùng': 'Antigua, Guatemala', 'Độ cao': '1.600 m', 'Sơ chế': 'Washed', 'Giống': 'Bourbon' } },
  { id: 6, slug: 'kenya-nyeri', kind: 'coffee', type: 'Đơn nguồn gốc', name: 'Kenya Nyeri', badge: 'Hàng mới', roast: 'Rang nhạt', notes: ['Lý chua đen', 'Mận', 'Trà đen'], price: 29, color: '#d4604e',
    desc: 'Vị chua sáng, nhiều lớp hương như quả mọng. Dành cho người thích cà phê có cá tính.',
    profile: { 'Độ chua': 5, 'Vị ngọt': 3, 'Body': 3, 'Trái cây': 5 },
    origin: { 'Vùng': 'Nyeri, Kenya', 'Độ cao': '1.900 m', 'Sơ chế': 'Washed', 'Giống': 'SL28, SL34' } },
  { id: 7, slug: 'aster-blend', best: true, kind: 'coffee', type: 'Blend', name: 'Aster', badge: '', roast: 'Rang vừa', notes: ['Phức hợp', 'Mơ', 'Trà đen'], price: 22, color: '#2f6f6a',
    desc: 'Hỗn hợp nhiều tầng hương, sáng và phức tạp, phù hợp pha lọc buổi sáng.',
    profile: { 'Độ chua': 3, 'Vị ngọt': 3, 'Body': 3, 'Trái cây': 4 },
    origin: { 'Vùng': 'Ethiopia & Colombia', 'Độ cao': '1.600 - 2.000 m', 'Sơ chế': 'Washed & Natural', 'Giống': 'Heirloom, Caturra' } },
  { id: 8, slug: 'decaf-sugarcane', kind: 'coffee', type: 'Decaf', name: 'Decaf Sugarcane', badge: '', roast: 'Rang vừa', notes: ['Caramel', 'Nho đỏ', 'Hạnh nhân'], price: 24, color: '#5b6b3a',
    desc: 'Khử caffeine bằng ethyl acetate từ mía. Đủ hương vị mà không bồn chồn.',
    profile: { 'Độ chua': 2, 'Vị ngọt': 4, 'Body': 3, 'Trái cây': 3 },
    origin: { 'Vùng': 'Tolima, Colombia', 'Độ cao': '1.700 m', 'Sơ chế': 'Washed, khử caffeine EA', 'Giống': 'Caturra' } },
  { id: 9, slug: 'festive-blend', best: true, kind: 'coffee', type: 'Blend', name: 'Festive Blend', badge: 'Hàng mới', roast: 'Rang vừa', notes: ['Vỏ cam', 'Hạt dẻ ngào đường', 'Thông'], price: 25, color: '#2f4a3a',
    desc: 'Blend theo mùa lễ hội: vị cam tươi, hạt dẻ ngào đường ấm áp và chút hương thông.',
    profile: { 'Độ chua': 3, 'Vị ngọt': 4, 'Body': 3, 'Trái cây': 3 },
    origin: { 'Vùng': 'Ethiopia & Guatemala', 'Độ cao': '1.600 - 2.000 m', 'Sơ chế': 'Washed & Natural', 'Giống': 'Heirloom, Bourbon' } },

  { id: 201, slug: 'roasters-choice-single-origin', subOnly: true, kind: 'coffee', type: 'Đơn nguồn gốc', name: "Roaster's Choice Đơn nguồn gốc", badge: '', roast: 'Thay đổi theo mùa', notes: ['Mỗi lần một lô mới'], price: 26, color: '#c4552f',
    desc: 'Mỗi lần giao, đội rang chọn một lô đơn nguồn gốc ngon nhất đang có. Chỉ bán theo gói định kỳ.',
    profile: { 'Độ chua': 4, 'Vị ngọt': 4, 'Body': 3, 'Trái cây': 4 },
    origin: { 'Vùng': 'Thay đổi theo mùa', 'Độ cao': '1.500 - 2.200 m', 'Sơ chế': 'Đa dạng', 'Giống': 'Đa dạng' } },
  { id: 202, slug: 'roasters-choice-blend', subOnly: true, kind: 'coffee', type: 'Blend', name: "Roaster's Choice Blend", badge: '', roast: 'Rang vừa', notes: ['Luân phiên các blend'], price: 22, color: '#8a4b2f',
    desc: 'Luân phiên giữa các blend của Solterra để bạn thử trọn bộ. Chỉ bán theo gói định kỳ.',
    profile: { 'Độ chua': 3, 'Vị ngọt': 4, 'Body': 4, 'Trái cây': 3 },
    origin: { 'Vùng': 'Đa dạng', 'Độ cao': '1.000 - 2.000 m', 'Sơ chế': 'Đa dạng', 'Giống': 'Đa dạng' } },
  { id: 203, slug: 'daybreak-subscription', subOnly: true, kind: 'coffee', type: 'Blend', name: 'Daybreak định kỳ', badge: 'Phổ biến nhất', roast: 'Rang vừa', notes: ['Ngọt', 'Cân bằng', 'Sô-cô-la'], price: 22, color: '#8a4b2f',
    desc: 'Blend Daybreak giao tận nhà theo lịch của bạn, giảm 10% mỗi lần.',
    profile: { 'Độ chua': 2, 'Vị ngọt': 4, 'Body': 3, 'Trái cây': 2 },
    origin: { 'Vùng': 'Brazil & Colombia', 'Độ cao': '1.000 - 1.700 m', 'Sơ chế': 'Washed & Natural', 'Giống': 'Bourbon, Caturra' } },

  { id: 101, slug: 'ceramic-mug', kind: 'merch', shape: 'mug', name: 'Cốc sứ Solterra', badge: 'Mới', price: 18, color: '#b33a27', desc: 'Cốc sứ men mờ dung tích 300 ml, giữ nhiệt tốt và cầm vừa tay.' },
  { id: 102, slug: 'tote-bag', kind: 'merch', shape: 'tote', name: 'Túi tote canvas', badge: '', price: 20, color: '#d9cdb8', desc: 'Túi vải canvas dày, đựng vừa vài túi cà phê và dụng cụ pha.' },
  { id: 103, slug: 'pour-over-dripper', kind: 'merch', shape: 'dripper', name: 'Phễu pha pour-over', badge: 'Phổ biến nhất', price: 32, color: '#231f1e', desc: 'Phễu pha chậm bằng sứ, cho ly cà phê sạch và rõ hương vị.' },
  { id: 104, slug: 'logo-tee', kind: 'merch', shape: 'tee', name: 'Áo thun Solterra', badge: '', price: 28, color: '#6e655f', desc: 'Áo thun cotton, form rộng vừa, in logo nhỏ ở ngực.' },
  { id: 105, slug: 'travel-tumbler', kind: 'merch', shape: 'mug', name: 'Bình giữ nhiệt', badge: '', price: 40, color: '#2f6f6a', desc: 'Bình thép không gỉ hai lớp, giữ nóng 6 giờ, nắp chống tràn.' },
  { id: 106, slug: 'canvas-cap', kind: 'merch', shape: 'tee', name: 'Mũ lưỡi trai', badge: '', price: 30, color: '#b33a27', desc: 'Mũ cotton thêu logo Solterra, khóa điều chỉnh phía sau.' },
];

export const coffees = products.filter((p) => p.kind === 'coffee' && !p.subOnly);
export const subscriptionsList = products.filter((p) => p.subOnly);
export const merch = products.filter((p) => p.kind === 'merch');

export const menu = [
  { label: 'Cửa hàng', to: '/shop', children: [
    { label: 'Tất cả cà phê', to: '/shop' }, { label: 'Hàng mới', to: '/shop?c=new' }, { label: 'Blend', to: '/shop?c=blend' },
    { label: 'Đơn nguồn gốc', to: '/shop?c=single' }, { label: 'Bán chạy', to: '/shop?c=best' }, { label: 'Đồ Solterra', to: '/merch' },
  ] },
  { label: 'Địa điểm', to: '/locations' },
  { label: 'Đăng ký định kỳ', to: '/subscriptions', children: [
    { label: "Roaster's Choice", to: '/product/roasters-choice-single-origin' }, { label: 'Blend định kỳ', to: '/product/roasters-choice-blend' }, { label: 'Tất cả gói', to: '/subscriptions' },
  ] },
  { label: 'Câu chuyện', to: '/story' },
  { label: 'Trắc nghiệm', to: '/quiz' },
];
export const navLinks = menu.map(({ label, to }) => ({ label, to }));

export const announcements = [
  { text: '⭐ Hơn 6.000 đánh giá 5 sao ⭐', to: '/shop' },
  { text: 'Khám phá hàng mới về', to: '/shop?c=new' },
  { text: 'Miễn phí vận chuyển cho đơn từ $35', to: '/shop' },
  { text: 'Đặt trước, nhận tại quán', to: '/locations' },
];

export const plans = [
  { id: 'p1', name: 'Hằng tuần', desc: 'Một túi mới mỗi 7 ngày.', discount: 10 },
  { id: 'p2', name: 'Hai tuần một lần', desc: 'Nhịp được chọn nhiều nhất.', discount: 10 },
  { id: 'p3', name: 'Hằng tháng', desc: 'Phù hợp người uống ít.', discount: 10 },
];

export const stores = [
  { name: 'Solterra Roastery', address: '12 Harbor Street, TP. Hồ Chí Minh', hours: 'Hằng ngày 7:00 - 18:00', note: 'Xưởng rang, quầy thử vị và cửa hàng bán lẻ.' },
  { name: 'Solterra Riverside', address: '88 Riverside Avenue, TP. Hồ Chí Minh', hours: 'Hằng ngày 7:30 - 20:00', note: 'Quầy espresso và bánh ngọt.' },
  { name: 'Solterra Old Town', address: '5 Lantern Lane, Hà Nội', hours: 'Hằng ngày 7:00 - 19:00', note: 'Cà phê pha lọc và lớp học pha chế.' },
];

export const articles = [
  { slug: 'how-to-brew-pour-over', title: 'Cách pha pour-over ngon hơn', date: '12/03/2025', color: '#c4552f', excerpt: 'Bốn thay đổi nhỏ giúp ly cà phê ngon hơn: cân đo, xay mới, kiểm soát nhiệt độ nước và rót theo từng đợt.', body: ['Hãy bắt đầu với một chiếc cân. Tỉ lệ 1 gam cà phê cho 16 gam nước là điểm khởi đầu đáng tin cậy.', 'Xay ngay trước khi pha. Cà phê xay sẵn mất hương chỉ sau vài phút.', 'Dùng nước vừa sôi xong, khoảng 94°C. Rót một ít nước đầu để cà phê nở trong 30 giây, sau đó rót nốt trong hai hoặc ba lần.', 'Nếm và điều chỉnh. Nếu chua thì xay mịn hơn, nếu đắng thì xay thô hơn.'] },
  { slug: 'what-is-direct-trade', title: 'Direct trade với chúng tôi nghĩa là gì', date: '02/02/2025', color: '#2f6f6a', excerpt: 'Chúng tôi mua từ những nhà sản xuất mình quen biết, với mức giá cùng thống nhất, và công khai các con số.', body: ['Direct trade nghĩa là chúng tôi trực tiếp trao đổi với người trồng cà phê và thống nhất giá trước mùa thu hoạch.', 'Giá dựa trên chất lượng, không theo thị trường hàng hóa, và luôn cao hơn mức tối thiểu của Fair Trade.', 'Chúng tôi công bố số tiền nông dân nhận được trên từng trang sản phẩm để bạn biết tiền của mình đi đâu.'] },
  { slug: 'storing-coffee', title: 'Cách bảo quản cà phê tại nhà', date: '15/01/2025', color: '#6b3d5c', excerpt: 'Giữ kín, tránh sáng và ở nhiệt độ phòng. Chỉ cho vào ngăn đá nếu cần giữ nhiều tháng.', body: ['Oxy, ánh sáng, nhiệt và hơi ẩm đều làm cà phê nhanh xuống chất lượng. Hãy giữ hạt trong túi van một chiều gốc hoặc hũ kín không trong suốt.', 'Bảo quản ở nhiệt độ phòng, xa bếp. Tránh tủ lạnh vì có hơi ẩm và mùi thực phẩm.', 'Nên dùng hết túi trong vòng bốn tuần kể từ ngày rang để có hương vị tốt nhất.'] },
];
