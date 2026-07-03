import { ArrowRight, ShieldCheck, Sparkles } from "lucide-react";

const descriptions = {
  "Identity Clarity": [
    ["Your title carries most of your identity.", "It is hard to explain what makes you different.", "Your career feels full, but the deeper meaning still feels unclear."],
    ["You can explain parts of your value, but not the full picture.", "Your identity still feels tied to roles and responsibilities.", "You know there is more depth there, but it is hard to name."],
    ["You have a strong sense of who you are professionally.", "Most of your deeper value is clear to you.", "A few important parts may still be sitting in the background."],
    ["You can explain your deeper professional identity clearly.", "Your value feels grounded beyond your title.", "You know exactly what makes you strong."]
  ],
  "Value Articulation": [
    ["It is hard to explain your value simply.", "People may not quickly understand your strongest contribution.", "Your message can feel unclear or too broad."],
    ["You can explain your value, but it often takes too long.", "Some important parts get lost in the explanation.", "Your message still needs sharper shape."],
    ["Your value is mostly clear and easy to explain.", "People usually understand what you bring.", "A few parts could still be tighter."],
    ["Your value is easy to explain and easy to understand.", "People quickly get what makes you strong.", "Your message feels sharp and credible."]
  ],
  "Evidence Visibility": [
    ["Your strongest proof feels buried or scattered.", "It is hard to quickly point to your best work.", "A lot of your evidence still lives in memory."],
    ["You have strong proof, but it is not well gathered.", "Some important wins are still hard to access.", "Your evidence is there, but not easy to use."],
    ["Your strongest wins are mostly clear and visible.", "You can point to real proof when needed.", "Some valuable evidence may still be hidden."],
    ["Your proof is clear, organized, and easy to access.", "Your best wins are easy to show.", "Your career evidence strongly supports your value."]
  ],
  "Signature Strength Recognition": [
    ["You may not fully know what drives your best results.", "Some of your strongest abilities feel too normal to notice.", "Your biggest strengths may still be hidden from you."],
    ["You know some of your strengths, but not the full pattern.", "A few key strengths may still be easy to miss.", "You may be underestimating some important advantages."],
    ["Your strongest abilities are mostly clear to you.", "You know what helps you win most often.", "A few strengths may still be hiding in plain sight."],
    ["You know your strongest abilities very well.", "You can quickly spot the patterns behind your best results.", "Your strengths feel clear and repeatable."]
  ],
  "Trust Pattern Awareness": [
    ["You may not notice what people keep relying on you for.", "The pattern may be happening without your awareness.", "Some of your strongest trust signals may be going unseen."],
    ["You notice some repeated trust, but not the full pattern.", "People rely on you in ways you may not fully understand.", "There is a pattern there, but it is still blurry."],
    ["You can mostly see where trust keeps forming around you.", "The pattern is becoming clearer.", "There may still be deeper meaning inside it."],
    ["You clearly know what people trust you with.", "You can spot the pattern quickly.", "That trust gives strong clues about your deeper value."]
  ],
  "Positioning Strength": [
    ["Your outside image feels smaller than your real value.", "People may not quickly see your depth.", "Your positioning may be limiting your growth."],
    ["Some of your value is visible, but not all of it.", "Parts of your story may still be missing.", "You may not fully sound like the level you have reached."],
    ["Your positioning is strong in many areas.", "People can see your value, but maybe not your full depth.", "There may still be stronger ways to frame your work."],
    ["Your outside image matches your real value well.", "People quickly understand your depth.", "Your positioning feels sharp, clear, and strong."]
  ],
  "Next-Move Clarity": [
    ["Your next move feels unclear or heavy.", "You know you want more, but not what comes next.", "The options may feel confusing."],
    ["You have options, but no clear best one yet.", "You may feel pulled in different directions.", "Your next step still needs more clarity."],
    ["Your direction is mostly clear.", "A few questions still remain.", "The path ahead feels real, but not fully settled."],
    ["Your next move feels clear and grounded.", "You know what makes the most sense now.", "Your direction feels steady and strong."]
  ],
  "Leverage Utilization": [
    ["A lot of your energy may be going into the wrong places.", "Your strongest strengths may not be fully used.", "You may be working hard without enough return."],
    ["Some of your strengths are being used well.", "Others may still be underused.", "There may be more upside than your current setup is giving you."],
    ["Your strengths are being used well in many areas.", "Your effort feels mostly well placed.", "There may still be room to get more from your experience."],
    ["Your strongest strengths are being used in the right places.", "Your effort feels smart and well placed.", "Your experience is compounding well."]
  ]
};

const bands = ["1-3", "4-6", "7-8", "9-10"];
const getBandIndex = (score) => score <= 3 ? 0 : score <= 6 ? 1 : score <= 8 ? 2 : 3;

export default function ResultCard({ category, score, onAdjust, onConfirm }) {
  const bandIndex = getBandIndex(score);
  const bullets = descriptions[category]?.[bandIndex] ?? [];

  return (
    <section className="w-full mt-12 flex flex-col items-center" aria-live="polite">
      <div className="w-full max-w-5xl mx-auto bg-[#0D1420] border border-white/10 rounded-xl p-6 md:p-8 shadow-lg">
        <div className="flex flex-col md:flex-row gap-6">
          <div className="flex justify-center md:justify-start">
            <div className="w-12 h-12 shrink-0 rounded-full border border-[#D9A44A]/30 bg-[#131B29] flex items-center justify-center">
              <Sparkles className="text-[#D9A44A]" size={22} />
            </div>
          </div>
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-[#D9A44A] text-[19px] md:text-[21px] font-semibold mb-4">A {bands[bandIndex]} in {category} often looks like:</h2>
            <ul className="space-y-3 text-gray-300 text-[14px] md:text-[15px] leading-relaxed text-left">
              {bullets.map((bullet) => <li key={bullet} className="flex gap-3"><span className="text-[#D9A44A]">&bull;</span><span>{bullet}</span></li>)}
            </ul>
          </div>
        </div>
        <div className="mt-7 w-full border-t border-white/10 pt-6 flex flex-col md:flex-row gap-4 justify-center">
          <button
            type="button"
            onClick={onAdjust}
            className="w-full md:flex-1 h-12 border border-[#D9A44A] bg-transparent text-[#D9A44A] rounded-lg text-[15px] font-medium flex items-center justify-center transition hover:bg-[#D9A44A]/10"
          >
            Adjust Score
          </button>

          <button
            type="button"
            onClick={onConfirm}
            className="w-full md:flex-1 h-12 rounded-lg bg-gradient-to-b from-[#E8B563] to-[#D9A44A] text-[#161005] text-[15px] font-semibold flex items-center justify-center gap-2 transition hover:from-[#EFC078] hover:to-[#E0AC53]"
          >
            Feels Accurate <ArrowRight size={16} />
          </button>
        </div>
      </div>
      <div className="flex items-center justify-center gap-2 mt-6 text-gray-400 text-sm">
        <ShieldCheck size={16} className="text-[#D9A44A]" /><span>Your results are for your eyes only.</span>
      </div>
    </section>
  );
}
