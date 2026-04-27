// ============================================================
// AlphaSet — Content Data Layer
// Source of truth for all page content
// ============================================================

export type RiskLevel = "LOW" | "MEDIUM" | "MEDIUM_HIGH" | "HIGH";
export type AlphaType = "MARKET_NEUTRAL" | "LONG_ONLY" | "CARRY_TRADE" | "BTC_ACTIVE";

export interface Alpha {
  slug: string;
  name: string;
  type: AlphaType;
  typeLabel: { vi: string; en: string };
  tagline: { vi: string; en: string };
  description: { vi: string; en: string };
  risk: RiskLevel;
  riskLabel: { vi: string; en: string };
  minCapital: { vi: string; en: string };
  roi: string;
  roiLabel: { vi: string; en: string };
  sharpe: string;
  exchanges: string[];
  badge: string;
  badgeColor: "success" | "warning" | "error" | "accent";
  howItWorks: { vi: string[]; en: string[] };
  benefits: Array<{ icon: string; title: { vi: string; en: string }; desc: { vi: string; en: string } }>;
  faq: Array<{ q: { vi: string; en: string }; a: { vi: string; en: string } }>;
  chartData: Array<{ month: string; value: number }>;
}

export const ALPHAS: Alpha[] = [
  {
    slug: "alpha-meta",
    name: "Alpha Meta",
    type: "MARKET_NEUTRAL",
    typeLabel: { vi: "Market-Neutral 50:50", en: "Market-Neutral 50:50" },
    tagline: {
      vi: "Lợi nhuận trong mọi thị trường — long/short market-neutral",
      en: "Profit in any market — long/short market-neutral strategy",
    },
    description: {
      vi: "Chiến lược flagship của AlphaSet. Tận dụng 200+ sub-strategies, mỗi sub-strategy nhắm vào sự kém hiệu quả thị trường cụ thể. Trung lập thị trường: duy trì tỷ lệ 50:50 giữa vị thế long và short để sinh lời dù thị trường tăng, giảm hay đi ngang.",
      en: "AlphaSet's flagship strategy. Leverages 200+ sub-strategies, each targeting specific market inefficiencies. Market-neutral: maintains a 50:50 ratio between long and short positions to generate returns whether the market goes up, down, or sideways.",
    },
    risk: "MEDIUM",
    riskLabel: { vi: "Rủi ro trung bình", en: "Medium Risk" },
    minCapital: { vi: "$1,000", en: "$1,000" },
    roi: "+41.2%",
    roiLabel: { vi: "ROI 12 tháng", en: "12-Month ROI" },
    sharpe: "1.94",
    exchanges: ["Bybit", "BingX", "Bitget"],
    badge: "Market-Neutral",
    badgeColor: "accent",
    howItWorks: {
      vi: [
        "200+ sub-strategies phân tích tín hiệu thị trường real-time",
        "Mô hình AI phân bổ trọng số động dựa trên điều kiện thị trường",
        "Bot mở đồng thời vị thế long và short để trung lập hóa rủi ro",
        "Giám sát 24/7, tự động điều chỉnh khi thị trường thay đổi",
      ],
      en: [
        "200+ sub-strategies analyze real-time market signals",
        "AI model dynamically allocates weights based on market conditions",
        "Bot simultaneously opens long and short positions to neutralize risk",
        "24/7 monitoring with automatic adjustments as markets change",
      ],
    },
    benefits: [
      {
        icon: "ChartLine",
        title: { vi: "Hoạt động mọi thị trường", en: "Works in All Markets" },
        desc: { vi: "Sinh lời dù bull, bear hay sideways nhờ chiến lược long/short", en: "Generates returns in bull, bear, and sideways markets via long/short" },
      },
      {
        icon: "Shield",
        title: { vi: "Kiểm soát rủi ro chặt chẽ", en: "Tight Risk Control" },
        desc: { vi: "50:50 long/short luôn được duy trì, drawdown được giới hạn tối đa", en: "50:50 long/short always maintained, drawdown strictly limited" },
      },
      {
        icon: "Lightning",
        title: { vi: "Set-and-forget", en: "Set-and-Forget" },
        desc: { vi: "Thiết lập một lần, bot tự giao dịch 24/7 không cần can thiệp", en: "Set once, bot trades 24/7 without intervention" },
      },
      {
        icon: "ArrowsLeftRight",
        title: { vi: "Tới 3x leverage theo yêu cầu", en: "Up to 3x Leverage on Request" },
        desc: { vi: "Tùy chọn leverage cho nhà đầu tư muốn tối đa hóa lợi nhuận", en: "Optional leverage for investors wanting to maximize returns" },
      },
    ],
    faq: [
      {
        q: { vi: "Alpha Meta hoạt động như thế nào khi thị trường biến động mạnh?", en: "How does Alpha Meta perform in high-volatility markets?" },
        a: { vi: "Alpha Meta duy trì tỷ lệ 50:50 long/short ngay cả khi thị trường biến động mạnh. Các sub-strategies nhanh chóng điều chỉnh trọng số để phản ứng với biến động, giúp giảm thiểu drawdown.", en: "Alpha Meta maintains a 50:50 long/short ratio even during high volatility. Sub-strategies quickly adjust weights to respond to volatility, minimizing drawdown." },
      },
      {
        q: { vi: "Tôi cần vốn tối thiểu bao nhiêu để bắt đầu?", en: "What is the minimum capital required to start?" },
        a: { vi: "Vốn tối thiểu là $1,000 USDT. Chúng tôi khuyến nghị bắt đầu với $2,000+ để tối ưu hiệu quả của tất cả sub-strategies.", en: "Minimum capital is $1,000 USDT. We recommend starting with $2,000+ to optimize the effectiveness of all sub-strategies." },
      },
      {
        q: { vi: "Alpha Meta USDT và Alpha Meta BTC khác nhau như thế nào?", en: "What's the difference between Alpha Meta USDT and Alpha Meta BTC?" },
        a: { vi: "Alpha Meta USDT đo lường hiệu suất bằng USDT. Alpha Meta BTC nhắm đến tăng trưởng số dư BTC, target +15%/năm trên nền BTC holdings của bạn.", en: "Alpha Meta USDT measures performance in USDT. Alpha Meta BTC targets growing your BTC balance, targeting +15%/year on top of your BTC holdings." },
      },
    ],
    chartData: [
      { month: "T4/24", value: 100 },
      { month: "T5/24", value: 108.2 },
      { month: "T6/24", value: 115.7 },
      { month: "T7/24", value: 121.3 },
      { month: "T8/24", value: 118.9 },
      { month: "T9/24", value: 127.4 },
      { month: "T10/24", value: 131.8 },
      { month: "T11/24", value: 138.5 },
      { month: "T12/24", value: 136.2 },
      { month: "T1/25", value: 142.7 },
      { month: "T2/25", value: 137.9 },
      { month: "T3/25", value: 141.2 },
    ],
  },
  {
    slug: "alpha-index",
    name: "Alpha Index",
    type: "LONG_ONLY",
    typeLabel: { vi: "Long-Only Index", en: "Long-Only Index" },
    tagline: {
      vi: "Cưỡi bull market với AI — giao dịch index tự động cho top tài sản",
      en: "Ride the bull market with AI — automated index trading for top assets",
    },
    description: {
      vi: "Bot giao dịch AI liên tục chọn và cân bằng lại các tài sản crypto, Forex và index toàn cầu hiệu suất cao nhất. Sử dụng 100+ sub-strategies chấm điểm hàng tuần, top selections được tính trọng số hàng ngày, danh mục cân bằng lại mỗi giờ.",
      en: "An AI-driven trading bot that continuously selects and rebalances the top-performing crypto, Forex, and global index assets. Uses 100+ sub-strategies scored weekly, top selections weighted daily, portfolio rebalanced hourly.",
    },
    risk: "HIGH",
    riskLabel: { vi: "Rủi ro cao", en: "High Risk" },
    minCapital: { vi: "$500", en: "$500" },
    roi: "+140.2%",
    roiLabel: { vi: "ROI 12 tháng (bull market)", en: "12-Month ROI (bull market)" },
    sharpe: "1.87",
    exchanges: ["Bybit", "BingX", "Bitget"],
    badge: "Long-Only",
    badgeColor: "error",
    howItWorks: {
      vi: [
        "100+ sub-strategies phân tích và chấm điểm tài sản hàng tuần",
        "Top tài sản được chọn và tính trọng số mỗi ngày",
        "Danh mục được cân bằng lại tự động mỗi giờ",
        "BTC được ưu tiên trọng số tối đa, các tài sản khác được giới hạn",
      ],
      en: [
        "100+ sub-strategies analyze and score assets weekly",
        "Top assets selected and weighted daily",
        "Portfolio automatically rebalanced every hour",
        "BTC max-weighted, other assets capped",
      ],
    },
    benefits: [
      {
        icon: "TrendUp",
        title: { vi: "Vượt trội buy-and-hold", en: "Outperforms Buy-and-Hold" },
        desc: { vi: "Tự động cân bằng lại giúp tối đa hóa lợi nhuận trong bull market", en: "Automatic rebalancing maximizes returns in bull markets" },
      },
      {
        icon: "Gear",
        title: { vi: "Hoàn toàn tự động", en: "Fully Automated" },
        desc: { vi: "Không cần kinh nghiệm giao dịch, bot xử lý tất cả", en: "No trading experience needed, bot handles everything" },
      },
      {
        icon: "Globe",
        title: { vi: "Đa dạng tài sản", en: "Multi-Asset Coverage" },
        desc: { vi: "Bao gồm Crypto, Forex và Global Index — phân tán rủi ro", en: "Covers Crypto, Forex, and Global Indices — diversified risk" },
      },
      {
        icon: "UserCircle",
        title: { vi: "Thân thiện với người mới", en: "Beginner-Friendly" },
        desc: { vi: "Phù hợp nhất cho nhân viên văn phòng không có kinh nghiệm trading", en: "Best suited for office workers without trading experience" },
      },
    ],
    faq: [
      {
        q: { vi: "Alpha Index có hoạt động tốt trong bear market không?", en: "Does Alpha Index perform well in bear markets?" },
        a: { vi: "Alpha Index là chiến lược long-only, nên sẽ chịu ảnh hưởng tiêu cực trong bear market. Chiến lược này phù hợp nhất cho bull market hoặc sideways nhẹ. Nếu bạn muốn hoạt động tốt trong mọi thị trường, hãy xem xét Alpha Meta.", en: "Alpha Index is a long-only strategy, so it will be negatively affected in bear markets. This strategy is best suited for bull markets or mild sideways conditions. If you want performance in all markets, consider Alpha Meta." },
      },
      {
        q: { vi: "Bot giao dịch tài sản nào?", en: "Which assets does the bot trade?" },
        a: { vi: "Bot tự động chọn top tài sản từ crypto (BTC, ETH, và altcoins), Forex, và Global Index dựa trên điểm hiệu suất. Danh sách cập nhật hàng tuần.", en: "The bot automatically selects top assets from crypto (BTC, ETH, and altcoins), Forex, and Global Indices based on performance scores. The list updates weekly." },
      },
    ],
    chartData: [
      { month: "T4/24", value: 100 },
      { month: "T5/24", value: 121.4 },
      { month: "T6/24", value: 145.2 },
      { month: "T7/24", value: 162.8 },
      { month: "T8/24", value: 148.3 },
      { month: "T9/24", value: 176.5 },
      { month: "T10/24", value: 189.4 },
      { month: "T11/24", value: 198.7 },
      { month: "T12/24", value: 221.3 },
      { month: "T1/25", value: 215.6 },
      { month: "T2/25", value: 229.4 },
      { month: "T3/25", value: 240.2 },
    ],
  },
  {
    slug: "alpha-funding",
    name: "Alpha Funding",
    type: "CARRY_TRADE",
    typeLabel: { vi: "Funding Rate Arbitrage", en: "Funding Rate Arbitrage" },
    tagline: {
      vi: "Thu nhập carry ổn định — lợi nhuận hedged bất kể thị trường",
      en: "Steady carry income — hedged returns regardless of market direction",
    },
    description: {
      vi: "Xây dựng để tạo ra lợi nhuận nhất quán mà không cần đặt cược vào hướng thị trường. Khai thác chênh lệch giá giữa spot và futures bằng cách mở vị thế hedged hoàn toàn — long spot, short futures cho cùng tài sản. Thu nhập carry yield từ chênh lệch funding rate mỗi ~8 giờ.",
      en: "Built to generate consistent returns without taking directional bets on the market. Exploits price differences between spot and futures markets by opening fully hedged positions — long spot, short futures for the same asset. Earns carry yield from funding rate differentials every ~8 hours.",
    },
    risk: "LOW",
    riskLabel: { vi: "Rủi ro thấp", en: "Low Risk" },
    minCapital: { vi: "$500", en: "$500" },
    roi: "+10.79%",
    roiLabel: { vi: "APY (annualized)", en: "APY (annualized)" },
    sharpe: "3.21",
    exchanges: ["Bybit", "BingX"],
    badge: "Low Risk",
    badgeColor: "success",
    howItWorks: {
      vi: [
        "Mở đồng thời long spot + short futures cho cùng tài sản",
        "Thu funding rate mỗi ~8 giờ — lợi nhuận tự tái đầu tư",
        "Chỉ dùng top-15 tài sản thanh khoản nhất, tối đa 10%/tài sản",
        "Giám sát mỗi giờ, thoát nhanh nếu funding rate âm",
      ],
      en: [
        "Simultaneously open long spot + short futures for same asset",
        "Collect funding rate every ~8 hours — profits auto reinvested",
        "Only top-15 most liquid assets used, max 10% per asset",
        "Hourly monitoring with quick exit if rates go negative",
      ],
    },
    benefits: [
      {
        icon: "Shield",
        title: { vi: "Hedged hoàn toàn", en: "Fully Hedged" },
        desc: { vi: "Long spot + short futures = biến động giá không ảnh hưởng lợi nhuận", en: "Long spot + short futures = price movements don't affect returns" },
      },
      {
        icon: "ChartBar",
        title: { vi: "Thấp drawdown nhất", en: "Lowest Drawdown" },
        desc: { vi: "Drawdown thấp nhất trong tất cả alphas, phù hợp nhà đầu tư bảo thủ", en: "Lowest drawdown of all alphas, ideal for conservative investors" },
      },
      {
        icon: "Coins",
        title: { vi: "79%+ ngày có lợi nhuận", en: "79%+ Profitable Days" },
        desc: { vi: "Lịch sử giao dịch cho thấy 79% ngày tạo ra lợi nhuận dương", en: "Historical data shows 79% of trading days generate positive returns" },
      },
      {
        icon: "ArrowsCounterClockwise",
        title: { vi: "Tự động tái đầu tư", en: "Auto Reinvestment" },
        desc: { vi: "Lợi nhuận tự động được tái đầu tư để tối đa hóa compound growth", en: "Profits automatically reinvested to maximize compound growth" },
      },
    ],
    faq: [
      {
        q: { vi: "Funding rate arbitrage an toàn không?", en: "Is funding rate arbitrage safe?" },
        a: { vi: "Alpha Funding là chiến lược rủi ro thấp nhất của chúng tôi. Vị thế được hedged hoàn toàn, có nghĩa là biến động giá không ảnh hưởng đến lợi nhuận. Rủi ro chính là funding rate âm, nhưng bot sẽ thoát ngay khi điều này xảy ra.", en: "Alpha Funding is our lowest-risk strategy. Positions are fully hedged, meaning price movements don't affect returns. The main risk is negative funding rates, but the bot will exit immediately when this occurs." },
      },
      {
        q: { vi: "Tại sao cần cả tài khoản spot và futures?", en: "Why do I need both spot and futures accounts?" },
        a: { vi: "Chiến lược cần mở đồng thời vị thế long trên spot và short trên futures. Điều này yêu cầu cả hai loại tài khoản trên cùng sàn (Bybit hoặc BingX).", en: "The strategy needs to simultaneously open long positions on spot and short on futures. This requires both account types on the same exchange (Bybit or BingX)." },
      },
    ],
    chartData: [
      { month: "T4/24", value: 100 },
      { month: "T5/24", value: 100.9 },
      { month: "T6/24", value: 101.8 },
      { month: "T7/24", value: 102.7 },
      { month: "T8/24", value: 103.5 },
      { month: "T9/24", value: 104.6 },
      { month: "T10/24", value: 105.7 },
      { month: "T11/24", value: 106.9 },
      { month: "T12/24", value: 107.8 },
      { month: "T1/25", value: 108.9 },
      { month: "T2/25", value: 109.8 },
      { month: "T3/25", value: 110.79 },
    ],
  },
  {
    slug: "alpha-bitcoin",
    name: "Alpha Bitcoin",
    type: "BTC_ACTIVE",
    typeLabel: { vi: "BTC Collateral Active", en: "BTC Collateral Active" },
    tagline: {
      vi: "Cho Bitcoin của bạn làm việc — tự động tăng số dư BTC",
      en: "Put your Bitcoin to work — grow your BTC balance automatically",
    },
    description: {
      vi: "Thiết kế cho những người tin tưởng dài hạn vào Bitcoin muốn BTC nhàn rỗi sinh lời nhiều hơn staking. Giữ BTC trong tài khoản sàn của bạn như collateral, sau đó giao dịch long và short 24/7 để tăng số dư BTC. Tất cả lợi nhuận đo bằng BTC — không phải USDT.",
      en: "Designed for long-term Bitcoin believers who want their idle BTC working harder than staking. Keeps BTC in your exchange account as collateral, then actively trades long and short 24/7 to grow your BTC balance. All returns measured in BTC — not USDT.",
    },
    risk: "MEDIUM_HIGH",
    riskLabel: { vi: "Rủi ro trung bình-cao", en: "Medium-High Risk" },
    minCapital: { vi: "$1,000 (BTC)", en: "$1,000 (in BTC)" },
    roi: "12-18% APY",
    roiLabel: { vi: "APY tính bằng BTC", en: "APY in BTC" },
    sharpe: "1.52",
    exchanges: ["Bybit", "BingX"],
    badge: "Med-High Risk",
    badgeColor: "warning",
    howItWorks: {
      vi: [
        "BTC của bạn giữ nguyên trong tài khoản sàn như collateral",
        "Bot sử dụng BTC để mở vị thế long/short 24/7",
        "Mỗi giao dịch sinh lời được tích lũy vào số dư BTC",
        "Không lock-up, rút tiền bất cứ lúc nào",
      ],
      en: [
        "Your BTC stays in your exchange account as collateral",
        "Bot uses BTC to open long/short positions 24/7",
        "Each profitable trade accumulates into BTC balance",
        "No lock-up period, withdraw anytime",
      ],
    },
    benefits: [
      {
        icon: "CurrencyBtc",
        title: { vi: "Tăng số dư BTC (không phải USDT)", en: "Grows BTC Balance (Not USDT)" },
        desc: { vi: "Mọi lợi nhuận được tính và tích lũy bằng BTC thực tế", en: "All profits measured and accumulated in actual BTC" },
      },
      {
        icon: "Lock",
        title: { vi: "Không lock-up", en: "No Lock-Up" },
        desc: { vi: "Rút BTC bất cứ lúc nào, không có thời gian khóa", en: "Withdraw BTC at any time, no lock-up period" },
      },
      {
        icon: "TrendUp",
        title: { vi: "12-18% APY vs 0.2-1% staking", en: "12-18% APY vs 0.2-1% Staking" },
        desc: { vi: "10-90x lợi nhuận so với staking BTC truyền thống", en: "10-90x returns compared to traditional BTC staking" },
      },
      {
        icon: "Activity",
        title: { vi: "Không cần kinh nghiệm trading", en: "No Trading Experience Needed" },
        desc: { vi: "Bot hoàn toàn tự động, HODLer không cần làm gì thêm", en: "Fully automated bot, HODLers don't need to do anything extra" },
      },
    ],
    faq: [
      {
        q: { vi: "BTC của tôi có bị di chuyển không?", en: "Will my BTC be moved?" },
        a: { vi: "Không. BTC của bạn luôn nằm trong tài khoản sàn giao dịch của bạn. AlphaSet chỉ có quyền giao dịch (không có quyền rút tiền). Bot sử dụng BTC như collateral để mở các vị thế futures.", en: "No. Your BTC always stays in your exchange account. AlphaSet only has trading permissions (no withdrawal access). The bot uses BTC as collateral to open futures positions." },
      },
      {
        q: { vi: "Drawdown tối đa là bao nhiêu?", en: "What is the maximum drawdown?" },
        a: { vi: "Drawdown tối đa lịch sử là khoảng -8 đến -12% tính bằng BTC. Chiến lược này không phù hợp với nhà đầu tư cực kỳ bảo thủ — hãy xem Alpha Funding nếu bạn muốn rủi ro thấp hơn.", en: "Historical maximum drawdown is approximately -8 to -12% in BTC terms. This strategy is not suitable for extremely conservative investors — consider Alpha Funding if you want lower risk." },
      },
    ],
    chartData: [
      { month: "T4/24", value: 100 },
      { month: "T5/24", value: 101.3 },
      { month: "T6/24", value: 103.2 },
      { month: "T7/24", value: 105.8 },
      { month: "T8/24", value: 104.1 },
      { month: "T9/24", value: 107.4 },
      { month: "T10/24", value: 109.6 },
      { month: "T11/24", value: 111.2 },
      { month: "T12/24", value: 110.3 },
      { month: "T1/25", value: 113.7 },
      { month: "T2/25", value: 115.4 },
      { month: "T3/25", value: 118.0 },
    ],
  },
];

// ============================================================
// Pricing Tiers
// ============================================================

export interface PricingTier {
  id: string;
  name: { vi: string; en: string };
  priceMonthly: { usd: number; vnd: string };
  priceAnnual: { usd: number; vnd: string };
  maxAssets: string;
  alphas: string;
  exchanges: string;
  tokensMonthly: number;
  tokensAnnual: number;
  features: { vi: string; en: string }[];
  highlighted: boolean;
  badge?: { vi: string; en: string };
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "starter",
    name: { vi: "Starter", en: "Starter" },
    priceMonthly: { usd: 19, vnd: "499K" },
    priceAnnual: { usd: 9.5, vnd: "249K" },
    maxAssets: "$2,000",
    alphas: "1 Alpha",
    exchanges: "1 sàn",
    tokensMonthly: 720,
    tokensAnnual: 8640,
    features: [
      { vi: "1 Alpha strategy", en: "1 Alpha strategy" },
      { vi: "1 sàn giao dịch", en: "1 exchange" },
      { vi: "Max $2,000 assets", en: "Max $2,000 assets" },
      { vi: "720 tokens/tháng", en: "720 tokens/month" },
      { vi: "Email support", en: "Email support" },
    ],
    highlighted: false,
  },
  {
    id: "growth",
    name: { vi: "Growth", en: "Growth" },
    priceMonthly: { usd: 99, vnd: "2,567K" },
    priceAnnual: { usd: 49.5, vnd: "1,284K" },
    maxAssets: "$10,000",
    alphas: "2 Alphas",
    exchanges: "3 sàn",
    tokensMonthly: 720,
    tokensAnnual: 8640,
    features: [
      { vi: "2 Alpha strategies", en: "2 Alpha strategies" },
      { vi: "3 sàn giao dịch", en: "3 exchanges" },
      { vi: "Max $10,000 assets", en: "Max $10,000 assets" },
      { vi: "720 tokens/tháng", en: "720 tokens/month" },
      { vi: "Hedging access", en: "Hedging access" },
      { vi: "Priority support", en: "Priority support" },
      { vi: "Performance analytics", en: "Performance analytics" },
    ],
    highlighted: true,
    badge: { vi: "Phổ biến nhất", en: "Most Popular" },
  },
  {
    id: "professional",
    name: { vi: "Professional", en: "Professional" },
    priceMonthly: { usd: 399, vnd: "9,999K" },
    priceAnnual: { usd: 199.5, vnd: "4,999K" },
    maxAssets: "$50,000",
    alphas: "4 Alphas",
    exchanges: "Tất cả sàn",
    tokensMonthly: 720,
    tokensAnnual: 8640,
    features: [
      { vi: "4 Alpha strategies", en: "4 Alpha strategies" },
      { vi: "Tất cả sàn giao dịch", en: "All exchanges" },
      { vi: "Max $50,000 assets", en: "Max $50,000 assets" },
      { vi: "720 tokens/tháng", en: "720 tokens/month" },
      { vi: "Custom hedging", en: "Custom hedging" },
      { vi: "API access", en: "API access" },
      { vi: "Dedicated support", en: "Dedicated support" },
      { vi: "Custom reporting", en: "Custom reporting" },
    ],
    highlighted: false,
  },
];

// ============================================================
// FAQ Categories
// ============================================================

export interface FAQItem {
  q: { vi: string; en: string };
  a: { vi: string; en: string };
}

export interface FAQCategory {
  id: string;
  label: { vi: string; en: string };
  items: FAQItem[];
}

export const FAQ_CATEGORIES: FAQCategory[] = [
  {
    id: "overview",
    label: { vi: "Tổng quan", en: "Overview" },
    items: [
      {
        q: { vi: "AlphaSet là gì và hoạt động như thế nào?", en: "What is AlphaSet and how does it work?" },
        a: { vi: "AlphaSet là nền tảng giao dịch quant tự động dành cho nhà đầu tư cá nhân. Bạn kết nối API sàn giao dịch của mình, chọn chiến lược alpha phù hợp, và bot giao dịch 24/7 thay bạn. Non-custodial: tiền của bạn luôn nằm trên sàn của bạn.", en: "AlphaSet is an automated quant trading platform for individual investors. You connect your exchange API, choose a suitable alpha strategy, and the bot trades 24/7 for you. Non-custodial: your funds always stay on your exchange." },
      },
      {
        q: { vi: "AlphaSet an toàn không? Tiền của tôi có bị mất không?", en: "Is AlphaSet safe? Can I lose my funds?" },
        a: { vi: "AlphaSet là nền tảng non-custodial — tiền của bạn không bao giờ rời sàn giao dịch của bạn. Chúng tôi chỉ có quyền giao dịch (trade-only API), không có quyền rút tiền. Tuy nhiên, tất cả giao dịch đều có rủi ro. Hãy đọc cảnh báo rủi ro đầy đủ trước khi đầu tư.", en: "AlphaSet is non-custodial — your funds never leave your exchange. We only have trading permissions (trade-only API), no withdrawal access. However, all trading involves risk. Please read the full risk disclosure before investing." },
      },
      {
        q: { vi: "Tôi cần kinh nghiệm giao dịch không?", en: "Do I need trading experience?" },
        a: { vi: "Không. AlphaSet được thiết kế cho mọi người, từ người mới hoàn toàn đến nhà đầu tư chuyên nghiệp. Bot tự động xử lý tất cả quyết định giao dịch.", en: "No. AlphaSet is designed for everyone, from complete beginners to professional investors. The bot automatically handles all trading decisions." },
      },
      {
        q: { vi: "AlphaSet khác gì so với copy trading?", en: "How is AlphaSet different from copy trading?" },
        a: { vi: "Copy trading sao chép giao dịch của trader khác — phụ thuộc vào cá nhân, không nhất quán. AlphaSet dùng thuật toán quant tự động (không phụ thuộc cảm xúc), được backtest và forward-test kỹ càng, với risk management tích hợp.", en: "Copy trading copies trades from other traders — dependent on individuals, inconsistent. AlphaSet uses automated quant algorithms (emotion-free), rigorously backtested and forward-tested, with integrated risk management." },
      },
    ],
  },
  {
    id: "strategy",
    label: { vi: "Chiến lược", en: "Strategy" },
    items: [
      {
        q: { vi: "Tôi nên chọn alpha nào?", en: "Which alpha should I choose?" },
        a: { vi: "Phụ thuộc vào khẩu vị rủi ro và mục tiêu của bạn: Alpha Funding (rủi ro thấp, thu nhập ổn định), Alpha Meta (rủi ro trung bình, mọi thị trường), Alpha Bitcoin (HODLers muốn tăng BTC), Alpha Index (rủi ro cao, bull market).", en: "It depends on your risk appetite and goals: Alpha Funding (low risk, steady income), Alpha Meta (medium risk, all markets), Alpha Bitcoin (HODLers wanting BTC growth), Alpha Index (high risk, bull market)." },
      },
      {
        q: { vi: "Bot giao dịch trên sàn nào?", en: "Which exchanges does the bot trade on?" },
        a: { vi: "Hiện tại hỗ trợ Bybit, BingX và Bitget. Sắp ra mắt: Exness (Forex), SSI (Chứng khoán VN).", en: "Currently supports Bybit, BingX, and Bitget. Coming soon: Exness (Forex), SSI (Vietnamese Stock Market)." },
      },
      {
        q: { vi: "Hiệu suất trong quá khứ có đảm bảo không?", en: "Is past performance guaranteed?" },
        a: { vi: "Không. Hiệu suất quá khứ không đảm bảo kết quả tương lai. Giao dịch luôn có rủi ro mất vốn. Chỉ đầu tư số tiền bạn có thể chấp nhận mất.", en: "No. Past performance does not guarantee future results. Trading always involves risk of capital loss. Only invest money you can afford to lose." },
      },
    ],
  },
  {
    id: "security",
    label: { vi: "Bảo mật", en: "Security" },
    items: [
      {
        q: { vi: "AlphaSet bảo mật API key của tôi như thế nào?", en: "How does AlphaSet secure my API key?" },
        a: { vi: "API key của bạn được mã hóa end-to-end bằng AES-256 trước khi lưu trữ. Chúng tôi không bao giờ lưu trữ API key dưới dạng plain text. Nhân viên AlphaSet không thể xem API key của bạn.", en: "Your API key is end-to-end encrypted with AES-256 before storage. We never store API keys in plain text. AlphaSet employees cannot view your API key." },
      },
      {
        q: { vi: "AlphaSet có thể rút tiền từ tài khoản của tôi không?", en: "Can AlphaSet withdraw funds from my account?" },
        a: { vi: "KHÔNG. Đây là nguyên tắc không thể nhượng bộ. AlphaSet chỉ yêu cầu quyền giao dịch (trade-execution only). Không bao giờ yêu cầu quyền rút tiền. Nếu có bất kỳ prompt nào yêu cầu quyền rút tiền, đừng kết nối.", en: "NO. This is a non-negotiable principle. AlphaSet only requires trading permissions (trade-execution only). We never request withdrawal permissions. If any prompt asks for withdrawal permissions, do not connect." },
      },
    ],
  },
  {
    id: "payment",
    label: { vi: "Thanh toán", en: "Payment" },
    items: [
      {
        q: { vi: "Token system hoạt động như thế nào?", en: "How does the token system work?" },
        a: { vi: "Bot tiêu thụ 24 tokens/ngày khi đang hoạt động. Gói tháng = 720 tokens (30 ngày). Gói năm = 8,640 tokens (được cấp toàn bộ ngay khi mua). Token chưa dùng không hết hạn trong kỳ đăng ký.", en: "The bot consumes 24 tokens/day while active. Monthly plan = 720 tokens (30 days). Annual plan = 8,640 tokens (all granted immediately upon purchase). Unused tokens don't expire within the subscription period." },
      },
      {
        q: { vi: "Các gói phí là bao nhiêu?", en: "What are the subscription prices?" },
        a: { vi: "Starter: $19/tháng (499K VND) — max $2K. Growth: $99/tháng (2,567K VND) — max $10K. Professional: $399/tháng (9,999K VND) — max $50K. Giảm 50% khi đăng ký năm. Có thể stack với affiliate discount tới 75% off.", en: "Starter: $19/month (499K VND) — max $2K. Growth: $99/month (2,567K VND) — max $10K. Professional: $399/month (9,999K VND) — max $50K. 50% off with annual plan. Stackable with affiliate discount up to 75% off." },
      },
      {
        q: { vi: "Có chính sách hoàn tiền không?", en: "Is there a refund policy?" },
        a: { vi: "Có. AlphaSet cung cấp hoàn tiền trong 7 ngày đầu tiên nếu bot không thực hiện giao dịch nào. Sau khi bot bắt đầu giao dịch, không có hoàn tiền vì rủi ro thị trường là thực tế.", en: "Yes. AlphaSet provides refunds within the first 7 days if the bot has not executed any trades. Once the bot starts trading, there are no refunds as market risk is real." },
      },
    ],
  },
  {
    id: "technical",
    label: { vi: "Kỹ thuật", en: "Technical" },
    items: [
      {
        q: { vi: "Bot có hoạt động 24/7 không? Nếu server down thì sao?", en: "Does the bot operate 24/7? What if the server goes down?" },
        a: { vi: "Bot chạy trên hạ tầng cloud 24/7 với uptime 99.9%. Nếu server gặp sự cố, hệ thống tự động đóng tất cả vị thế đang mở để bảo vệ vốn của bạn.", en: "The bot runs on 24/7 cloud infrastructure with 99.9% uptime. If a server incident occurs, the system automatically closes all open positions to protect your capital." },
      },
      {
        q: { vi: "Mất bao lâu để bot bắt đầu giao dịch sau khi kết nối?", en: "How long before the bot starts trading after connection?" },
        a: { vi: "Bot cần khoảng 24 giờ để phân tích thị trường và hiệu chỉnh vị thế ban đầu. Đây là thời gian thiết yếu để đảm bảo chiến lược hoạt động tối ưu.", en: "The bot needs approximately 24 hours to analyze the market and calibrate initial positions. This is essential time to ensure the strategy operates optimally." },
      },
    ],
  },
];

// ============================================================
// Statistics
// ============================================================

export const STATS = {
  alphas: 4,
  subStrategies: 200,
  volumeUSD: "$10M+",
  uptime: "99.9%",
  users: "5,000+",
  exchanges: 9,
};

// ============================================================
// Exchanges
// ============================================================

export const EXCHANGES = [
  { name: "Bybit", status: "active" },
  { name: "BingX", status: "active" },
  { name: "Bitget", status: "active" },
  { name: "Binance", status: "active" },
  { name: "ONUS", status: "active" },
  { name: "Exness", status: "coming_soon" },
  { name: "FM", status: "coming_soon" },
  { name: "SSI", status: "coming_soon" },
  { name: "VPS", status: "coming_soon" },
] as const;
