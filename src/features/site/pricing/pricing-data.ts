import type { Plan } from './types';

export type PricingPlan = {
  id: Plan;
  name: string;
  price: string;
  originalPrice?: string;
  period: string;
  includes: string;
  cta: string;
  ctaLink?: string;
  highlighted?: boolean;
  badge?: string;
  badgeVariant?: 'brand' | 'green';
  disabled?: boolean;
  disabledText?: string;
  features: PlanFeatureLine[];
};

// A feature line is either plain text, or text with one or more muted sub-notes
// rendered beneath it (each note becomes its own line).
export type PlanFeatureLine =
  string | { text: string; note?: string | string[] };

export type FAQItem = {
  question: string;
  answer: string;
};

export type FAQGroup = {
  group: string;
  items: FAQItem[];
};

export type UsageLimitContent = {
  title: string;
  intro: string;
  headers: {
    plan: string;
    fiveHour: string;
    ratio: string;
  };
  windowNote: string;
  fallbackNote: string;
};

// Pricing Plans & i18n
type LocalizedText = {
  en: string;
  zh: string;
};

type PaidPlanData = {
  price: string;
  credits: string;
  shortCredits: string;
  monthlyCredits: number;
  freeWebSearchCount: string;
  modelAccessLabel: LocalizedText;
  usageLimitLabel: LocalizedText;
  fiveHourCredits: number;
  fiveHourSharePercent: number;
  fiveHourRatio: number;
};

type PlanData = {
  saleBadge?: {
    en: string;
    zh: string;
  };
  freeCredits: string;
  starter: PaidPlanData;
  plus: PaidPlanData;
  pro: PaidPlanData;
};

type PaidTier = Exclude<Plan, 'free'>;
const registrationBonusCredits = 300_000;
const extraSearchCredits = 8_000;
const paidPlans = {
  starter: {
    displayPriceUsd: 10,
    firstMonthPriceUsd: 8,
    monthlyDisplayCredits: 8_000_000,
    freeWebSearchLimit: 150,
    fiveHourCredits: 2_400_000,
  },
  plus: {
    displayPriceUsd: 20,
    firstMonthPriceUsd: 16,
    monthlyDisplayCredits: 16_000_000,
    freeWebSearchLimit: 400,
    fiveHourCredits: 5_600_000,
  },
  pro: {
    displayPriceUsd: 60,
    firstMonthPriceUsd: 48,
    monthlyDisplayCredits: 48_000_000,
    freeWebSearchLimit: 1_500,
    fiveHourCredits: 24_000_000,
  },
};

const formatNumber = (n: number) => n.toLocaleString('en-US');

// Estimates for the sample request described on the page, rounded down to tens.
const lunaCreditsPerRequest = 440;
const requests = (credits: number, perRequest: number) =>
  Math.floor(credits / perRequest / 10) * 10;

function figures(tier: PaidTier) {
  const p = paidPlans[tier];
  const { fiveHourCredits: five, monthlyDisplayCredits: monthly } = p;
  return {
    price: '$' + p.displayPriceUsd,
    credits: formatNumber(monthly),
    shortCredits: new Intl.NumberFormat('en-US', {
      notation: 'compact',
    }).format(monthly),
    monthlyCredits: monthly,
    freeWebSearchCount: formatNumber(p.freeWebSearchLimit),
    fiveHourCredits: five,
    fiveHourSharePercent: Math.round((five / monthly) * 100),
    fiveHourRatio: five / paidPlans.starter.fiveHourCredits,
  };
}

function cardPrices(tier: PaidTier) {
  const { displayPriceUsd, firstMonthPriceUsd } = paidPlans[tier];
  return firstMonthPriceUsd === null
    ? { price: '$' + displayPriceUsd }
    : { price: '$' + firstMonthPriceUsd, originalPrice: '$' + displayPriceUsd };
}

function modelNotes(tier: PaidTier, lang: 'en' | 'zh') {
  const credits = paidPlans[tier].monthlyDisplayCredits;
  const estimates = [
    [
      'DeepSeek V4.1 Flash',
      `${formatNumber(requests(credits, 960))}–${formatNumber(requests(credits, 480))}`,
    ],
    ['GPT-6 Luna', formatNumber(requests(credits, lunaCreditsPerRequest))],
  ];
  return estimates.map(([model, range]) =>
    lang === 'en'
      ? `${model}\n≈ ${range} requests`
      : `${model}\n约 ${range} 次请求`
  );
}

export const planData: PlanData = {
  // saleBadge: {
  // },
  freeCredits: formatNumber(registrationBonusCredits),
  starter: {
    ...figures('starter'),
    modelAccessLabel: {
      en: 'Basic Model Access',
      zh: '基础模型权限',
    },
    usageLimitLabel: {
      en: 'Basic usage quota',
      zh: '基础使用配额',
    },
  },
  plus: {
    ...figures('plus'),
    modelAccessLabel: {
      en: 'All Model Access',
      zh: '所有模型权限',
    },
    usageLimitLabel: {
      en: 'Higher usage quota',
      zh: '更高使用配额',
    },
  },
  pro: {
    ...figures('pro'),
    modelAccessLabel: {
      en: 'All Model Access',
      zh: '所有模型权限',
    },
    usageLimitLabel: {
      en: 'Highest usage quota',
      zh: '最高使用配额',
    },
  },
};

export const pricingContent: Record<
  string,
  {
    // Page header
    pageTitle: string;
    pageSubtitle: string;
    // Promo banner
    promoBanner: string;
    // Section titles
    primaryPlansTitle: string;
    taxNote: string;
    comparisonTitle: string;
    comparisonSubtitle: string;
    modelSupportTitle: string;
    faqTitle: string;
    webSearchExtraNote: string;
    requestEstimateNote: string;
    // Primary plans
    plans: PricingPlan[];
    usageLimit: UsageLimitContent;
    // FAQ
    faq: FAQGroup[];
  }
> = {
  en: {
    pageTitle: 'Plans & Pricing',
    pageSubtitle:
      'From web pages to documents and every spark of genius in between—there’s a plan designed to keep up with you.',
    promoBanner: 'New subscribers get 20% off their first month on all plans',
    primaryPlansTitle: 'Pick Your Perfect Fit',
    taxNote:
      'Final price may vary depending on your location and will be calculated at checkout.',
    comparisonTitle: 'Feature Comparison',
    comparisonSubtitle: "See what's included in each plan",
    modelSupportTitle: 'Models & Credits',
    faqTitle: 'Frequently Asked Questions',
    webSearchExtraNote: `Extra web searches beyond the included limit cost ${formatNumber(extraSearchCredits)} credits each.`,
    requestEstimateNote:
      'Each estimate uses the full monthly allowance on one model, with 2,000 uncached input tokens, 12,000 cached input tokens and 240 output tokens per request.',

    plans: [
      {
        id: 'free',
        name: 'Community',
        price: 'Free',
        period: '',
        cta: 'Download',
        ctaLink: '/download',
        includes: "What's included",
        features: [
          'All Local Features',
          'Bring Your Own Key',
          `Limited-time ${planData.freeCredits} free credits`,
          'Message Cloud Sync',
          'Community Support',
          '',
        ],
      },
      {
        id: 'starter',
        name: 'Starter',
        ...cardPrices('starter'),
        period: '/month',
        cta: 'Subscribe Now',
        includes: 'Everything in Community and',
        features: [
          {
            text: `${planData.starter.credits} credits`,
            note: modelNotes('starter', 'en'),
          },
          `Includes ${planData.starter.freeWebSearchCount} free web searches`,
          planData.starter.usageLimitLabel.en,
          planData.starter.modelAccessLabel.en,
          'Message Cloud Sync',
          'Community Support',
        ],
      },
      {
        id: 'plus',
        name: 'Plus',
        ...cardPrices('plus'),
        period: '/month',
        cta: 'Subscribe Now',
        highlighted: true,
        badge: 'Recommended',
        includes: 'Everything in Community and',
        features: [
          {
            text: `${planData.plus.credits} credits`,
            note: modelNotes('plus', 'en'),
          },
          `Includes ${planData.plus.freeWebSearchCount} free web searches`,
          planData.plus.usageLimitLabel.en,
          planData.plus.modelAccessLabel.en,
          'Message Cloud Sync',
          'Priority Support',
        ],
      },
      {
        id: 'pro',
        name: 'Pro',
        ...cardPrices('pro'),
        period: '/month',
        cta: 'Subscribe Now',
        includes: 'Everything in Community and',
        features: [
          {
            text: `${planData.pro.credits} credits`,
            note: modelNotes('pro', 'en'),
          },
          `Includes ${planData.pro.freeWebSearchCount} free web searches`,
          planData.pro.usageLimitLabel.en,
          planData.pro.modelAccessLabel.en,
          'Message Cloud Sync',
          'Priority Support',
        ],
      },
    ],

    usageLimit: {
      title: 'Usage Limits',
      intro:
        'On top of the monthly credits included in your plan, higher-cost models use a 5-hour reset window to balance short-term burst usage.',
      headers: {
        plan: 'Plan',
        fiveHour: '5-Hour Limit',
        ratio: 'Relative Ratio',
      },
      windowNote:
        'Only higher-cost models with window limits count toward this quota. The window starts on your first eligible request and resets automatically after 5 hours.',
      fallbackNote:
        'Once the limit is reached, you can keep using “No window limit” models or bonus credits without interruption.',
    },

    faq: [
      {
        group: 'Billing & Subscription',
        items: [
          {
            question: 'What payment methods do you accept?',
            answer:
              'We accept credit/debit cards (some UnionPay cards may not be supported), as well as Alipay, Apple Pay, Google Pay, Link, Amazon Pay, and Cash App Pay.',
          },
          {
            question: 'What is the refund policy?',
            answer:
              "If you haven't used any credits, you can request a full refund within 30 days of subscribing. If you've only used a little and it isn't working out, reach out to us—we review these case by case and try to make it right. Full details are in the refund policy linked at the bottom of the page.",
          },
          {
            question: 'How to upgrade or downgrade my plan?',
            answer:
              "You can upgrade or downgrade your plan at any time from your account settings. When upgrading, you'll be charged the new price. Downgrades take effect in the next billing cycle.",
          },
          {
            question: 'How do I cancel my subscription?',
            answer:
              'You can cancel your subscription at any time from your customer portal. After cancellation, you will continue to enjoy the current subscription service until the end of the billing cycle, and you will not be charged thereafter.',
          },
        ],
      },
      {
        group: 'Credits & Usage Limits',
        items: [
          {
            question: 'How does the 5-hour reset window work?',
            answer:
              'The 5-hour window starts counting from your first request to a window-limited model and tracks usage over the next 5 hours. Once that period ends, the window automatically resets and waits for your next eligible request to start a new cycle.',
          },
          {
            question: 'Do all models count against the 5-hour limit?',
            answer:
              'No. Models marked “No window limit” only draw from your credit balance and do not count toward the 5-hour window. Bonus credits are also excluded from window limits. Please refer to the model list above for details.',
          },
          {
            question: 'What happens if I reach the usage limit?',
            answer:
              'When you reach the 5-hour limit, window-limited models pause and return a 429 (Too Many Requests) error until the current window resets. In the meantime, you can continue using “No window limit” models or bonus credits.',
          },
        ],
      },
      {
        group: 'BYOK & Support',
        items: [
          {
            question: 'What is BYOK (Bring Your Own Key)?',
            answer:
              'BYOK allows you to use your own API keys from providers like OpenAI, Anthropic, Google, and others. This gives you full control over your API usage and costs. Simply add your keys in the settings and start using Everywhere with your own quotas.',
          },
          {
            question: 'Where can I get help?',
            answer:
              'Community Discord for quick help from fellow users, GitHub Issues for bug reports and feature requests, and email support for paid plan subscribers. Enterprise customers get a dedicated account manager.',
          },
        ],
      },
    ],
  },
  zh: {
    pageTitle: '定价与方案',
    pageSubtitle:
      '无论是浏览网页、处理文档，还是捕捉一闪而过的灵感，总有一款方案适合你。',
    promoBanner: '新用户订阅任意套餐，首月立享 8 折',
    primaryPlansTitle: '选择适合你的方案',
    taxNote: '最终价格将在结账时根据您的地区和税费政策自动计算。',
    comparisonTitle: '功能对比',
    comparisonSubtitle: '查看各方案包含的功能',
    modelSupportTitle: '模型与积分',
    faqTitle: '常见问题',
    webSearchExtraNote: `超出方案包含的网络搜索次数后，每次消耗 ${formatNumber(extraSearchCredits)} 积分。`,
    requestEstimateNote:
      '每项估算均按全部月度积分用于该模型计算，每次请求含 2,000 个未缓存输入 token、12,000 个缓存输入 token 和 240 个输出 token。',
    plans: [
      {
        id: 'free',
        name: 'Community',
        price: '免费',
        period: '',
        cta: '立即下载',
        ctaLink: '/download',
        includes: '包含',
        features: [
          '全部本地功能',
          '自带密钥 (BYOK)',
          `限时 ${planData.freeCredits} 免费积分`,
          '消息云同步',
          '社区支持',
          '',
        ],
      },
      {
        id: 'starter',
        name: 'Starter',
        ...cardPrices('starter'),
        period: '/月',
        cta: '立即订阅',
        includes: '包含社区版的全部功能，以及',
        features: [
          {
            text: `${planData.starter.credits} 积分`,
            note: modelNotes('starter', 'zh'),
          },
          `含 ${planData.starter.freeWebSearchCount} 次免费网络搜索`,
          planData.starter.usageLimitLabel.zh,
          planData.starter.modelAccessLabel.zh,
          '消息云同步',
          '社区支持',
        ],
      },
      {
        id: 'plus',
        name: 'Plus',
        ...cardPrices('plus'),
        period: '/月',
        cta: '立即订阅',
        highlighted: true,
        badge: '推荐',
        includes: '包含社区版的全部功能，以及',
        features: [
          {
            text: `${planData.plus.credits} 积分`,
            note: modelNotes('plus', 'zh'),
          },
          `含 ${planData.plus.freeWebSearchCount} 次免费网络搜索`,
          planData.plus.usageLimitLabel.zh,
          planData.plus.modelAccessLabel.zh,
          '消息云同步',
          '优先支持',
        ],
      },
      {
        id: 'pro',
        name: 'Pro',
        ...cardPrices('pro'),
        period: '/月',
        cta: '立即订阅',
        includes: '包含社区版的全部功能，以及',
        features: [
          {
            text: `${planData.pro.credits} 积分`,
            note: modelNotes('pro', 'zh'),
          },
          `含 ${planData.pro.freeWebSearchCount} 次免费网络搜索`,
          planData.pro.usageLimitLabel.zh,
          planData.pro.modelAccessLabel.zh,
          '消息云同步',
          '优先支持',
        ],
      },
    ],

    usageLimit: {
      title: '用量限制',
      intro:
        '在方案包含的每月积分基础上，部分高成本模型设有 5 小时重置窗口，以平衡短时高峰用量。',
      headers: {
        plan: '方案',
        fiveHour: '5 小时上限',
        ratio: '相对比例',
      },
      windowNote:
        '仅适用窗口限制的高成本模型计入额度；窗口自首次调用受限模型起计时，5 小时后自动重置。',
      fallbackNote:
        '达到上限后，仍可随时切换至「无窗口限制」模型，或使用赠送积分继续对话。',
    },

    faq: [
      {
        group: '账单与订阅',
        items: [
          {
            question: '支持哪些支付方式？',
            answer:
              '支持信用卡/借记卡（部分银联卡可能不支持），以及支付宝、Apple Pay、Google Pay、Link、Amazon Pay、Cash App Pay。',
          },
          {
            question: '退款政策是什么？',
            answer:
              '订阅后 30 天内，只要未消耗任何额度，即可申请全额退款。如果只使用了少量额度但觉得不合适，欢迎联系我们——我们会根据具体情况为你妥善处理。完整条款请查看页面底部的退款政策。',
          },
          {
            question: '如何升级或降级我的方案？',
            answer:
              '你可以随时在账户设置中升级或降级方案。升级后会按新方案价格计费；降级则在下一个计费周期生效。',
          },
          {
            question: '如何取消订阅？',
            answer:
              '你可以随时在订阅管理页面取消订阅。取消后，当前计费周期内仍可正常使用，到期后不再续费。',
          },
        ],
      },
      {
        group: '积分与用量限制',
        items: [
          {
            question: '5 小时重置窗口如何计时？',
            answer:
              '窗口会在你首次调用受限模型时开始计时，持续统计随后 5 小时内的用量；周期结束后自动重置，并在下次调用受限模型时开启新周期。',
          },
          {
            question: '所有模型都会计入 5 小时限制吗？',
            answer:
              '不是。标注「无窗口限制」的模型仅消耗积分余额，不计入 5 小时重置窗口；赠送积分同样不受窗口限制。具体请查看上方的模型列表。',
          },
          {
            question: '如果触达用量限制会怎样？',
            answer:
              '当用量达到 5 小时上限时，受限模型会暂停响应并返回 429 错误，待当前窗口结束重置后恢复；在此期间你仍可继续使用「无窗口限制」模型或赠送积分。',
          },
        ],
      },
      {
        group: '自带密钥与支持',
        items: [
          {
            question: '什么是 BYOK（自带密钥）？',
            answer:
              '通过 BYOK，你可以直接填入自己在 OpenAI、Anthropic、Google 等平台申请的 API 密钥，自主掌控用量与费用。只需在设置中添加密钥，即可用自己的额度使用 Everywhere。',
          },
          {
            question: '在哪里可以获得帮助？',
            answer:
              '遇到使用问题可以前往 QQ 群或 Discord 向社区求助，Bug 反馈和功能建议请提交至 GitHub Issues；Plus 和 Pro 订阅用户享有优先技术支持。',
          },
        ],
      },
    ],
  },
};

export function getPricingContent(lang: string) {
  return pricingContent[lang] || pricingContent['en'];
}
