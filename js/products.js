/**
 * Dữ liệu sản phẩm chính hãng thương hiệu Erina COSMETICS
 * Chủ sở hữu nhãn hiệu: Công ty TNHH Xuất Nhập Khẩu MK Beauty
 * Toàn bộ hình ảnh sản phẩm được lưu cục bộ trong thư mục assets/products/
 */

window.ERINA_PRODUCTS = [
  {
    id: 'erina-e4',
    code: 'Mã E4',
    name: 'Kem Đa Chức Năng Erina Cosmetics',
    shortName: 'Kem Đa Chức Năng E4',
    category: 'face',
    categoryLabel: 'Chăm sóc da mặt',
    featured: true,
    volume: '25g',
    price: '215.000 ₫',
    image: 'assets/products/erina-e4-da-chuc-nang.png',
    imageStyle: 'contain',
    tagline: 'Ngừa mụn nám · Dưỡng trắng da · Ngăn ngừa lão hóa toàn diện',
    summary:
      'Dòng kem dưỡng đa năng kinh điển chiết xuất trà xanh và thảo dược thiên nhiên, tích hợp dưỡng trắng, làm mờ thâm nám, ngăn ngừa mụn và cải thiện độ đàn hồi làn da.',
    ingredients: ['Chiết xuất trà xanh', 'Thảo dược thiên nhiên', 'Bột ngọc trai', 'Collagen & Vitamin E'],
    benefits: [
      'Hỗ trợ dưỡng trắng da tự nhiên, cải thiện vùng da xỉn màu và không đều màu.',
      'Góp phần làm mờ các vết thâm mụn, nám nhẹ, tàn nhang và đốm nâu trên da mặt.',
      'Cấp ẩm cân bằng, hỗ trợ se khít lỗ chân lông và ngăn ngừa dấu hiệu lão hóa sớm.',
      'Chất kem mịn nhẹ, thẩm thấu nhanh, không gây bí bách hay nặng mặt khi sử dụng hằng ngày.'
    ],
    usage:
      'Làm sạch da mặt và lau khô nhẹ nhàng. Lấy một lượng kem vừa đủ chấm đều 5 điểm trên khuôn mặt rồi massage nhẹ nhàng theo chiều nâng cơ. Sử dụng đều đặn 1–2 lần mỗi ngày vào buổi sáng và tối.',
    origin: 'Công nghệ dây chuyền Thái Lan · Phân phối bởi Công ty TNHH XNK MK Beauty'
  },
  {
    id: 'erina-vip-multi',
    code: 'Dòng VIP',
    name: 'Bộ Kem Đa Chức Năng Cao Cấp VIP Erina',
    shortName: 'Kem Đa Chức Năng VIP 35g',
    category: 'vip',
    categoryLabel: 'Dòng VIP Cao cấp',
    featured: true,
    volume: '35g + Serum tinh chất',
    price: '360.000 ₫',
    image: 'assets/products/erina-vip-da-chuc-nang.png',
    imageStyle: 'contain',
    tagline: 'Bộ đôi hũ kem 35g kèm lọ serum đậm đặc nuôi dưỡng chuyên sâu',
    summary:
      'Phiên bản cao cấp kết hợp hũ kem đa chức năng 35g thiết kế tinh xảo cùng lọ tinh chất serum đi kèm, tối ưu khả năng phục hồi, làm sáng và tái tạo bề mặt da.',
    ingredients: ['Tinh chất trà xanh cô đặc', 'Collagen thủy phân', 'Sữa ong chúa', 'Vitamin A, E, B3'],
    benefits: [
      'Tăng cường khả năng thẩm thấu dưỡng chất nhờ sự kết hợp giữa serum tinh chất và kem dưỡng.',
      'Hỗ trợ dưỡng trắng mịn chuyên sâu, cải thiện sắc tố sạm màu và dấu hiệu mệt mỏi trên da.',
      'Bổ sung độ ẩm bền vững giúp da căng bóng, đàn hồi và hạn chế hình thành nếp nhăn mảnh.',
      'Thiết kế hộp xanh Sapphire sang trọng, thích hợp sử dụng chăm sóc chuyên sâu hoặc làm quà tặng.'
    ],
    usage:
      'Sau bước làm sạch, thoa 2–3 giọt tinh chất từ lọ serum đi kèm và vỗ nhẹ cho thẩm thấu. Tiếp theo thoa một lớp mỏng Kem Đa Chức Năng VIP lên toàn mặt và cổ. Duy trì sáng – tối mỗi ngày.',
    origin: 'Phiên bản Cao cấp Erina Cosmetics · Công ty TNHH XNK MK Beauty'
  },
  {
    id: 'erina-e16',
    code: 'Mã E16',
    name: 'Kem Dưỡng Trắng Da, Se Khít Lỗ Chân Lông & Chống Nắng Erina',
    shortName: 'Kem Dưỡng Trắng & Chống Nắng E16',
    category: 'face',
    categoryLabel: 'Chăm sóc da mặt',
    featured: true,
    volume: '25g',
    price: '210.000 ₫',
    image: 'assets/products/erina-e16-duong-trang-chong-nang.png',
    imageStyle: 'contain',
    tagline: 'Dưỡng sáng mịn · Thu nhỏ lỗ chân lông · Màng bảo vệ chống nắng',
    summary:
      'Giải pháp dưỡng da ban ngày lý tưởng từ trà xanh và thảo dược giúp nâng tông rạng rỡ tự nhiên, hỗ trợ se khít lỗ chân lông và bảo vệ da trước tác hại tia UV.',
    ingredients: ['Trà xanh tự nhiên', 'Chiết xuất thảo dược', 'Màng lọc chống nắng UVA/UVB', 'Glycerin dưỡng ẩm'],
    benefits: [
      'Dưỡng da trắng hồng rạng rỡ, hỗ trợ nâng tông nhẹ nhàng thay thế lớp lót trang điểm tự nhiên.',
      'Cân bằng lượng dầu thừa, hỗ trợ se khít lỗ chân lông giúp bề mặt da mịn màng hơn.',
      'Tích hợp màng bảo vệ giúp hạn chế tác động của ánh nắng mặt trời và khói bụi môi trường.',
      'Kết cấu mỏng thoáng, không gây bết dính, phù hợp với khí hậu nhiệt đới Việt Nam.'
    ],
    usage:
      'Thoa đều một lớp kem mỏng lên vùng da mặt và cổ sau bước làm sạch vào buổi sáng, trước khi ra nắng khoảng 15–20 phút. Có thể thoa dặm lại nhẹ nhàng vào đầu giờ chiều khi cần.',
    origin: 'Công nghệ dây chuyền Thái Lan · Phân phối bởi Công ty TNHH XNK MK Beauty'
  },
  {
    id: 'erina-e15',
    code: 'Mã E15',
    name: 'Kem Nám Dưỡng Trắng Da Mặt (Tàn Nhang · Đồi Mồi) Erina',
    shortName: 'Kem Nám Tàn Nhang Đồi Mồi E15',
    category: 'face',
    categoryLabel: 'Chăm sóc da mặt',
    featured: false,
    volume: '18g',
    price: '195.000 ₫',
    image: 'assets/products/erina-e15-kem-nam-tan-nhang.png',
    imageStyle: 'contain',
    tagline: 'Chuyên biệt cho làn da nám sạm, tàn nhang và đốm nâu lão hóa',
    summary:
      'Công thức chuyên sâu từ chiết xuất trà xanh và thảo dược giúp làm mờ dần các vùng nám mảng, tàn nhang, đồi mồi, đồng thời nuôi dưỡng nền da sáng đều màu.',
    ingredients: ['Chiết xuất trà xanh', 'Thảo dược dưỡng sáng', 'Hoạt chất giảm sạm nám', 'Vitamin E dưỡng ẩm'],
    benefits: [
      'Tác động dịu nhẹ lên các vùng da sạm màu, hỗ trợ làm mờ nám, tàn nhang và đốm đồi mồi.',
      'Ức chế quá trình hình thành sắc tố tối màu mới, giúp tổng thể làn da đều màu và tươi sáng.',
      'Bổ sung dưỡng chất phục hồi hàng rào ẩm, giúp làn da sau tuổi 25 duy trì sự mềm mượt.',
      'Lành tính cho làn da châu Á, không gây cảm giác châm chích hay khô căng.'
    ],
    usage:
      'Sau khi rửa mặt sạch và cân bằng da, thoa một lớp mỏng kem lên toàn mặt, tập trung massage nhẹ nhàng tại các vùng da có vết nám, tàn nhang hoặc đốm nâu. Dùng đều đặn mỗi tối (và sáng kèm chống nắng).',
    origin: 'Công nghệ dây chuyền Thái Lan · Phân phối bởi Công ty TNHH XNK MK Beauty'
  },
  {
    id: 'erina-vip-nam',
    code: 'Dòng VIP',
    name: 'Bộ Kem Nám · Tàn Nhang · Đồi Mồi Cao Cấp VIP Erina',
    shortName: 'Kem Nám VIP Ruby 35g',
    category: 'vip',
    categoryLabel: 'Dòng VIP Cao cấp',
    featured: true,
    volume: '35g + Serum tinh chất',
    price: '375.000 ₫',
    image: 'assets/products/erina-vip-kem-nam-35g.png',
    imageStyle: 'contain',
    tagline: 'Liệu pháp dưỡng sáng chuyên sâu cho nám lâu năm & lão hóa',
    summary:
      'Bộ đôi hũ Ruby 35g cùng tinh chất thảo dược đậm đặc kết hợp trà xanh, ngọc trai đen và collagen giúp cải thiện nám lâu năm, đồi mồi và phục hồi độ căng mịn làn da.',
    ingredients: ['Trà xanh & Thảo dược quý', 'Tinh chất ngọc trai đen', 'Collagen dưỡng đàn hồi', 'Serum cô đặc đi kèm'],
    benefits: [
      'Tăng cường dưỡng chất chuyên sâu hỗ trợ làm mờ các vết nám lâu năm, tàn nhang và đồi mồi.',
      'Lọ serum đi kèm giúp mở đường thẩm thấu, nuôi dưỡng tế bào da mới sáng khỏe từ bên trong.',
      'Bổ sung collagen hỗ trợ giảm chảy xệ, làm mịn các rãnh nhăn nhỏ do tuổi tác.',
      'Phù hợp cho làn da cần phục hồi sắc tố chuyên biệt và chăm sóc chống lão hóa cao cấp.'
    ],
    usage:
      'Làm sạch da kỹ lưỡng. Thoa 2–3 giọt serum tinh chất đi kèm lên vùng da sạm nám, vỗ nhẹ đến khi thấm hoàn toàn rồi khóa ẩm bằng Kem Nám VIP Erina. Khuyến nghị dùng đều đặn mỗi buổi tối.',
    origin: 'Phiên bản Cao cấp Erina Cosmetics · Công ty TNHH XNK MK Beauty'
  },
  {
    id: 'erina-e9',
    code: 'Mã E9',
    name: 'Serum Thảo Dược Mụn & Làm Mờ Vết Thâm Erina',
    shortName: 'Serum Thảo Dược Mụn Thâm E9',
    category: 'serum',
    categoryLabel: 'Tinh chất & Làm sạch',
    featured: true,
    volume: '8ml · 100% Natural',
    price: '165.000 ₫',
    image: 'assets/products/erina-e9-serum-thao-duoc.png',
    imageStyle: 'contain',
    tagline: 'Tinh chất thảo mộc cô đặc làm dịu nốt mụn & mờ thâm nhanh chóng',
    summary:
      'Tinh chất thảo dược thiên nhiên dạng lỏng siêu thẩm thấu chiết xuất trà xanh giúp làm dịu vùng da mụn, hỗ trợ gom cồi mụn, giảm thâm sau mụn và se khít lỗ chân lông.',
    ingredients: ['Chiết xuất trà xanh 100%', 'Tinh dầu thảo dược kháng khuẩn', 'Dưỡng chất phục hồi da', 'Nước tinh khiết & Glycerin'],
    benefits: [
      'Thẩm thấu nhanh vào tầng biểu bì giúp làm dịu cảm giác sưng đỏ tại các nốt mụn.',
      'Hỗ trợ giảm mụn li ti, mụn đầu đen và ngăn ngừa vết thâm tối màu hình thành sau mụn.',
      'Cân bằng bã nhờn, giúp lỗ chân lông thông thoáng và bề mặt da sạch mịn hơn.',
      'Thiết kế đầu nhỏ giọt tiện lợi, giữ trọn độ tinh khiết và dễ dàng định lượng mỗi lần dùng.'
    ],
    usage:
      'Sau khi rửa mặt sạch và lau khô, lấy 2–3 giọt serum chấm trực tiếp lên vùng da mụn hoặc vết thâm (hoặc thoa đều lớp mỏng toàn mặt). Massage nhẹ 1 phút cho tinh chất thấm sâu. Dùng 2 lần/ngày sáng và tối.',
    origin: '100% Chiết xuất thảo dược thiên nhiên · Công ty TNHH XNK MK Beauty'
  },
  {
    id: 'erina-e19',
    code: 'Mã E19',
    name: 'Kem Kỳ Tế Bào Chết 3 Trong 1 Erina (Scrub · Cleanser · Mask)',
    shortName: 'Kem Kỳ Tế Bào Chết 3-in-1 E19',
    category: 'serum',
    categoryLabel: 'Tinh chất & Làm sạch',
    featured: false,
    volume: '100ml · Mọi loại da',
    price: '145.000 ₫',
    image: 'assets/products/erina-e19-tay-te-bao-chet.jpg',
    imageStyle: 'cover-clean',
    tagline: 'Làm sạch tế bào chết · Thông thoáng lỗ chân lông · Loại bỏ da sạm màu',
    summary:
      'Công thức 3 trong 1 dịu nhẹ từ bột ngọc trai, trà xanh và chiết xuất lô hội giúp lấy đi lớp sừng già cỗi, làm sạch sâu lỗ chân lông mà không gây tổn thương da.',
    ingredients: ['Bột ngọc trai mịn', 'Tinh chất trà xanh', 'Chiết xuất lô hội (Aloe Ferox)', 'Chất xơ thiên nhiên & Glycerin'],
    benefits: [
      'Tích hợp 3 công năng: Tẩy tế bào chết (Scrub), Làm sạch sâu (Cleanser) và Mặt nạ dưỡng sáng (Mask).',
      'Nhẹ nhàng cuốn trôi lớp da chết sần sùi, bã nhờn và bụi mịn tích tụ trong lỗ chân lông.',
      'Giúp bề mặt da thông thoáng, sáng mịn ngay sau khi rửa và tăng khả năng hấp thụ kem dưỡng.',
      'Công thức êm dịu với chiết xuất lô hội, phù hợp cho mọi loại da sử dụng định kỳ.'
    ],
    usage:
      'Làm ẩm nhẹ vùng da mặt hoặc cơ thể. Lấy một lượng kem vừa đủ thoa đều và massage xoay tròn nhẹ nhàng 1–2 phút để lớp tế bào chết bong ra, sau đó rửa sạch lại bằng nước mát. Sử dụng 2 lần/tuần.',
    origin: '100% Natural Formula · Phân phối bởi Công ty TNHH XNK MK Beauty'
  },
  {
    id: 'erina-e14',
    code: 'Mã E14',
    name: 'Kem Tắm Trắng Trà Xanh Thảo Dược Erina',
    shortName: 'Tắm Trắng Trà Xanh Thảo Dược E14',
    category: 'body',
    categoryLabel: 'Chăm sóc cơ thể',
    featured: true,
    volume: 'Chai 350ml + Bộ gói ủ',
    price: '285.000 ₫',
    image: 'assets/products/erina-e14-tam-trang-tra-xanh.png',
    imageStyle: 'contain',
    tagline: 'Green Tea & Herbal Whitening Bath Cream · Dưỡng sáng toàn thân chuẩn spa',
    summary:
      'Bộ sản phẩm tắm trắng toàn thân chiết xuất trà xanh và thảo dược thiên nhiên giúp thanh lọc lớp sừng sạm màu, nuôi dưỡng làn da toàn thân trắng mịn tự nhiên tại nhà.',
    ingredients: ['Trà xanh tươi giàu EGCG', 'Hỗn hợp thảo dược thiên nhiên', 'Collagen & Vitamin C, E', 'Tinh chất dưỡng ẩm sâu'],
    benefits: [
      'Làm sạch sâu bụi bẩn, loại bỏ lớp da xỉn màu giúp da toàn thân bật tông sáng mịn dịu nhẹ.',
      'Không gây châm chích, không làm vàng lông và không tạo cảm giác khô rát sau khi tắm.',
      'Bổ sung độ ẩm và chất chống oxy hóa từ trà xanh giúp làn da mềm mại, đàn hồi tự nhiên.',
      'Bộ sản phẩm gồm chai dung dịch 350ml tiện lợi cùng các gói ủ dưỡng chuyên biệt chuẩn spa.'
    ],
    usage:
      'Làm ướt cơ thể, lấy lượng kem tắm trắng vừa đủ thoa đều lên toàn thân và massage thư giãn trong 10–15 phút để dưỡng chất trà xanh thẩm thấu. Tắm sạch lại với nước và kết hợp kem dưỡng body để đạt hiệu quả tối ưu.',
    origin: 'Công nghệ dây chuyền Thái Lan · Phân phối bởi Công ty TNHH XNK MK Beauty'
  },
  {
    id: 'erina-e31',
    code: 'Mã E31',
    name: 'Kem Massage Săn Chắc Vùng Bụng Cream Slim Erina',
    shortName: 'Kem Massage Săn Chắc Cream Slim E31',
    category: 'body',
    categoryLabel: 'Chăm sóc cơ thể',
    featured: false,
    volume: '150ml · 100% Thảo dược',
    price: '230.000 ₫',
    image: 'assets/products/erina-e31-kem-massage-slim.jpg',
    imageStyle: 'cover-clean',
    tagline: 'Hỗ trợ săn chắc vùng bụng, đùi, bắp tay · Cải thiện độ đàn hồi da',
    summary:
      'Kem massage chiết xuất 100% thảo dược thiên nhiên (cao gừng, quế và tinh dầu dưỡng ẩm) mang lại cảm giác ấm dịu, hỗ trợ làm săn chắc và hạn chế chảy xệ vùng da bụng.',
    ingredients: ['Chiết xuất cao gừng & quế', 'Tinh dầu dừa tự nhiên', 'Thảo dược làm săn da', 'Vitamin E dưỡng mềm da'],
    benefits: [
      'Hỗ trợ làm săn chắc vùng da bụng, eo, đùi và bắp tay khi kết hợp thao tác massage đều đặn.',
      'Tạo cảm giác ấm nhẹ dễ chịu, hỗ trợ tăng cường tuần hoàn và cải thiện độ đàn hồi cho da.',
      'Dưỡng ẩm bề mặt giúp vùng da chăm sóc luôn mịn màng, hạn chế tình trạng da chùng nhão.',
      'Chất kem mịn dễ tán, không nhờn rít quần áo, phù hợp kết hợp tập luyện hằng ngày.'
    ],
    usage:
      'Lấy lượng kem vừa đủ thoa lên vùng bụng, eo hoặc đùi. Massage theo chuyển động tròn và chiều hướng lên trong 5–10 phút cho kem thẩm thấu hoàn toàn. Dùng 1–2 lần/ngày sau khi tắm hoặc trước khi vận động.',
    origin: '100% Thảo dược thiên nhiên · Công ty TNHH XNK MK Beauty'
  },
  {
    id: 'erina-cherry',
    code: 'Cherry 800ml',
    name: 'Sữa Tắm Trắng Da Tinh Chất Cherry Erina',
    shortName: 'Sữa Tắm Cherry Erina 800ml',
    category: 'body',
    categoryLabel: 'Chăm sóc cơ thể',
    featured: false,
    volume: '800ml · Chai vòi nhấn',
    price: '190.000 ₫',
    image: 'assets/products/erina-cherry-sua-tam.jpg',
    imageStyle: 'cover-photo',
    tagline: 'Hương trái Cherry ngọt dịu · Sạch sâu, dưỡng ẩm và lưu hương dài lâu',
    summary:
      'Sữa tắm dung tích lớn 800ml giàu chiết xuất trái Cherry tươi và Vitamin C tự nhiên giúp làm sạch dịu nhẹ, dưỡng da toàn thân mềm mịn sáng hồng cùng hương thơm quyến rũ.',
    ingredients: ['Chiết xuất trái Cherry tự nhiên', 'Vitamin C & AHA dịu nhẹ', 'Dưỡng chất sữa dưỡng ẩm', 'Hương hoa anh đào & trái cây'],
    benefits: [
      'Tạo bọt mịn êm ái giúp làm sạch mồ hôi và bụi bẩn sau ngày dài mà không gây khô da.',
      'Chiết xuất Cherry giàu Vitamin C hỗ trợ dưỡng sáng và duy trì sắc da tươi tắn tự nhiên.',
      'Cấp ẩm cân bằng giúp làn da mềm mượt, lưu giữ hương thơm ngọt ngào thư giãn nhiều giờ.',
      'Dung tích gia đình 800ml với vòi nhấn chắc chắn, tiết kiệm và tiện lợi sử dụng mỗi ngày.'
    ],
    usage:
      'Làm ướt toàn thân, nhấn 1–2 lần sữa tắm ra bông tắm hoặc lòng bàn tay, tạo bọt mịn rồi massage nhẹ nhàng khắp cơ thể. Tắm sạch lại với nước. Phù hợp sử dụng hằng ngày cho mọi loại da.',
    origin: 'Chính hãng Erina Cosmetics · Công ty TNHH XNK MK Beauty'
  }
];
