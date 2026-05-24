export interface KeynoteSlide {
  id: string;
  type: 'title' | 'content';
  vn: string;
  en: string;
  durationMs: number;
}

export interface KeynoteSpeech {
  id: string;
  speaker: { vn: string; en: string };
  slides: KeynoteSlide[];
}

export const le_son_phong_keynote: KeynoteSpeech = {
  id: 'le-son-phong-opening-2026',
  speaker: {
    vn: 'Ông Lê Sơn Phong — Phó Giám đốc Sở Khoa học & Công nghệ TP. Đà Nẵng',
    en: 'Mr. Le Son Phong — Vice Director, Da Nang City\'s Department of Science & Technology',
  },
  slides: [
    {
      id: 'title',
      type: 'title',
      vn: 'BÀI PHÁT BIỂU KHAI MẠC\nHỘI NGHỊ NHÀ PHÁT TRIỂN WEB3 NĂM 2026',
      en: 'OPENING REMARKS\nWEB3 BUILDERS\' SUMMIT 2026',
      durationMs: 6000,
    },
    {
      id: 's01',
      type: 'content',
      vn: 'Xin trân trọng kính chào quý vị đại biểu,',
      en: 'Good morning, Distinguished delegates,',
      durationMs: 5000,
    },
    {
      id: 's02',
      type: 'content',
      vn: 'Lời đầu tiên, thay mặt lãnh đạo Thành phố Đà Nẵng, tôi xin gửi lời chào thân ái và lời chúc sức khoẻ đến Ban Tổ chức, các đối tác chiến lược, đối tác truyền thông, các quỹ đầu tư và dự án trong nước và quốc tế đã đồng hành cùng Hội nghị Nhà phát triển Web3 2026.',
      en: 'First and foremost, on behalf of the leadership of Da Nang City, I would like to extend my warm greetings and best wishes for good health to the Organizing Committee, the strategic partners, media partners, investment funds, and the domestic and international projects that have accompanied the Web3 Builders\' Summit 2026.',
      durationMs: 18000,
    },
    {
      id: 's03',
      type: 'content',
      vn: 'Chúng tôi vui mừng được chào đón tất cả quý vị đến tham dự sự kiện, cũng như kết nối và làm việc tại thành phố Đà Nẵng ngày hôm nay.',
      en: 'We are delighted to welcome all of you to attend this event, as well as to connect and work in Da Nang City today.',
      durationMs: 8000,
    },
    {
      id: 's04',
      type: 'content',
      vn: 'Chúng tôi cũng xin chân thành cảm ơn Ban Tổ chức và các đối tác đã chọn Đà Nẵng làm điểm hẹn của cộng đồng Web3 khu vực. Đây không chỉ là một sự kiện công nghệ, mà còn là cơ hội để chúng ta cùng hình dung và bắt tay vào kiến tạo tương lai của nền kinh tế số Việt Nam.',
      en: 'We would also like to express our sincere thanks to the Organizing Committee and the partners who have chosen Da Nang as the meeting point for the regional Web3 community. This is not merely a technology event — it is an opportunity for us, together, to envision and begin building the future of Vietnam\'s digital economy.',
      durationMs: 15000,
    },
    {
      id: 's05',
      type: 'content',
      vn: 'Trong những năm gần đây, Việt Nam đã có những bước chuyển rất quan trọng về định hướng cho công nghệ blockchain và tài sản số: từ Chiến lược quốc gia về blockchain đến năm 2030, đến Nghị quyết số 57-NQ/TW về đột phá khoa học, công nghệ, đổi mới sáng tạo và chuyển đổi số. Khung chính sách đang định hình ngày càng rõ nét hơn và đó là tín hiệu tốt cho tất cả những người đang xây dựng trong lĩnh vực này.',
      en: 'In recent years, Vietnam has taken very important steps in setting direction for blockchain technology and digital assets: from the National Strategy on Blockchain to 2030, to Resolution No. 57-NQ/TW on breakthroughs in science, technology, innovation, and digital transformation. The policy framework is taking shape ever more clearly — and that is a positive signal for everyone building in this field.',
      durationMs: 22000,
    },
    {
      id: 's06a',
      type: 'content',
      vn: 'Đà Nẵng không đứng ngoài xu thế đó. Với cơ chế đặc thù mà Quốc hội đã trao cho Thành phố, cùng định hướng xây dựng Khu thương mại tự do, Trung tâm tài chính quốc tế tại Đà Nẵng, trung tâm vi mạch bán dẫn và AI của khu vực, lãnh đạo thành phố đã và đang chủ động đề xuất và triển khai các cơ chế thử nghiệm có kiểm soát (sandbox) cho blockchain, tài sản số và các mô hình kinh doanh mới.',
      en: 'Da Nang is not standing apart from this trend. With the special mechanisms that the National Assembly has granted the City, alongside our orientation to develop a Free Trade Zone, the International Financial Center in Da Nang, and a regional hub for semiconductor microchips and AI, the City leadership has been proactively proposing and implementing controlled experimental mechanisms — sandboxes — for blockchain, digital assets, and new business models.',
      durationMs: 18000,
    },
    {
      id: 's06b',
      type: 'content',
      vn: 'Chúng tôi đặt ra một mục tiêu rất rõ: kiến tạo môi trường chính sách minh bạch, tuân thủ và đủ cởi mở để các nhà phát triển dự án trong lĩnh vực Web3 yên tâm xây dựng công nghệ và đội ngũ lâu dài tại Đà Nẵng, Việt Nam.',
      en: 'We have set a very clear objective: to create a policy environment that is transparent, compliant, and open enough for project developers in the Web3 field to confidently build their technology and their teams for the long term in Da Nang, Vietnam.',
      durationMs: 12000,
    },
    {
      id: 's07',
      type: 'content',
      vn: 'Chúng tôi tin rằng, không có công nghệ nào tự tạo ra giá trị, nếu không có những con người dấn thân để xây dựng nó. Vì vậy, định hướng của Summit năm nay rất đúng tinh thần mà Đà Nẵng theo đuổi: đặt builder - các kỹ sư, lập trình viên, nhà sáng lập startup - vào vị trí trung tâm của hệ sinh thái, từ đó giúp họ kết nối với cơ quan quản lý chính sách, quỹ đầu tư và các đối tác chuyên môn nhằm hỗ trợ định hướng phát triển bền vững.',
      en: 'We believe that no technology creates value on its own without people committed to building it. For that reason, the direction set by this year\'s Summit aligns precisely with the spirit Da Nang pursues: placing builders — engineers, programmers, startup founders — at the center of the ecosystem, and from there helping them connect with policy regulators, investment funds, and specialist partners to support sustainable growth.',
      durationMs: 20000,
    },
    {
      id: 's08',
      type: 'content',
      vn: 'Dựa trên nền tảng này, thành phố cam kết tiếp tục đầu tư cho hạ tầng số, không gian đổi mới sáng tạo, các vườn ươm, quỹ hỗ trợ khởi nghiệp; phối hợp chặt chẽ với các trường đại học, viện nghiên cứu để đào tạo và giữ chân nhân tài công nghệ. Chúng tôi mong muốn Đà Nẵng trở thành nơi mà một nhà sáng lập trẻ có ý tưởng tốt, một nhóm builder có sản phẩm tốt, có thể nhanh chóng tìm được không gian làm việc, đội ngũ, nhà đầu tư và khách hàng đầu tiên của mình.',
      en: 'Building on this foundation, the City commits to continuing its investment in digital infrastructure, innovation spaces, incubators, and startup support funds; and to working closely with universities and research institutes to train and retain technology talent. We want Da Nang to be a place where a young founder with a strong idea, or a team of builders with a strong product, can quickly find their workspace, their team, their investors, and their first customers.',
      durationMs: 22000,
    },
    {
      id: 's09',
      type: 'content',
      vn: 'Thành phố hoan nghênh và sẵn sàng đồng hành cùng các quỹ đầu tư, các tập đoàn công nghệ, các tổ chức quốc tế đến tìm hiểu cơ hội, đặt văn phòng đại diện, mở trung tâm nghiên cứu và phát triển, tổ chức các chương trình đào tạo và ươm tạo startup tại Đà Nẵng, nhằm đóng góp xây dựng một trung tâm Web3 mang tầm khu vực.',
      en: 'The City welcomes and is ready to accompany investment funds, technology corporations, and international organizations that come to explore opportunities, establish representative offices, open research and development centers, and organize startup training and incubation programs in Da Nang — together contributing to the building of a regional Web3 hub.',
      durationMs: 18000,
    },
    {
      id: 's10a',
      type: 'content',
      vn: 'Web3 là một lĩnh vực còn rất mới, vận động rất nhanh, và sẽ còn đặt ra nhiều câu hỏi cho cả nhà quản lý, nhà đầu tư và cộng đồng phát triển.',
      en: 'Web3 is a still-very-new field, moving at great speed, and will continue to raise many questions for regulators, investors, and the developer community alike.',
      durationMs: 8000,
    },
    {
      id: 's10b',
      type: 'content',
      vn: 'Về phía Thành phố, chúng tôi mong được đối thoại thường xuyên, thực chất với cộng đồng doanh nghiệp và builder; cùng các Bộ, ngành Trung ương từng bước tháo gỡ các điểm nghẽn về thể chế, hạ tầng, nhân lực - để Đà Nẵng thực sự là một nơi "dễ làm việc, dễ thử nghiệm, dễ thành công" với những ý tưởng tốt và những con người dám làm.',
      en: 'From the City\'s side, we wish to maintain regular, substantive dialogue with the business and builder community; and to work together with central Ministries and agencies to step by step remove the bottlenecks in institutional frameworks, infrastructure, and human capital — so that Da Nang is genuinely a place that is "easy to work in, easy to experiment in, easy to succeed in" for good ideas and the people bold enough to pursue them.',
      durationMs: 18000,
    },
    {
      id: 's11',
      type: 'content',
      vn: 'Với tinh thần đó, tôi tin rằng Hội nghị Nhà phát triển Web3 2026 sẽ là một diễn đàn ý nghĩa, mang lại nhiều ý tưởng mới, nhiều kết nối mới và nhiều dự án mới cho cộng đồng Web3 Việt Nam và khu vực.',
      en: 'In that spirit, I am confident that the Web3 Builders\' Summit 2026 will be a meaningful forum — bringing new ideas, new connections, and new projects to the Web3 community of Vietnam and the region.',
      durationMs: 12000,
    },
    {
      id: 's12',
      type: 'content',
      vn: 'Chúc Hội nghị thành công tốt đẹp. Chúc quý vị đại biểu sức khỏe, hạnh phúc và có những ngày làm việc thật hiệu quả, đáng nhớ tại Đà Nẵng.',
      en: 'I wish the Summit every success. I wish the distinguished delegates good health, happiness, and productive, memorable days of work in Da Nang.',
      durationMs: 10000,
    },
    {
      id: 's13',
      type: 'content',
      vn: 'Với niềm tin và kỳ vọng đó, tôi xin trân trọng tuyên bố khai mạc Hội nghị Nhà phát triển Web3 2026.',
      en: 'With that belief and expectation, I solemnly declare the Web3 Builders\' Summit 2026 open!',
      durationMs: 99999,
    },
  ],
};

export const KEYNOTE_SPEECHES: KeynoteSpeech[] = [le_son_phong_keynote];
