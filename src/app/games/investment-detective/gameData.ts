export interface Clue {
  id: string;
  text: string;
  isSuspicious: boolean;
  explanation?: string;
  type?: 'Urgency' | 'Guaranteed Return' | 'Unregistered' | 'Personal Account' | 'Phishing';
}

export interface InvestigationCase {
  id: string;
  title: string;
  description: string;
  sender: string;
  platform: string;
  messageChunks: Clue[];
  decision: {
    question: string;
    options: { text: string; isOptimal: boolean; explanation: string }[];
  };
}

export const DETECTIVE_CASES: InvestigationCase[] = [
  {
    id: 'c1',
    title: 'The "Guaranteed" Doubler',
    description: 'You received a direct message on a social media app from someone claiming to be a trading expert.',
    sender: '@CryptoKing_99 (Not Verified)',
    platform: 'Direct Message',
    messageChunks: [
      { id: 'm1_1', text: 'Hey there! I saw you follow some finance pages. ', isSuspicious: false },
      {
        id: 'm1_2',
        text: 'LIMITED OFFER! ',
        isSuspicious: true,
        explanation: 'Scammers create artificial urgency so you act quickly without thinking or researching.',
        type: 'Urgency'
      },
      {
        id: 'm1_3',
        text: 'Double your money in 30 days. ',
        isSuspicious: true,
        explanation: 'No legitimate investment can guarantee a 100% return in 30 days. This is a classic hallmark of a Ponzi scheme or scam.',
        type: 'Guaranteed Return'
      },
      { id: 'm1_4', text: 'Our proprietary algorithm never loses. ', isSuspicious: true, explanation: 'All investments carry risk. Claims of "never losing" or "zero risk" are false.', type: 'Guaranteed Return' },
      {
        id: 'm1_5',
        text: 'Send ₹10,000 today to secure your place. ',
        isSuspicious: true,
        explanation: 'Pressuring you to send money immediately is a major red flag.',
        type: 'Urgency'
      },
      { id: 'm1_6', text: 'Only 3 spots left. ', isSuspicious: true, explanation: 'Artificial scarcity designed to induce FOMO (Fear Of Missing Out).', type: 'Urgency' },
      {
        id: 'm1_7',
        text: 'Transfer funds via UPI to my personal number.',
        isSuspicious: true,
        explanation: 'Legitimate investment firms use registered corporate accounts, never personal UPI numbers or personal bank accounts.',
        type: 'Personal Account'
      }
    ],
    decision: {
      question: 'What is the safest action to take next?',
      options: [
        {
          text: 'Transfer a small amount like ₹1,000 to test it out.',
          isOptimal: false,
          explanation: 'Even a small amount is lost money. Scammers sometimes return a small "profit" initially to trick you into sending much more later.'
        },
        {
          text: 'Ignore, block the user, and report the account.',
          isOptimal: true,
          explanation: 'This is a clear scam. Blocking and reporting protects you and helps protect others on the platform.'
        },
        {
          text: 'Ask them for their company registration documents.',
          isOptimal: false,
          explanation: 'While checking registration is good, scammers often forge documents. Given the other massive red flags, engaging further is risky.'
        }
      ]
    }
  },
  {
    id: 'c2',
    title: 'The Urgent Bank Alert',
    description: 'You received an SMS claiming your bank account will be blocked.',
    sender: 'VM-HDFCBK (Looks official but check details)',
    platform: 'SMS Text Message',
    messageChunks: [
      {
        id: 'm2_1',
        text: 'Dear Customer, your bank account will be BLOCKED today ',
        isSuspicious: true,
        explanation: 'Banks rarely threaten immediate account blocking via SMS to induce panic.',
        type: 'Urgency'
      },
      { id: 'm2_2', text: 'due to incomplete KYC. ', isSuspicious: false },
      {
        id: 'm2_3',
        text: 'Please click here immediately to update your PAN card: ',
        isSuspicious: true,
        explanation: 'Urging you to click a link immediately is a common phishing tactic.',
        type: 'Urgency'
      },
      {
        id: 'm2_4',
        text: 'http://update-kyc-secure-bank.xyz/login ',
        isSuspicious: true,
        explanation: 'The URL does not match the official bank website domain. Scammers use complex URLs with words like "secure" or "update" to trick you.',
        type: 'Phishing'
      },
      {
        id: 'm2_5',
        text: 'Do not share your OTP with anyone.',
        isSuspicious: false
      }
    ],
    decision: {
      question: 'What should you do about this KYC update?',
      options: [
        {
          text: 'Click the link but only enter your PAN number, not your password.',
          isOptimal: false,
          explanation: 'Clicking the link might install malware, and giving your PAN to a scammer can lead to identity theft.'
        },
        {
          text: 'Call the official bank customer care number from your debit card to verify.',
          isOptimal: true,
          explanation: 'Always verify urgent bank alerts by contacting the bank through official channels (number on card or official website), never through links in SMS.'
        },
        {
          text: 'Reply to the SMS asking if it is real.',
          isOptimal: false,
          explanation: 'Replying confirms your number is active, leading to more spam. Phishing automated systems rarely read replies.'
        }
      ]
    }
  }
];
