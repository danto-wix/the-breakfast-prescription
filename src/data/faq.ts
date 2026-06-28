export interface FaqItem {
  q: string;
  a: string;
}

export const faqs: FaqItem[] = [
  {
    q: "What actually happens in the consult?",
    a: "You sit with a registered dietitian for about 45 minutes. You talk through your goals, any bloods or referrals you've got, and what your mornings really look like. They map a month of breakfasts to that, and you start eating them here. No homework.",
  },
  {
    q: "How much does it cost?",
    a: "The initial consult is $95, and most private health funds with extras cover a portion of dietitian visits, so check your rebate. The month of breakfasts is paid per plate or as a discounted monthly pass — your dietitian will set out the options.",
  },
  {
    q: "Do I need a doctor's referral?",
    a: "No referral needed to book a consult. If you have a GP Management Plan or a referral from your doctor, bring it — it helps us tailor faster and may unlock Medicare-rebated visits.",
  },
  {
    q: "Are the glucose-friendly dishes actually for diabetics?",
    a: "They're built to be steadier on blood sugar than a typical cafe breakfast, but we're a cafe, not a clinic for managing your condition. Your consult tailors choices to you, and we always say keep your treating doctor in the loop.",
  },
  {
    q: "What if I have allergies or other dietary needs?",
    a: "Tell us in the booking notes and in your consult. We cook gluten-free, dairy-free, and vegetarian options daily, and your dietitian builds your month around what you can and can't eat. One kitchen, so we'll be honest about cross-contact.",
  },
  {
    q: "Can I just come for breakfast without a consult?",
    a: "Yes — walk-ins are welcome for the regular menu. The consult is what unlocks the mapped month and the nutrition tailored to your goals, so most people book one once they're hooked.",
  },
];
